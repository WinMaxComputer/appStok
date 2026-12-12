<?php

namespace App\Http\Controllers;

use App\Services\SerialInventory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class SerialInventoryController extends Controller
{
    private function origins($serials, string $type)
    {
        $isPurchase = $type === 'purchase';
        $types = $isPurchase ? ['purchase', 'opening'] : ['receipt', 'opening'];
        $references = $serials->whereIn('origin_type', $types)->pluck('origin_ref')->unique()->values();
        $records = collect();

        foreach ($references->chunk(500) as $chunk) {
            if ($isPurchase) {
                $query = DB::table('tblpembelian as header')
                    ->join('tblpembelian_detail as detail', 'detail.r_noNota', '=', 'header.noNota')
                    ->leftJoin('tblsupplier as supplier', 'supplier.kdSupplier', '=', 'header.r_supplier')
                    ->whereIn('header.noNota', $chunk->all())
                    ->select('header.idPembelian as record_id', 'header.noNota as reference',
                        'header.tglPembelian as date', 'detail.kdBarang as code', 'supplier.nmSupplier as supplier')
                    ->selectRaw('NULL as purchase_order');
            } else {
                $query = DB::table('tblterimabbm as header')
                    ->join('tblterimabbm_detail as detail', 'detail.r_kdterima', '=', 'header.kd_terima')
                    ->leftJoin('tblsupplier as supplier', 'supplier.kdSupplier', '=', 'header.kd_supplier')
                    ->whereIn('header.kd_terima', $chunk->all())
                    ->select('header.id as record_id', 'header.kd_terima as reference',
                        'header.tgl_terima as date', 'detail.kd_barang as code', 'supplier.nmSupplier as supplier',
                        'header.no_po as purchase_order');
            }
            $records = $records->concat($query->get());
        }

        return $records->groupBy(fn ($row) => json_encode([$row->reference, $row->code]));
    }

    public function tracking()
    {
        $customers = DB::table('tblpelanggan')
            ->select('kdPelanggan')
            ->selectRaw('COUNT(*) as customer_count, MIN(nmPelanggan) as customer_name')
            ->groupBy('kdPelanggan');
        $serials = DB::table('tblbarang_serial as serial')
            ->leftJoin('tblbarang as barang', 'barang.kdBarang', '=', 'serial.kd_barang')
            ->leftJoin('tblpenjualan as penjualan', function ($join) {
                $join->on('penjualan.noPenjualan', '=', 'serial.out_ref')->where('serial.out_type', '=', 'sale');
            })
            ->leftJoinSub($customers, 'pelanggan', 'pelanggan.kdPelanggan', '=', 'penjualan.r_pelanggan')
            ->orderByDesc('serial.id')
            ->get([
                'serial.id', 'serial.kd_barang', 'serial.serial_number', 'serial.origin_type', 'serial.origin_ref',
                'serial.out_type', 'serial.out_ref', 'barang.nmBarang', 'penjualan.tglPenjualan', 'pelanggan.customer_count',
                DB::raw('CASE WHEN pelanggan.customer_count = 1 THEN pelanggan.customer_name ELSE NULL END as nmPelanggan'),
            ]);

        $purchases = $this->origins($serials, 'purchase');
        $receipts = $this->origins($serials, 'receipt');
        foreach ($serials as $serial) {
            $key = json_encode([$serial->origin_ref, $serial->kd_barang]);
            $candidates = collect();
            if (in_array($serial->origin_type, ['purchase', 'opening'], true)) {
                $candidates = $candidates->concat(($purchases[$key] ?? collect())->map(function ($row) {
                    $row->type = 'purchase';
                    return $row;
                }));
            }
            if (in_array($serial->origin_type, ['receipt', 'opening'], true)) {
                $candidates = $candidates->concat(($receipts[$key] ?? collect())->map(function ($row) {
                    $row->type = 'receipt';
                    return $row;
                }));
            }
            $candidates = $candidates->unique(fn ($row) => json_encode([$row->type, $row->record_id, $row->supplier]))->values();
            $source = $candidates->count() === 1 ? $candidates->first() : null;
            $serial->purchase_status = $serial->origin_type === 'stocktake'
                ? 'stocktake'
                : ($candidates->count() > 1 ? 'ambiguous' : ($source ? 'found' : 'unavailable'));
            $serial->purchase_type = $source ? $source->type : null;
            $serial->purchase_date = $source ? $source->date : null;
            $serial->purchase_supplier = $source ? $source->supplier : null;
            $serial->purchase_order = $source ? $source->purchase_order : null;
        }

        return response()->json(['data' => $serials]);
    }

    public function stock()
    {
        $stock = DB::table('tblpersediaan')
            ->leftJoin('tblbarang', 'tblbarang.kdBarang', '=', 'tblpersediaan.kdPersediaan')
            ->leftJoin('tblkategori', 'tblkategori.kodeKtg', '=', 'tblpersediaan.ktgPersediaan')
            ->select('tblpersediaan.*', 'tblbarang.serial_enabled', 'tblkategori.namaKtg')
            ->orderBy('tblpersediaan.nmPersediaan')->orderBy('tblpersediaan.kdPersediaan')->get();
        $serials = DB::table('tblbarang_serial')->whereNull('out_type')
            ->orderBy('id')->get(['kd_barang', 'serial_number'])->groupBy('kd_barang');

        foreach ($stock as $item) {
            $item->serial_numbers = isset($serials[$item->kdPersediaan])
                ? $serials[$item->kdPersediaan]->pluck('serial_number')->all()
                : [];
        }

        return response()->json(['data' => $stock]);
    }

    public function sold()
    {
        $serials = DB::table('tblbarang_serial as serial')
            ->leftJoin('tblbarang as barang', 'barang.kdBarang', '=', 'serial.kd_barang')
            ->leftJoin('tblpenjualan as penjualan', 'penjualan.noPenjualan', '=', 'serial.out_ref')
            ->leftJoin('tblpelanggan as pelanggan', 'pelanggan.kdPelanggan', '=', 'penjualan.r_pelanggan')
            ->where('serial.out_type', 'sale')
            ->orderByDesc('penjualan.tglPenjualan')->orderByDesc('serial.id')
            ->get([
                'serial.id', 'serial.kd_barang', 'serial.serial_number', 'serial.origin_ref',
                'serial.out_ref', 'barang.nmBarang', 'penjualan.tglPenjualan', 'pelanggan.nmPelanggan',
            ]);

        return response()->json(['data' => $serials]);
    }

    public function show(string $code)
    {
        $product = DB::table('tblbarang')->where('kdBarang', $code)->first();
        if (!$product) {
            return response()->json(['message' => 'Barang tidak ditemukan.'], 404);
        }

        $layers = DB::table('tblstok_fifo')->where('kd_barang', $code)->where('stok', '>', 0)
            ->orderBy('tgl')->orderBy('id')->get();
        $serials = DB::table('tblbarang_serial')->where('kd_barang', $code)->orderBy('id')->get();

        return response()->json(['product' => $product, 'layers' => $layers, 'serials' => $serials]);
    }

    public function enable(Request $request, string $code)
    {
        $validated = $request->validate([
            'layers' => 'present|array',
            'layers.*.id' => 'required|integer',
            'layers.*.serials' => 'present|array',
            'layers.*.serials.*' => 'required|string|max:100',
        ]);

        try {
            DB::transaction(function () use ($code, $validated) {
                $product = SerialInventory::lockProduct($code);
                if ($product->serial_enabled) {
                    throw new InvalidArgumentException('Serial sudah diaktifkan untuk barang ini.');
                }
                if (DB::table('tblbbm')->where('code_bbm', $code)->exists()) {
                    throw new InvalidArgumentException('Serial tidak dapat diaktifkan untuk barang BBM yang digunakan pada transaksi nosel.');
                }
                $stock = DB::table('tblpersediaan')->where('kdPersediaan', $code)->lockForUpdate()->first();
                if (!$stock) {
                    throw new InvalidArgumentException('Persediaan barang tidak ditemukan.');
                }
                $layers = DB::table('tblstok_fifo')->where('kd_barang', $code)->where('stok', '>', 0)
                    ->orderBy('tgl')->orderBy('id')->lockForUpdate()->get();
                $input = collect($validated['layers'])->keyBy('id');
                if ($input->count() !== count($validated['layers']) || $input->count() !== $layers->count()) {
                    throw new InvalidArgumentException('Daftar lapisan FIFO berubah; muat ulang data.');
                }
                $total = 0;
                foreach ($layers as $layer) {
                    if (!$input->has($layer->id)) {
                        throw new InvalidArgumentException('Serial untuk setiap lapisan FIFO harus diisi.');
                    }
                    $total += SerialInventory::quantity($layer->stok);
                    SerialInventory::receive($code, $layer->id, 'opening', $layer->keterangan, $layer->stok, $input[$layer->id]['serials']);
                }
                if ($total !== SerialInventory::quantity($stock->stokPersediaan)) {
                    throw new InvalidArgumentException('Stok persediaan dan FIFO tidak sesuai; perbaiki sebelum mengaktifkan serial.');
                }
                DB::table('tblbarang')->where('kdBarang', $code)->update(['serial_enabled' => true]);
            });
        } catch (InvalidArgumentException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }

        return response()->json(['message' => 'Serial number berhasil diaktifkan.']);
    }
}
