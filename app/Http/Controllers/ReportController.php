<?php

namespace App\Http\Controllers;

use App\CashTransactionType;
use App\Models\CashTransaction;
use App\Models\Product;
use App\Models\RepairOrder;
use App\Models\Sale;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    private const REPORTS = ['sales', 'repairs', 'cash', 'stock'];

    public function index(Request $request): InertiaResponse
    {
        Gate::authorize('manage-store');
        [$from, $to] = $this->period($request);

        $sales = Sale::query()->whereBetween('created_at', [$from, $to])->get();
        $repairs = RepairOrder::query()->whereBetween('created_at', [$from, $to])->get();
        $cashEntries = CashTransaction::query()
            ->where('type', CashTransactionType::Entry)
            ->whereBetween('occurred_at', [$from, $to])
            ->sum('amount');
        $cashExits = CashTransaction::query()
            ->where('type', CashTransactionType::Exit)
            ->whereBetween('occurred_at', [$from, $to])
            ->sum('amount');

        return Inertia::render('reports/index', [
            'period' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ],
            'summary' => [
                'salesCount' => $sales->count(),
                'salesTotal' => (float) $sales->sum('total'),
                'repairsCount' => $repairs->count(),
                'cashEntries' => (float) $cashEntries,
                'cashExits' => (float) $cashExits,
                'cashBalance' => (float) $cashEntries - (float) $cashExits,
                'lowStockCount' => Product::query()->whereColumn('stock', '<=', 'minimum_stock')->count(),
            ],
        ]);
    }

    public function csv(Request $request, string $report): StreamedResponse
    {
        Gate::authorize('manage-store');
        abort_unless(in_array($report, self::REPORTS, true), 404);
        [$from, $to] = $this->period($request);
        [$title, $headers, $rows] = $this->reportData($report, $from, $to);

        $filename = $report.'-'.$from->toDateString().'_a_'.$to->toDateString().'.csv';

        return Response::streamDownload(function () use ($headers, $rows): void {
            $output = fopen('php://output', 'wb');

            if ($output === false) {
                return;
            }

            fwrite($output, "\xEF\xBB\xBF");
            fputcsv($output, $headers, ';', '"', '\\');

            foreach ($rows as $row) {
                fputcsv(
                    $output,
                    array_map(fn ($value): string => $this->safeCsvValue((string) ($value ?? '')), $row),
                    ';',
                    '"',
                    '\\',
                );
            }

            fclose($output);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function print(Request $request, string $report): InertiaResponse
    {
        Gate::authorize('manage-store');
        abort_unless(in_array($report, self::REPORTS, true), 404);
        [$from, $to] = $this->period($request);
        [$title, $headers, $rows] = $this->reportData($report, $from, $to);

        return Inertia::render('reports/print', [
            'title' => $title,
            'period' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ],
            'headers' => $headers,
            'rows' => $rows,
        ]);
    }

    /**
     * @return array{Carbon, Carbon}
     */
    private function period(Request $request): array
    {
        $validated = $request->validate([
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $from = isset($validated['from'])
            ? Carbon::parse($validated['from'])->startOfDay()
            : Carbon::today()->startOfMonth();
        $to = isset($validated['to'])
            ? Carbon::parse($validated['to'])->endOfDay()
            : Carbon::today()->endOfDay();

        return [$from, $to];
    }

    /**
     * @return array{string, list<string>, array<int, array<int, int|string|null>>}
     */
    private function reportData(string $report, Carbon $from, Carbon $to): array
    {
        if ($report === 'sales') {
            $sales = Sale::query()
                ->with('customer:id,name', 'user:id,name')
                ->whereBetween('created_at', [$from, $to])
                ->latest()
                ->get();

            return [
                'Relatório de vendas',
                ['ID', 'Data', 'Cliente', 'Pagamento', 'Subtotal', 'Desconto', 'Total', 'Atendente'],
                $sales->map(fn (Sale $sale): array => [
                    $sale->id,
                    $sale->created_at->format('d/m/Y H:i'),
                    $sale->customer->name ?? 'Não identificado',
                    $sale->payment_method->value,
                    number_format((float) $sale->subtotal, 2, ',', '.'),
                    number_format((float) $sale->discount, 2, ',', '.'),
                    number_format((float) $sale->total, 2, ',', '.'),
                    $sale->user->name ?? 'Sistema',
                ])->all(),
            ];
        }

        if ($report === 'repairs') {
            $repairs = RepairOrder::query()
                ->with('customer:id,name,phone')
                ->whereBetween('created_at', [$from, $to])
                ->latest()
                ->get();

            return [
                'Relatório de assistências',
                ['ID', 'Data', 'Cliente', 'Telefone', 'Aparelho', 'Modelo da peça', 'Valor', 'Status', 'Garantia'],
                $repairs->map(fn (RepairOrder $repair): array => [
                    $repair->id,
                    $repair->created_at->format('d/m/Y H:i'),
                    $repair->customer->name ?? '',
                    $repair->customer->phone ?? '',
                    $repair->device_brand.' '.$repair->device_model,
                    $repair->part_model ?? 'Não informado',
                    number_format((float) $repair->service_price, 2, ',', '.'),
                    $repair->status->value,
                    $repair->warranty_ends_at?->format('d/m/Y') ?? 'Não definida',
                ])->all(),
            ];
        }

        if ($report === 'cash') {
            $transactions = CashTransaction::query()
                ->with('user:id,name')
                ->whereBetween('occurred_at', [$from, $to])
                ->latest('occurred_at')
                ->get();

            return [
                'Relatório do fluxo de caixa',
                ['ID', 'Data', 'Tipo', 'Categoria', 'Descrição', 'Valor', 'Pagamento', 'Responsável'],
                $transactions->map(fn (CashTransaction $transaction): array => [
                    $transaction->id,
                    $transaction->occurred_at->format('d/m/Y H:i'),
                    $transaction->type->value,
                    $transaction->category,
                    $transaction->description,
                    number_format((float) $transaction->amount, 2, ',', '.'),
                    $transaction->payment_method->value ?? 'Não informado',
                    $transaction->user->name ?? 'Sistema',
                ])->all(),
            ];
        }

        $products = Product::query()
            ->whereColumn('stock', '<=', 'minimum_stock')
            ->orderByRaw('stock - minimum_stock')
            ->orderBy('name')
            ->get();

        return [
            'Relatório de estoque baixo',
            ['ID', 'Produto', 'Marca', 'Estoque atual', 'Estoque mínimo', 'Preço de venda'],
            $products->map(fn (Product $product): array => [
                $product->id,
                $product->name,
                $product->brand,
                $product->stock,
                $product->minimum_stock,
                number_format((float) $product->sale_price, 2, ',', '.'),
            ])->all(),
        ];
    }

    private function safeCsvValue(string $value): string
    {
        if (preg_match('/^[=+@-]/', $value) === 1) {
            return "'".$value;
        }

        return $value;
    }
}
