<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class SerialInventory
{
    public static function quantity($value): int
    {
        if (!is_numeric($value) || (float) $value < 0 || floor((float) $value) != (float) $value) {
            throw new InvalidArgumentException('Jumlah barang berserial harus berupa bilangan bulat tidak negatif.');
        }

        return (int) $value;
    }

    public static function serials($values): array
    {
        if (!is_array($values)) {
            throw new InvalidArgumentException('Daftar serial number wajib diisi.');
        }
        $serials = [];
        foreach ($values as $value) {
            if (!is_string($value) || trim($value) === '' || mb_strlen(trim($value)) > 100) {
                throw new InvalidArgumentException('Serial number tidak boleh kosong atau lebih dari 100 karakter.');
            }
            $serials[] = trim($value);
        }
        if (count(array_unique(array_map('mb_strtolower', $serials))) !== count($serials)) {
            throw new InvalidArgumentException('Serial number tidak boleh duplikat.');
        }
        return $serials;
    }

    public static function lockProduct(string $code)
    {
        $product = DB::table('tblbarang')->where('kdBarang', $code)->lockForUpdate()->first();
        if (!$product) {
            throw new InvalidArgumentException('Barang tidak ditemukan: ' . $code);
        }
        return $product;
    }

    public static function assertConsistent(string $code): void
    {
        $stock = DB::table('tblpersediaan')->where('kdPersediaan', $code)->lockForUpdate()->first();
        if (!$stock) {
            throw new InvalidArgumentException('Persediaan tidak ditemukan: ' . $code);
        }
        if (DB::table('tblstok_fifo')->where('kd_barang', $code)->where('stok', '<', 0)->exists()) {
            throw new InvalidArgumentException('Stok FIFO negatif untuk barang ' . $code . '.');
        }
        $layers = DB::table('tblstok_fifo')->where('kd_barang', $code)->where('stok', '>', 0)->lockForUpdate()->get();
        $total = 0;
        foreach ($layers as $layer) {
            $qty = self::quantity($layer->stok);
            $count = DB::table('tblbarang_serial')->where('fifo_id', $layer->id)->whereNull('out_type')->count();
            if ($qty !== $count) {
                throw new InvalidArgumentException('Serial dan stok FIFO tidak sesuai untuk barang ' . $code . ', lapisan ' . $layer->id . '.');
            }
            $total += $qty;
        }
        $serialCount = DB::table('tblbarang_serial')->where('kd_barang', $code)->whereNull('out_type')->count();
        if (self::quantity($stock->stokPersediaan) !== $total || $serialCount !== $total) {
            throw new InvalidArgumentException('Stok persediaan dan FIFO tidak sesuai untuk barang ' . $code . '.');
        }
    }

    public static function receive(string $code, int $fifoId, string $type, string $ref, $qty, $values): void
    {
        $serials = self::serials($values);
        if (count($serials) !== self::quantity($qty)) {
            throw new InvalidArgumentException('Jumlah serial harus sama dengan jumlah barang ' . $code . '.');
        }
        foreach ($serials as $serial) {
            if (DB::table('tblbarang_serial')->where('kd_barang', $code)->where('serial_number', $serial)->exists()) {
                throw new InvalidArgumentException('Serial ' . $serial . ' sudah terdaftar untuk barang ' . $code . '.');
            }
            DB::table('tblbarang_serial')->insert([
                'kd_barang' => $code, 'serial_number' => $serial, 'fifo_id' => $fifoId,
                'origin_type' => $type, 'origin_ref' => $ref,
                'created_at' => now(), 'updated_at' => now(),
            ]);
        }
    }

    public static function removeOrigin(string $ref): void
    {
        $codes = DB::table('tblstok_fifo')->join('tblbarang', 'tblbarang.kdBarang', '=', 'tblstok_fifo.kd_barang')
            ->where('tblstok_fifo.keterangan', $ref)->where('tblbarang.serial_enabled', true)
            ->distinct()->orderBy('tblstok_fifo.kd_barang')->pluck('tblstok_fifo.kd_barang');
        foreach ($codes as $code) {
            self::lockProduct($code);
        }
        $layers = DB::table('tblstok_fifo')->where('keterangan', $ref)->lockForUpdate()->pluck('id');
        $serials = DB::table('tblbarang_serial')->whereIn('fifo_id', $layers)->lockForUpdate()->get();
        $serialLayers = DB::table('tblstok_fifo')->join('tblbarang', 'tblbarang.kdBarang', '=', 'tblstok_fifo.kd_barang')
            ->whereIn('tblstok_fifo.id', $layers)->where('tblbarang.serial_enabled', true)->pluck('tblstok_fifo.id');
        if (DB::table('tbltransaksi_stok')->whereIn('r_fifo', $serialLayers)->exists()) {
            throw new InvalidArgumentException('Transaksi tidak dapat diubah atau dihapus karena stok FIFO sudah digunakan.');
        }
        foreach ($serials as $serial) {
            if ($serial->out_type !== null) {
                throw new InvalidArgumentException('Transaksi tidak dapat diubah atau dihapus karena serial ' . $serial->serial_number . ' sudah keluar.');
            }
        }
        DB::table('tblbarang_serial')->whereIn('fifo_id', $layers)->delete();
    }

    public static function sellLayer(string $code, int $fifoId, $qty, string $ref): void
    {
        $count = self::quantity($qty);
        $ids = DB::table('tblbarang_serial')->where('kd_barang', $code)->where('fifo_id', $fifoId)
            ->whereNull('out_type')->orderBy('id')->lockForUpdate()->limit($count)->pluck('id');
        if ($ids->count() !== $count) {
            throw new InvalidArgumentException('Serial tersedia tidak mencukupi untuk barang ' . $code . '.');
        }
        DB::table('tblbarang_serial')->whereIn('id', $ids)->update([
            'out_type' => 'sale', 'out_ref' => $ref, 'updated_at' => now(),
        ]);
    }

    public static function restoreSale(string $ref): void
    {
        $products = DB::table('tblpenjualan_detail')
            ->join('tblbarang', 'tblbarang.kdBarang', '=', 'tblpenjualan_detail.r_kdBarang')
            ->where('tblpenjualan_detail.r_noPenjualan', $ref)->where('tblbarang.serial_enabled', true)
            ->select('tblbarang.kdBarang')->selectRaw('SUM(tblpenjualan_detail.qty) AS qty')
            ->groupBy('tblbarang.kdBarang')->orderBy('tblbarang.kdBarang')->get();
        $soldCodes = DB::table('tblbarang_serial')->where('out_type', 'sale')->where('out_ref', $ref)
            ->distinct()->pluck('kd_barang');
        if ($soldCodes->diff($products->pluck('kdBarang'))->isNotEmpty()) {
            throw new InvalidArgumentException('Detail penjualan serial tidak lengkap dan tidak dapat dibatalkan otomatis.');
        }
        foreach ($products as $product) {
            self::lockProduct($product->kdBarang);
            $count = DB::table('tblbarang_serial')->where('kd_barang', $product->kdBarang)
                ->where('out_type', 'sale')->where('out_ref', $ref)->count();
            if ($count !== self::quantity($product->qty)) {
                throw new InvalidArgumentException('Penjualan lama tidak memiliki data serial lengkap dan tidak dapat dibatalkan otomatis.');
            }
        }
        $layers = DB::table('tbltransaksi_stok')
            ->join('tblstok_fifo', 'tblstok_fifo.id', '=', 'tbltransaksi_stok.r_fifo')
            ->join('tblbarang', 'tblbarang.kdBarang', '=', 'tblstok_fifo.kd_barang')
            ->where('tbltransaksi_stok.r_trans', $ref)->where('tblbarang.serial_enabled', true)
            ->select('tblstok_fifo.id', 'tblstok_fifo.kd_barang')
            ->selectRaw('SUM(tbltransaksi_stok.stok_trans) AS qty')
            ->groupBy('tblstok_fifo.id', 'tblstok_fifo.kd_barang')->get();
        foreach ($layers as $layer) {
            $count = DB::table('tblbarang_serial')->where('fifo_id', $layer->id)
                ->where('out_type', 'sale')->where('out_ref', $ref)->count();
            if ($count !== self::quantity($layer->qty)) {
                throw new InvalidArgumentException('Penjualan lama tidak memiliki data serial lengkap dan tidak dapat dibatalkan otomatis.');
            }
        }
        foreach ($products as $product) {
            $fifoQuantity = $layers->where('kd_barang', $product->kdBarang)->sum('qty');
            if (self::quantity($fifoQuantity) !== self::quantity($product->qty)) {
                throw new InvalidArgumentException('Data FIFO penjualan tidak lengkap dan tidak dapat dibatalkan otomatis.');
            }
        }
        DB::table('tblbarang_serial')->where('out_type', 'sale')->where('out_ref', $ref)
            ->update(['out_type' => null, 'out_ref' => null, 'updated_at' => now()]);
    }

    public static function stocktake(string $code, string $ref, string $date, array $detail): float
    {
        self::assertConsistent($code);
        $counted = self::serials($detail['serial_numbers'] ?? null);
        if (count($counted) !== self::quantity($detail['qty'] ?? null)) {
            throw new InvalidArgumentException('Jumlah serial hasil opname harus sesuai jumlah fisik barang ' . $code . '.');
        }
        $costs = $detail['serial_costs'] ?? [];
        if (!is_array($costs)) {
            throw new InvalidArgumentException('Harga pokok serial tambahan tidak valid.');
        }
        $existing = DB::table('tblbarang_serial')->where('kd_barang', $code)->whereNull('out_type')
            ->lockForUpdate()->get()->keyBy('serial_number');
        $countedKeys = array_fill_keys($counted, true);
        $total = 0;
        foreach ($existing as $serial => $row) {
            if (isset($countedKeys[$serial])) {
                continue;
            }
            $layer = DB::table('tblstok_fifo')->where('id', $row->fifo_id)->lockForUpdate()->first();
            if (!$layer || $layer->stok < 1) {
                throw new InvalidArgumentException('Lapisan FIFO serial ' . $serial . ' tidak tersedia.');
            }
            DB::table('tblstok_fifo')->where('id', $row->fifo_id)->decrement('stok', 1);
            insert_trans_stok($ref, $row->fifo_id, 1, $layer->harga);
            DB::table('tblbarang_serial')->where('id', $row->id)->update([
                'out_type' => 'stocktake', 'out_ref' => $ref, 'updated_at' => now(),
            ]);
            $total += (float) $layer->harga;
        }
        foreach ($counted as $serial) {
            if ($existing->has($serial)) {
                continue;
            }
            if (!array_key_exists($serial, $costs) || !is_numeric($costs[$serial]) || (float) $costs[$serial] < 0) {
                throw new InvalidArgumentException('Isi harga pokok untuk serial tambahan ' . $serial . '.');
            }
            $cost = (float) $costs[$serial];
            $fifoId = insert_fifo($date, $code, $ref, 1, $cost, $cost);
            self::receive($code, $fifoId, 'stocktake', $ref, 1, [$serial]);
            $total -= $cost;
        }
        DB::table('tblpersediaan')->where('kdPersediaan', $code)->update(['stokPersediaan' => count($counted)]);
        DB::table('tblbarang')->where('kdBarang', $code)->update(['stkBarang' => count($counted)]);
        return $total;
    }

    public static function rollbackStocktake(string $ref): void
    {
        $added = DB::table('tblbarang_serial')->where('origin_type', 'stocktake')->where('origin_ref', $ref)
            ->lockForUpdate()->get();
        foreach ($added as $serial) {
            if ($serial->out_type !== null) {
                throw new InvalidArgumentException('Opname tidak dapat dihapus karena serial tambahan ' . $serial->serial_number . ' sudah keluar.');
            }
        }
        DB::table('tblbarang_serial')->where('origin_type', 'stocktake')->where('origin_ref', $ref)->delete();
        DB::table('tblstok_fifo')->whereIn('id', $added->pluck('fifo_id'))->delete();
        DB::table('tblbarang_serial')->where('out_type', 'stocktake')->where('out_ref', $ref)
            ->update(['out_type' => null, 'out_ref' => null, 'updated_at' => now()]);
    }
}
