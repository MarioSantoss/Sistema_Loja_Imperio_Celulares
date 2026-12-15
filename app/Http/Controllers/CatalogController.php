<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->string('search')->trim()->toString();

        $products = Product::query()
            ->where('stock', '>', 0)
            ->select(['id', 'name', 'brand', 'ram', 'storage', 'color', 'sale_price', 'stock'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('brand', 'like', "%{$search}%")
                        ->orWhere('ram', 'like', "%{$search}%")
                        ->orWhere('storage', 'like', "%{$search}%")
                        ->orWhere('color', 'like', "%{$search}%");
                });
            })
            ->orderBy('name')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('catalog/index', [
            'products' => $products,
            'search' => $search,
        ]);
    }

    public function show(Product $product): Response
    {
        abort_if($product->stock < 1, 404);

        return Inertia::render('catalog/show', [
            'product' => $product->only([
                'id',
                'name',
                'brand',
                'ram',
                'storage',
                'color',
                'sale_price',
                'stock',
            ]),
        ]);
    }
}
