<?php

namespace Tests\Feature;

use App\Http\Controllers\SerialInventoryController;
use App\Http\Controllers\pembelianController;
use App\Services\SerialInventory;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use InvalidArgumentException;
use Tests\TestCase;

class SerialInventoryTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config(['database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:']);
        DB::purge('sqlite');

        Schema::create('tblbarang', function (Blueprint $table) {
            $table->id();
            $table->string('kdBarang')->unique();
            $table->string('nmBarang')->nullable();
            $table->decimal('stkBarang', 10, 2)->default(0);
        });
        Schema::create('tblpersediaan', function (Blueprint $table) {
            $table->id();
            $table->string('kdPersediaan');
            $table->string('nmPersediaan')->nullable();
            $table->string('ktgPersediaan')->nullable();
            $table->decimal('stokPersediaan', 10, 2);
        });
        Schema::create('tblkategori', function (Blueprint $table) {
            $table->id();
            $table->string('kodeKtg');
            $table->string('namaKtg');
        });
        Schema::create('tblbbm', function (Blueprint $table) {
            $table->id();
            $table->string('code_bbm');
        });
        Schema::create('tblstok_fifo', function (Blueprint $table) {
            $table->id();
            $table->dateTime('tgl');
            $table->string('kd_barang');
            $table->string('keterangan');
            $table->decimal('stok', 10, 2);
            $table->decimal('harga', 10, 2);
            $table->decimal('total', 13, 2);
            $table->timestamps();
        });
        Schema::create('tbltransaksi_stok', function (Blueprint $table) {
            $table->id();
            $table->string('kd_transStok');
            $table->string('r_trans');
            $table->string('r_fifo');
            $table->decimal('stok_trans', 10, 2);
            $table->decimal('harga_trans', 10, 2);
            $table->timestamps();
        });
        Schema::create('tblpenjualan_detail', function (Blueprint $table) {
            $table->id();
            $table->string('r_noPenjualan');
            $table->string('r_kdBarang');
            $table->decimal('qty', 10, 2);
        });
        (require database_path('migrations/2026_12_12_000000_add_serial_inventory.php'))->up();
        DB::table('tblbarang')->insert(['kdBarang' => 'BRG', 'stkBarang' => 2]);
        DB::table('tblpersediaan')->insert(['kdPersediaan' => 'BRG', 'stokPersediaan' => 2]);
        insert_fifo('2025-01-01', 'BRG', 'BELI-1', 2, 100, 200);
    }

    private function enable(array $layers)
    {
        $request = Request::create('/serial', 'POST', ['layers' => $layers]);
        return app(SerialInventoryController::class)->enable($request, 'BRG');
    }

    public function test_opening_requires_serials_for_each_fifo_layer_and_rolls_back_on_error()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $response = $this->enable([['id' => $id, 'serials' => ['A']]]);
        $this->assertSame(422, $response->getStatusCode());
        $this->assertSame(0, DB::table('tblbarang_serial')->count());
        $this->assertEquals(0, DB::table('tblbarang')->value('serial_enabled'));

        $response = $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        $this->assertSame(200, $response->getStatusCode());
        SerialInventory::assertConsistent('BRG');
    }

    public function test_sale_tracks_serial_and_cancellation_restores_it()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        SerialInventory::sellLayer('BRG', $id, 1, 'JUAL-1');
        DB::table('tblstok_fifo')->where('id', $id)->decrement('stok');
        DB::table('tblpersediaan')->where('kdPersediaan', 'BRG')->decrement('stokPersediaan');
        insert_trans_stok('JUAL-1', $id, 1, 100);
        DB::table('tblpenjualan_detail')->insert(['r_noPenjualan' => 'JUAL-1', 'r_kdBarang' => 'BRG', 'qty' => 1]);
        $this->assertSame('A', DB::table('tblbarang_serial')->where('out_ref', 'JUAL-1')->value('serial_number'));
        SerialInventory::assertConsistent('BRG');
        SerialInventory::restoreSale('JUAL-1');
        DB::table('tblstok_fifo')->where('id', $id)->increment('stok');
        DB::table('tblpersediaan')->where('kdPersediaan', 'BRG')->increment('stokPersediaan');
        SerialInventory::assertConsistent('BRG');
    }

    public function test_stocktake_tracks_missing_and_added_serials_at_their_cost()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        $value = DB::transaction(fn () => SerialInventory::stocktake('BRG', 'OP-1', '2025-02-01', [
            'qty' => 2, 'serial_numbers' => ['B', 'C'], 'serial_costs' => ['C' => 150],
        ]));
        $this->assertEquals(-50, $value);
        $this->assertSame('OP-1', DB::table('tblbarang_serial')->where('serial_number', 'A')->value('out_ref'));
        $this->assertEquals(150, DB::table('tblstok_fifo')->where('keterangan', 'OP-1')->value('harga'));
        SerialInventory::assertConsistent('BRG');
    }

    public function test_purchase_with_used_serial_cannot_be_removed()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        SerialInventory::sellLayer('BRG', $id, 1, 'JUAL-1');
        $this->expectException(InvalidArgumentException::class);
        SerialInventory::removeOrigin('BELI-1');
    }

    public function test_stocktake_rejects_missing_price_and_rolls_back_removed_serial()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        try {
            DB::transaction(fn () => SerialInventory::stocktake('BRG', 'OP-1', '2025-02-01', [
                'qty' => 2, 'serial_numbers' => ['B', 'C'], 'serial_costs' => [],
            ]));
            $this->fail('Harga pokok seharusnya wajib.');
        } catch (InvalidArgumentException $e) {
            $this->assertStringContainsString('harga pokok', $e->getMessage());
        }
        SerialInventory::assertConsistent('BRG');
        $this->assertNull(DB::table('tblbarang_serial')->where('serial_number', 'A')->value('out_type'));
    }

    public function test_stocktake_rollback_restores_missing_and_removes_added_serial()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        DB::transaction(fn () => SerialInventory::stocktake('BRG', 'OP-1', '2025-02-01', [
            'qty' => 2, 'serial_numbers' => ['B', 'C'], 'serial_costs' => ['C' => 150],
        ]));
        DB::transaction(function () use ($id) {
            SerialInventory::rollbackStocktake('OP-1');
            DB::table('tblstok_fifo')->where('id', $id)->increment('stok');
            DB::table('tbltransaksi_stok')->where('r_trans', 'OP-1')->delete();
        });
        $this->assertSame(0, DB::table('tblbarang_serial')->where('serial_number', 'C')->count());
        $this->assertNull(DB::table('tblbarang_serial')->where('serial_number', 'A')->value('out_type'));
        SerialInventory::assertConsistent('BRG');
    }

    public function test_duplicate_serials_are_rejected_without_partial_registration()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        $response = $this->enable([['id' => $id, 'serials' => ['A', 'a']]]);
        $this->assertSame(422, $response->getStatusCode());
        $this->assertSame(0, DB::table('tblbarang_serial')->count());
    }

    public function test_opening_failure_in_later_layer_rolls_back_earlier_layer()
    {
        $firstId = DB::table('tblstok_fifo')->value('id');
        $secondId = insert_fifo('2025-02-01', 'BRG', 'BELI-2', 1, 200, 200);
        DB::table('tblpersediaan')->where('kdPersediaan', 'BRG')->update(['stokPersediaan' => 3]);
        $response = $this->enable([
            ['id' => $firstId, 'serials' => ['A', 'B']],
            ['id' => $secondId, 'serials' => []],
        ]);
        $this->assertSame(422, $response->getStatusCode());
        $this->assertSame(0, DB::table('tblbarang_serial')->count());
    }

    public function test_purchase_with_wrong_serial_count_rolls_back_header_and_stock()
    {
        Schema::table('tblbarang', function (Blueprint $table) {
            $table->decimal('hrgPokok', 10, 2)->default(0);
        });
        Schema::table('tblpersediaan', function (Blueprint $table) {
            $table->decimal('lastPrice', 10, 2)->default(0);
        });
        Schema::create('tblpembelian', function (Blueprint $table) {
            $table->id();
            $table->string('noNota');
            $table->string('r_supplier');
            $table->decimal('subTotal', 10, 2);
            $table->date('tglPembelian');
            $table->decimal('disc', 10, 2);
            $table->decimal('discPercent', 10, 2);
            $table->decimal('tax', 10, 2);
            $table->decimal('pph', 10, 2);
            $table->decimal('total', 10, 2);
            $table->decimal('hutangPembelian', 10, 2);
            $table->string('note');
            $table->integer('term');
            $table->string('typeBayar');
            $table->date('jthTempo');
            $table->timestamps();
        });
        Schema::create('tblpembelian_detail', function (Blueprint $table) {
            $table->id();
            $table->string('r_noNota');
        });
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        $request = Request::create('/', 'POST', [
            ['tglNota' => '2025-02-01', 'noNota' => 'BELI-2', 'subtotal' => 200, 'total' => 200,
                'term' => '1', 'jthTempo' => '2025-02-10', 'kdSupplier' => 'S1', 'disc' => 0, 'tax' => 0],
            [['kdBarang' => 'BRG', 'nmBarang' => 'Barang', 'qty' => 2, 'hrgPokok' => 100,
                'total' => 200, 'serial_numbers' => ['C']]],
            ['metodeBayar' => 'cash'],
        ]);
        $response = app(pembelianController::class)->simpanPembelian($request);
        $this->assertSame(422, $response->getStatusCode());
        $this->assertSame(0, DB::table('tblpembelian')->count());
        $this->assertSame(1, DB::table('tblstok_fifo')->count());
        SerialInventory::assertConsistent('BRG');
    }

    public function test_old_sale_without_serial_data_cannot_be_cancelled()
    {
        $id = DB::table('tblstok_fifo')->value('id');
        insert_trans_stok('JUAL-LAMA', $id, 1, 100);
        DB::table('tblpenjualan_detail')->insert(['r_noPenjualan' => 'JUAL-LAMA', 'r_kdBarang' => 'BRG', 'qty' => 1]);
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        $this->expectException(InvalidArgumentException::class);
        SerialInventory::restoreSale('JUAL-LAMA');
    }

    public function test_empty_stock_can_enable_serial_tracking()
    {
        DB::table('tblstok_fifo')->delete();
        DB::table('tblpersediaan')->update(['stokPersediaan' => 0]);
        Route::post('/test-serial/{code}', [SerialInventoryController::class, 'enable']);
        $this->postJson('/test-serial/BRG', ['layers' => []])->assertOk();
        SerialInventory::assertConsistent('BRG');
    }

    public function test_stock_list_includes_all_products_and_only_available_serials()
    {
        DB::table('tblpersediaan')->where('kdPersediaan', 'BRG')->update([
            'nmPersediaan' => 'Barang serial', 'ktgPersediaan' => 'K1',
        ]);
        DB::table('tblkategori')->insert(['kodeKtg' => 'K1', 'namaKtg' => 'Elektronik']);
        DB::table('tblpersediaan')->insert([
            ['kdPersediaan' => 'LAIN', 'nmPersediaan' => 'Tanpa master', 'stokPersediaan' => 3],
            ['kdPersediaan' => 'BIASA', 'nmPersediaan' => 'Barang biasa', 'stokPersediaan' => 4],
        ]);
        DB::table('tblbarang')->insert(['kdBarang' => 'BIASA']);
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        SerialInventory::sellLayer('BRG', $id, 1, 'JUAL-1');

        $this->withoutMiddleware();
        $items = collect($this->getJson('/api/stok/serial')->assertOk()->json('data'))->keyBy('kdPersediaan');
        $this->assertCount(3, $items);
        $this->assertSame(['B'], $items['BRG']['serial_numbers']);
        $this->assertSame('Elektronik', $items['BRG']['namaKtg']);
        $this->assertSame([], $items['LAIN']['serial_numbers']);
        $this->assertSame([], $items['BIASA']['serial_numbers']);
    }

    public function test_current_stock_valuation_uses_fifo_and_estimates_unmatched_stock()
    {
        Schema::table('tblpersediaan', function (Blueprint $table) {
            $table->decimal('lastPrice', 10, 2)->nullable();
        });
        DB::table('tblpersediaan')->where('kdPersediaan', 'BRG')->update(['stokPersediaan' => 5, 'lastPrice' => 300]);
        insert_fifo('2025-02-01', 'BRG', 'BELI-2', 1, 200, 200);
        DB::table('tblpersediaan')->insert([
            ['kdPersediaan' => 'EXCESS', 'stokPersediaan' => 3, 'lastPrice' => 300],
            ['kdPersediaan' => 'MATCH', 'stokPersediaan' => 2, 'lastPrice' => 300],
            ['kdPersediaan' => 'MISSING', 'stokPersediaan' => 2, 'lastPrice' => 100],
            ['kdPersediaan' => 'ZERO', 'stokPersediaan' => 0, 'lastPrice' => null],
        ]);
        insert_fifo('2025-01-01', 'EXCESS', 'BELI-1', 2, 150, 300);
        insert_fifo('2025-02-01', 'EXCESS', 'BELI-2', 2, 250, 500);
        $matched = insert_fifo('2025-01-01', 'MATCH', 'BELI-1', 2, 125, 250);
        insert_trans_stok('HILANG', $matched, 1, 125);

        $this->withoutMiddleware();
        $response = $this->getJson('/api/stok/nilai-tersedia')->assertOk()
            ->assertJsonPath('complete', true)->assertJsonPath('estimated_count', 3);
        $items = collect($response->json('data'))->keyBy('kdPersediaan');
        $this->assertEquals(2100, $response->json('subtotal'));
        $this->assertEquals(1000, $items['BRG']['value']);
        $this->assertEquals(650, $items['EXCESS']['value']);
        $this->assertEquals(250, $items['MATCH']['value']);
        $this->assertSame('fifo', $items['MATCH']['status']);
        $this->assertEquals(200, $items['MISSING']['value']);
        $this->assertEquals(0, $items['ZERO']['value']);
    }

    public function test_current_stock_valuation_flags_missing_cost_and_invalid_stock()
    {
        Schema::table('tblpersediaan', function (Blueprint $table) {
            $table->decimal('lastPrice', 10, 2)->nullable();
        });
        DB::table('tblpersediaan')->insert([
            ['kdPersediaan' => 'NO-COST', 'stokPersediaan' => 3, 'lastPrice' => 0],
            ['kdPersediaan' => 'NEGATIVE', 'stokPersediaan' => -1, 'lastPrice' => 100],
            ['kdPersediaan' => 'BAD-FIFO', 'stokPersediaan' => 1, 'lastPrice' => 100],
            ['kdPersediaan' => 'BAD-DATE', 'stokPersediaan' => 1, 'lastPrice' => 100],
            ['kdPersediaan' => 'NEG-FIFO', 'stokPersediaan' => 1, 'lastPrice' => 100],
            ['kdPersediaan' => 'FREE', 'stokPersediaan' => 1, 'lastPrice' => null],
        ]);
        insert_fifo('2025-01-01', 'BAD-FIFO', 'BELI-X', 1, -10, -10);
        insert_fifo('0000-00-00', 'BAD-DATE', 'BELI-X', 2, 10, 20);
        insert_fifo('2025-01-01', 'NEG-FIFO', 'BELI-X', -1, 10, -10);
        insert_fifo('2025-01-01', 'FREE', 'BELI-X', 1, 0, 0);

        $this->withoutMiddleware();
        $response = $this->getJson('/api/stok/nilai-tersedia')->assertOk()
            ->assertJsonPath('complete', false)->assertJsonPath('incomplete_count', 5);
        $items = collect($response->json('data'))->keyBy('kdPersediaan');
        $this->assertEquals(200, $response->json('subtotal'));
        $this->assertSame('missing_price', $items['NO-COST']['status']);
        $this->assertSame('invalid_stock', $items['NEGATIVE']['status']);
        $this->assertSame('invalid_fifo_price', $items['BAD-FIFO']['status']);
        $this->assertSame('invalid_fifo_date', $items['BAD-DATE']['status']);
        $this->assertSame('invalid_stock', $items['NEG-FIFO']['status']);
        $this->assertNull($items['NO-COST']['value']);
        $this->assertEquals(0, $items['FREE']['value']);
    }

    private function createValuationHeaders(): void
    {
        Schema::create('tblpenjualan', function (Blueprint $table) {
            $table->string('noPenjualan');
            $table->dateTime('tglPenjualan')->nullable();
        });
        Schema::create('tblopnum', function (Blueprint $table) {
            $table->string('kdOpnum');
            $table->dateTime('tglOpnum')->nullable();
        });
        Schema::create('tblheader_aplusan', function (Blueprint $table) {
            $table->string('kd_trans');
            $table->dateTime('tgl_trans')->nullable();
        });
    }

    public function test_fifo_valuation_reconstructs_end_of_day_using_transaction_dates()
    {
        $this->createValuationHeaders();
        $first = DB::table('tblstok_fifo')->value('id');
        DB::table('tblstok_fifo')->where('id', $first)->update(['stok' => 1.5]);
        $second = insert_fifo('2025-02-01', 'BRG', 'BELI-2', 2, 175, 525);
        insert_fifo('2025-04-01', 'BRG', 'BELI-3', 2, 500, 1000);
        DB::table('tblpersediaan')->update(['stokPersediaan' => 5.5]);
        DB::table('tblpenjualan')->insert([
            ['noPenjualan' => 'JUAL-1', 'tglPenjualan' => '2025-03-11 00:00:00'],
            ['noPenjualan' => 'JUAL-2', 'tglPenjualan' => '2025-03-10 23:59:59'],
        ]);
        insert_trans_stok('JUAL-1', $first, 1, 100);
        insert_trans_stok('JUAL-2', $second, 1, 175);

        $this->withoutMiddleware();
        $response = $this->getJson('/api/stok/nilai-fifo?date=2025-03-10')->assertOk()
            ->assertJsonPath('complete', true)
            ->assertJsonPath('data.0.kdPersediaan', 'BRG');
        $this->assertEquals(600, $response->json('subtotal'));
        $this->assertEquals(600, $response->json('data.0.fifo_value'));
        $this->getJson('/api/stok/nilai-fifo?date=bad')->assertUnprocessable();
        $this->getJson('/api/stok/nilai-fifo?date=2999-01-01')->assertUnprocessable();
    }

    public function test_fifo_valuation_marks_unresolved_movements_and_missing_layers_incomplete()
    {
        $this->createValuationHeaders();
        $first = DB::table('tblstok_fifo')->value('id');
        DB::table('tblpenjualan')->insert(['noPenjualan' => 'SAMA', 'tglPenjualan' => '2025-03-11']);
        DB::table('tblopnum')->insert(['kdOpnum' => 'SAMA', 'tglOpnum' => '2025-03-11']);
        insert_trans_stok('SAMA', $first, 1, 100);
        insert_trans_stok('HILANG', $first, 1, 100);
        insert_trans_stok('HILANG', 999, 1, 100);
        DB::table('tblpersediaan')->insert(['kdPersediaan' => 'LAIN', 'stokPersediaan' => 3]);
        insert_fifo('2025-01-01', 'TANPA-BARANG', 'BELI-X', 1, 50, 50);

        $this->withoutMiddleware();
        $response = $this->getJson('/api/stok/nilai-fifo?date=2025-03-10')->assertOk()
            ->assertJsonPath('complete', false)
            ->assertJsonPath('incomplete_count', 2)
            ->assertJsonPath('orphan_layers', true)
            ->assertJsonPath('orphan_movements', true);
        $this->assertNull($response->json('data.0.fifo_value'));
        $this->assertEquals(0, $response->json('subtotal'));
    }

    public function test_fifo_valuation_uses_stocktake_and_nozzle_transaction_dates()
    {
        $this->createValuationHeaders();
        $first = DB::table('tblstok_fifo')->value('id');
        DB::table('tblstok_fifo')->where('id', $first)->update(['stok' => 0]);
        DB::table('tblpersediaan')->update(['stokPersediaan' => 0]);
        DB::table('tblopnum')->insert(['kdOpnum' => 'OP-1', 'tglOpnum' => '2025-03-11']);
        DB::table('tblheader_aplusan')->insert(['kd_trans' => 'NOS-1', 'tgl_trans' => '2025-03-12']);
        insert_trans_stok('OP-1', $first, 1, 100);
        insert_trans_stok('NOS-1', $first, 1, 100);

        $this->withoutMiddleware();
        $before = $this->getJson('/api/stok/nilai-fifo?date=2025-03-10')->assertOk()->assertJsonPath('complete', true);
        $after = $this->getJson('/api/stok/nilai-fifo?date=2025-03-11')->assertOk()->assertJsonPath('complete', true);
        $this->assertEquals(200, $before->json('subtotal'));
        $this->assertEquals(100, $after->json('subtotal'));
    }

    public function test_sold_serials_include_sale_and_customer_but_not_available_or_missing_items()
    {
        Schema::create('tblpenjualan', function (Blueprint $table) {
            $table->id();
            $table->string('noPenjualan');
            $table->date('tglPenjualan');
            $table->string('r_pelanggan');
        });
        Schema::create('tblpelanggan', function (Blueprint $table) {
            $table->id();
            $table->string('kdPelanggan');
            $table->string('nmPelanggan');
        });
        DB::table('tblbarang')->where('kdBarang', 'BRG')->update(['nmBarang' => 'Kamera']);
        DB::table('tblpenjualan')->insert(['noPenjualan' => 'JUAL-1', 'tglPenjualan' => '2025-02-01', 'r_pelanggan' => 'P1']);
        DB::table('tblpelanggan')->insert(['kdPelanggan' => 'P1', 'nmPelanggan' => 'Pelanggan']);
        $id = DB::table('tblstok_fifo')->value('id');
        $this->enable([['id' => $id, 'serials' => ['A', 'B']]]);
        SerialInventory::sellLayer('BRG', $id, 1, 'JUAL-1');
        DB::table('tblpenjualan_detail')->insert(['r_noPenjualan' => 'JUAL-1', 'r_kdBarang' => 'BRG', 'qty' => 1]);
        insert_trans_stok('JUAL-1', $id, 1, 100);
        DB::table('tblbarang_serial')->insert([
            'kd_barang' => 'BRG', 'serial_number' => 'C', 'fifo_id' => $id,
            'origin_type' => 'opening', 'origin_ref' => 'BELI-1',
            'out_type' => 'stocktake', 'out_ref' => 'OP-1',
        ]);
        DB::table('tblbarang_serial')->insert([
            'kd_barang' => 'BRG', 'serial_number' => 'D', 'fifo_id' => $id,
            'origin_type' => 'opening', 'origin_ref' => 'BELI-1',
            'out_type' => 'sale', 'out_ref' => 'NOTA-HILANG',
        ]);

        $this->withoutMiddleware();
        $this->getJson('/api/stok/serial-terjual')->assertOk()->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.serial_number', 'A')
            ->assertJsonPath('data.0.kd_barang', 'BRG')
            ->assertJsonPath('data.0.nmBarang', 'Kamera')
            ->assertJsonPath('data.0.origin_ref', 'BELI-1')
            ->assertJsonPath('data.0.out_ref', 'JUAL-1')
            ->assertJsonPath('data.0.tglPenjualan', '2025-02-01')
            ->assertJsonPath('data.0.nmPelanggan', 'Pelanggan')
            ->assertJsonPath('data.1.out_ref', 'NOTA-HILANG')
            ->assertJsonPath('data.1.tglPenjualan', null);

        SerialInventory::restoreSale('JUAL-1');
        $this->getJson('/api/stok/serial-terjual')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.serial_number', 'D');
    }

    public function test_stock_and_sold_tracking_require_authentication()
    {
        $this->getJson('/api/stok/serial')->assertUnauthorized();
        $this->getJson('/api/stok/serial-terjual')->assertUnauthorized();
        $this->getJson('/api/stok/serial-tracking')->assertUnauthorized();
        $this->getJson('/api/stok/nilai-fifo?date=2025-03-10')->assertUnauthorized();
        $this->getJson('/api/stok/nilai-tersedia')->assertUnauthorized();
    }

    public function test_tracking_includes_purchase_receipt_and_unresolved_origins_for_all_statuses()
    {
        Schema::create('tblpembelian', function (Blueprint $table) {
            $table->id('idPembelian');
            $table->string('noNota');
            $table->date('tglPembelian');
            $table->string('r_supplier');
        });
        Schema::create('tblpembelian_detail', function (Blueprint $table) {
            $table->id();
            $table->string('r_noNota');
            $table->string('kdBarang');
        });
        Schema::create('tblterimabbm', function (Blueprint $table) {
            $table->id();
            $table->string('kd_terima');
            $table->date('tgl_terima');
            $table->string('kd_supplier');
            $table->string('no_po');
        });
        Schema::create('tblterimabbm_detail', function (Blueprint $table) {
            $table->id();
            $table->string('r_kdterima');
            $table->string('kd_barang');
        });
        Schema::create('tblsupplier', function (Blueprint $table) {
            $table->id();
            $table->string('kdSupplier');
            $table->string('nmSupplier');
        });
        Schema::create('tblpenjualan', function (Blueprint $table) {
            $table->id();
            $table->string('noPenjualan');
            $table->date('tglPenjualan');
            $table->string('r_pelanggan');
        });
        Schema::create('tblpelanggan', function (Blueprint $table) {
            $table->id();
            $table->string('kdPelanggan');
            $table->string('nmPelanggan');
        });
        DB::table('tblbarang')->where('kdBarang', 'BRG')->update(['nmBarang' => 'Kamera']);
        DB::table('tblbarang')->insert(['kdBarang' => 'LAIN', 'nmBarang' => 'Barang lain']);
        DB::table('tblsupplier')->insert(['kdSupplier' => 'S1', 'nmSupplier' => 'Pemasok A']);
        DB::table('tblpembelian')->insert([
            ['noNota' => 'BELI-1', 'tglPembelian' => '2025-01-01', 'r_supplier' => 'S1'],
            ['noNota' => 'SAMA', 'tglPembelian' => '2025-01-02', 'r_supplier' => 'S1'],
        ]);
        DB::table('tblpembelian_detail')->insert([
            ['r_noNota' => 'BELI-1', 'kdBarang' => 'BRG'],
            ['r_noNota' => 'SAMA', 'kdBarang' => 'BRG'],
        ]);
        DB::table('tblterimabbm')->insert([
            ['kd_terima' => 'TERIMA-1', 'tgl_terima' => '2025-02-01', 'kd_supplier' => 'S1', 'no_po' => 'PO-1'],
            ['kd_terima' => 'SAMA', 'tgl_terima' => '2025-02-02', 'kd_supplier' => 'S1', 'no_po' => 'PO-2'],
        ]);
        DB::table('tblterimabbm_detail')->insert([
            ['r_kdterima' => 'TERIMA-1', 'kd_barang' => 'BRG'],
            ['r_kdterima' => 'SAMA', 'kd_barang' => 'BRG'],
        ]);
        DB::table('tblpenjualan')->insert(['noPenjualan' => 'JUAL-1', 'tglPenjualan' => '2025-03-01', 'r_pelanggan' => 'P1']);
        DB::table('tblpelanggan')->insert(['kdPelanggan' => 'P1', 'nmPelanggan' => 'Pelanggan A']);
        $fifo = DB::table('tblstok_fifo')->value('id');
        $rows = [
            ['serial_number' => 'BELI', 'origin_type' => 'purchase', 'origin_ref' => 'BELI-1'],
            ['serial_number' => 'JUAL', 'origin_type' => 'purchase', 'origin_ref' => 'BELI-1', 'out_type' => 'sale', 'out_ref' => 'JUAL-1'],
            ['serial_number' => 'TERIMA', 'origin_type' => 'opening', 'origin_ref' => 'TERIMA-1'],
            ['serial_number' => 'TERIMA-LANGSUNG', 'origin_type' => 'receipt', 'origin_ref' => 'TERIMA-1'],
            ['serial_number' => 'BELI-LAMA', 'origin_type' => 'opening', 'origin_ref' => 'BELI-1'],
            ['serial_number' => 'HILANG', 'origin_type' => 'opening', 'origin_ref' => 'TIDAK-ADA'],
            ['serial_number' => 'AMBIGU', 'origin_type' => 'opening', 'origin_ref' => 'SAMA'],
            ['serial_number' => 'OPNAME', 'origin_type' => 'stocktake', 'origin_ref' => 'BELI-1', 'out_type' => 'stocktake', 'out_ref' => 'JUAL-1'],
            ['serial_number' => 'BEDA', 'origin_type' => 'opening', 'origin_ref' => 'BELI-1', 'kd_barang' => 'LAIN'],
        ];
        foreach ($rows as $row) {
            DB::table('tblbarang_serial')->insert(array_merge(['kd_barang' => 'BRG', 'fifo_id' => $fifo], $row));
        }

        $this->withoutMiddleware();
        $data = collect($this->getJson('/api/stok/serial-tracking')->assertOk()->json('data'))->keyBy('serial_number');
        $this->assertCount(9, $data);
        $this->assertSame('purchase', $data['BELI']['purchase_type']);
        $this->assertSame('2025-01-01', $data['BELI']['purchase_date']);
        $this->assertSame('Pemasok A', $data['BELI']['purchase_supplier']);
        $this->assertNull($data['BELI']['out_type']);
        $this->assertSame('Pelanggan A', $data['JUAL']['nmPelanggan']);
        DB::table('tblpelanggan')->insert(['kdPelanggan' => 'P1', 'nmPelanggan' => 'Pelanggan B']);
        $duplicateCustomer = $this->getJson('/api/stok/serial-tracking')->assertOk()->assertJsonCount(9, 'data')
            ->json('data');
        $sold = collect($duplicateCustomer)->firstWhere('serial_number', 'JUAL');
        $this->assertSame(2, $sold['customer_count']);
        $this->assertNull($sold['nmPelanggan']);
        $this->assertSame('receipt', $data['TERIMA']['purchase_type']);
        $this->assertSame('2025-02-01', $data['TERIMA']['purchase_date']);
        $this->assertSame('PO-1', $data['TERIMA']['purchase_order']);
        $this->assertSame('receipt', $data['TERIMA-LANGSUNG']['purchase_type']);
        $this->assertSame('purchase', $data['BELI-LAMA']['purchase_type']);
        $this->assertSame('unavailable', $data['HILANG']['purchase_status']);
        $this->assertSame('unavailable', $data['BEDA']['purchase_status']);
        $this->assertSame('ambiguous', $data['AMBIGU']['purchase_status']);
        $this->assertNull($data['AMBIGU']['purchase_date']);
        $this->assertSame('stocktake', $data['OPNAME']['purchase_status']);
        $this->assertNull($data['OPNAME']['tglPenjualan']);
    }
}
