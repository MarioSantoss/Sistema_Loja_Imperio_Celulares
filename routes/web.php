<?php

use App\Http\Controllers\CashTransactionController;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\RepairOrderController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\ServiceRequestController;
use App\Http\Controllers\StockMovementController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::get('catalogo', [CatalogController::class, 'index'])->name('catalog.index');
Route::get('catalogo/{product}', [CatalogController::class, 'show'])->name('catalog.show');
Route::get('autoatendimento', [ServiceRequestController::class, 'create'])->name('self-service.create');
Route::post('autoatendimento', [ServiceRequestController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('self-service.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::resource('assistencias', RepairOrderController::class)
        ->parameters(['assistencias' => 'repair_order'])
        ->except(['edit', 'destroy'])
        ->names('repairs');

    Route::middleware('can:manage-store')->group(function () {
        Route::get('relatorios', [ReportController::class, 'index'])->name('reports.index');
        Route::get('relatorios/{report}/csv', [ReportController::class, 'csv'])->name('reports.csv');
        Route::get('relatorios/{report}/imprimir', [ReportController::class, 'print'])->name('reports.print');

        Route::get('produtos', [ProductController::class, 'index'])->name('products.index');
        Route::get('produtos/cadastrar', [ProductController::class, 'create'])->name('products.create');
        Route::post('produtos', [ProductController::class, 'store'])->name('products.store');
        Route::get('produtos/{product}', [ProductController::class, 'show'])->name('products.show');
        Route::get('produtos/{product}/editar', [ProductController::class, 'edit'])->name('products.edit');
        Route::patch('produtos/{product}', [ProductController::class, 'update'])->name('products.update');
        Route::delete('produtos/{product}', [ProductController::class, 'destroy'])->name('products.destroy');

        Route::get('movimentacoes', [StockMovementController::class, 'index'])->name('movements.index');
        Route::post('movimentacoes', [StockMovementController::class, 'store'])->name('movements.store');

        Route::resource('clientes', CustomerController::class)
            ->parameters(['clientes' => 'customer'])
            ->except(['create', 'edit'])
            ->names('customers');

        Route::get('vendas', [SaleController::class, 'index'])->name('sales.index');
        Route::post('vendas', [SaleController::class, 'store'])->name('sales.store');
        Route::get('vendas/{sale}', [SaleController::class, 'show'])->name('sales.show');

        Route::get('caixa', [CashTransactionController::class, 'index'])->name('cash.index');
        Route::post('caixa', [CashTransactionController::class, 'store'])->name('cash.store');

        Route::get('solicitacoes', [ServiceRequestController::class, 'index'])->name('service-requests.index');
        Route::patch('solicitacoes/{service_request}', [ServiceRequestController::class, 'update'])->name('service-requests.update');
    });

    Route::middleware('can:manage-owner')->group(function () {
        Route::get('usuarios', [UserController::class, 'index'])->name('users.index');
        Route::post('usuarios', [UserController::class, 'store'])->name('users.store');
        Route::patch('usuarios/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('usuarios/{user}', [UserController::class, 'destroy'])->name('users.destroy');
    });
});

require __DIR__.'/settings.php';
