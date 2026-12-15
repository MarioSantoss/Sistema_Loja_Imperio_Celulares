<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('repair_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained()->restrictOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('device_brand', 100);
            $table->string('device_model', 150);
            $table->string('imei', 40)->nullable();
            $table->text('reported_issue');
            $table->text('service_performed')->nullable();
            $table->string('part_model')->nullable();
            $table->decimal('service_price', 10, 2);
            $table->string('status', 30)->default('aguardando');
            $table->dateTime('estimated_completion_at')->nullable();
            $table->dateTime('ready_at')->nullable();
            $table->date('warranty_ends_at')->nullable();
            $table->dateTime('notified_at')->nullable();
            $table->dateTime('delivered_at')->nullable();
            $table->dateTime('paid_at')->nullable();
            $table->string('payment_method', 20)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['status', 'created_at']);
            $table->index('warranty_ends_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('repair_orders');
    }
};
