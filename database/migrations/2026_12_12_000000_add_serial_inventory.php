<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('tblbarang', function (Blueprint $table) {
            $table->boolean('serial_enabled')->default(false);
        });

        Schema::create('tblbarang_serial', function (Blueprint $table) {
            $table->id();
            $table->string('kd_barang', 20);
            $table->string('serial_number', 100);
            $table->unsignedBigInteger('fifo_id');
            $table->string('origin_type', 20);
            $table->string('origin_ref', 50);
            $table->string('out_type', 20)->nullable();
            $table->string('out_ref', 50)->nullable();
            $table->timestamps();
            $table->unique(['kd_barang', 'serial_number']);
            $table->index(['fifo_id', 'out_type']);
            $table->index(['origin_type', 'origin_ref']);
            $table->index(['out_type', 'out_ref']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('tblbarang_serial');
        Schema::table('tblbarang', function (Blueprint $table) {
            $table->dropColumn('serial_enabled');
        });
    }
};
