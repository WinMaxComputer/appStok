<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InventoryValuationController extends Controller
{
    public function current()
    {
        $stock = DB::table('tblpersediaan')
            ->orderBy('kdPersediaan')->get(['kdPersediaan', 'stokPersediaan', 'lastPrice']);
        $layers = DB::table('tblpersediaan as stock')
            ->join('tblstok_fifo as layer', 'layer.kd_barang', '=', 'stock.kdPersediaan')
            ->where('layer.stok', '!=', 0)
            ->orderBy('stock.kdPersediaan')->orderByDesc('layer.tgl')->orderByDesc('layer.id')
            ->get(['stock.kdPersediaan as kd_barang', 'layer.tgl', 'layer.stok', 'layer.harga'])
            ->groupBy('kd_barang');

        $items = [];
        $subtotal = 0;
        $estimated = 0;
        $incomplete = 0;
        foreach ($stock as $item) {
            $quantity = (float) $item->stokPersediaan;
            $productLayers = $layers->get($item->kdPersediaan, collect());
            $positiveLayers = $productLayers->filter(fn ($layer) => (float) $layer->stok > 0);
            $fifoQuantity = $positiveLayers->sum(fn ($layer) => (float) $layer->stok);
            $status = 'fifo';
            $value = 0;
            $remaining = $quantity;

            if ($quantity < 0 || $productLayers->contains(fn ($layer) => (float) $layer->stok < 0)) {
                $status = 'invalid_stock';
            } else {
                $isEstimated = abs($quantity - $fifoQuantity) > 0.00001;
                if ($quantity > 0 && $fifoQuantity > $quantity + 0.00001 && $positiveLayers->contains(function ($layer) {
                    $date = substr((string) $layer->tgl, 0, 10);
                    $parsed = \DateTimeImmutable::createFromFormat('!Y-m-d', $date);
                    return !$parsed || $parsed->format('Y-m-d') !== $date || $date < '1000-01-01';
                })) {
                    $status = 'invalid_fifo_date';
                } else {
                    foreach ($positiveLayers as $layer) {
                        if ($remaining <= 0.00001) {
                            break;
                        }
                        if ((float) $layer->harga < 0) {
                            $status = 'invalid_fifo_price';
                            break;
                        }
                        $used = min($remaining, (float) $layer->stok);
                        $value += $used * (float) $layer->harga;
                        $remaining -= $used;
                    }
                    if ($status === 'fifo' && $remaining > 0.00001) {
                        if ($item->lastPrice === null || (float) $item->lastPrice <= 0) {
                            $status = 'missing_price';
                        } else {
                            $value += $remaining * (float) $item->lastPrice;
                        }
                    }
                    if ($status === 'fifo' && $isEstimated) {
                        $status = 'estimated';
                    }
                }
            }

            if ($status === 'fifo' || $status === 'estimated') {
                $subtotal += $value;
                $estimated += $status === 'estimated' ? 1 : 0;
            } else {
                $value = null;
                $incomplete++;
            }
            $items[] = [
                'kdPersediaan' => $item->kdPersediaan,
                'quantity' => $quantity,
                'fifo_quantity' => $fifoQuantity,
                'value' => $value,
                'status' => $status,
            ];
        }

        return response()->json([
            'data' => $items,
            'subtotal' => round($subtotal, 2),
            'estimated_count' => $estimated,
            'incomplete_count' => $incomplete,
            'complete' => $incomplete === 0,
        ]);
    }

    public function show(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date_format:Y-m-d|before_or_equal:today',
        ]);
        $date = $validated['date'];

        $dates = DB::table('tblpenjualan')->selectRaw('noPenjualan as reference, tglPenjualan as movement_date')
            ->unionAll(DB::table('tblopnum')->selectRaw('kdOpnum as reference, tglOpnum as movement_date'))
            ->unionAll(DB::table('tblheader_aplusan')->selectRaw('kd_trans as reference, tgl_trans as movement_date'));
        $references = DB::query()->fromSub($dates, 'dates')
            ->select('reference')
            ->selectRaw('COUNT(*) as matches, MIN(movement_date) as movement_date')
            ->groupBy('reference');

        $movements = DB::table('tbltransaksi_stok as movement')
            ->join('tblstok_fifo as layer', 'layer.id', '=', 'movement.r_fifo')
            ->leftJoinSub($references, 'reference_dates', 'reference_dates.reference', '=', 'movement.r_trans')
            ->select('movement.r_fifo')
            ->selectRaw('SUM(CASE WHEN reference_dates.matches = 1 AND DATE(reference_dates.movement_date) > ? THEN movement.stok_trans ELSE 0 END) as later_qty', [$date])
            ->selectRaw("SUM(CASE WHEN reference_dates.matches IS NULL OR reference_dates.matches != 1 OR DATE(reference_dates.movement_date) IS NULL OR DATE(reference_dates.movement_date) < '1000-01-01' OR DATE(reference_dates.movement_date) < DATE(layer.tgl) OR movement.stok_trans <= 0 THEN 1 ELSE 0 END) as invalid_movements")
            ->groupBy('movement.r_fifo');

        $layers = DB::table('tblstok_fifo as layer')
            ->leftJoinSub($movements, 'movements', 'movements.r_fifo', '=', 'layer.id')
            ->select('layer.kd_barang')
            ->selectRaw('SUM(layer.stok) as current_qty')
            ->selectRaw('SUM(CASE WHEN DATE(layer.tgl) <= ? THEN (layer.stok + COALESCE(movements.later_qty, 0)) * layer.harga ELSE 0 END) as value', [$date])
            ->selectRaw("SUM(CASE WHEN DATE(layer.tgl) IS NULL OR DATE(layer.tgl) < '1000-01-01' OR layer.stok < 0 OR (DATE(layer.tgl) <= ? AND (COALESCE(movements.invalid_movements, 0) > 0 OR layer.stok + COALESCE(movements.later_qty, 0) < 0)) THEN 1 ELSE 0 END) as invalid_layers", [$date])
            ->groupBy('layer.kd_barang');

        $items = DB::table('tblpersediaan as stock')
            ->leftJoinSub($layers, 'layers', 'layers.kd_barang', '=', 'stock.kdPersediaan')
            ->select('stock.kdPersediaan', 'stock.stokPersediaan', 'layers.current_qty', 'layers.value', 'layers.invalid_layers')
            ->orderBy('stock.kdPersediaan')->get();

        $orphanLayers = DB::table('tblstok_fifo as layer')
            ->leftJoin('tblpersediaan as stock', 'stock.kdPersediaan', '=', 'layer.kd_barang')
            ->whereNull('stock.kdPersediaan')->exists();
        $orphanMovements = DB::table('tbltransaksi_stok as movement')
            ->leftJoin('tblstok_fifo as layer', 'layer.id', '=', 'movement.r_fifo')
            ->whereNull('layer.id')->exists();

        $subtotal = 0;
        $incomplete = 0;
        foreach ($items as $item) {
            $item->incomplete = (int) $item->invalid_layers > 0
                || abs((float) $item->stokPersediaan - (float) ($item->current_qty ?? 0)) > 0.00001;
            $item->fifo_value = $item->incomplete ? null : (float) ($item->value ?? 0);
            if ($item->incomplete) {
                $incomplete++;
            } else {
                $subtotal += $item->fifo_value;
            }
            unset($item->current_qty, $item->value, $item->invalid_layers, $item->stokPersediaan);
        }

        return response()->json([
            'date' => $date,
            'data' => $items,
            'subtotal' => round($subtotal, 2),
            'complete' => $incomplete === 0 && !$orphanLayers && !$orphanMovements,
            'incomplete_count' => $incomplete,
            'orphan_layers' => $orphanLayers,
            'orphan_movements' => $orphanMovements,
        ]);
    }
}
