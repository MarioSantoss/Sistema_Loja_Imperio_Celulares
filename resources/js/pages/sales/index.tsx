import { Form, Head, Link } from '@inertiajs/react';
import { Eye, Plus, ReceiptText, ShoppingBag, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import InputError from '@/components/input-error';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { dashboard } from '@/routes';
import { index, show, store } from '@/routes/sales';

type Product = {
    id: number;
    name: string;
    brand: string;
    sale_price: string;
    stock: number;
};
type Sale = {
    id: number;
    payment_method: string;
    total: string;
    created_at: string;
    customer: { name: string } | null;
    items: {
        id: number;
        quantity: number;
        subtotal: string;
        product: { name: string };
    }[];
};
type SaleRow = { key: number; product_id: string; quantity: number };

export default function Sales({
    customers,
    products,
    sales,
    summary,
}: {
    customers: { id: number; name: string; phone: string }[];
    products: Product[];
    sales: {
        data: Sale[];
        from: number | null;
        to: number | null;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    summary: { todayTotal: string | number; todayCount: number };
}) {
    const [rows, setRows] = useState<SaleRow[]>([
        { key: 1, product_id: '', quantity: 1 },
    ]);
    const [discount, setDiscount] = useState(0);
    const subtotal = useMemo(
        () =>
            rows.reduce((total, row) => {
                const product = products.find(
                    (item) => item.id === Number(row.product_id),
                );
                return (
                    total +
                    (product ? Number(product.sale_price) * row.quantity : 0)
                );
            }, 0),
        [products, rows],
    );

    const updateRow = (
        key: number,
        field: 'product_id' | 'quantity',
        value: string | number,
    ) => {
        setRows((current) =>
            current.map((row) =>
                row.key === key ? { ...row, [field]: value } : row,
            ),
        );
    };

    return (
        <>
            <Head title="Vendas" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-sm font-medium text-[#e2613f]">
                                Comercial
                            </p>
                            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                                Vendas
                            </h1>
                            <p className="mt-1 text-sm text-[#71808e]">
                                O estoque e o fluxo de caixa são atualizados
                                automaticamente.
                            </p>
                        </div>
                        <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-5 py-3">
                            <p className="text-xs font-medium text-emerald-700">
                                Vendas de hoje · {summary.todayCount}
                            </p>
                            <p className="text-xl font-semibold text-emerald-800">
                                {formatCurrency(summary.todayTotal)}
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 xl:grid-cols-[1fr_.65fr]">
                        <section className="rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm">
                            <div className="flex items-center gap-3">
                                <span className="flex size-10 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                                    <ShoppingBag className="size-5" />
                                </span>
                                <div>
                                    <h2 className="font-semibold text-[#17212b]">
                                        Nova venda
                                    </h2>
                                    <p className="text-sm text-[#71808e]">
                                        Selecione um ou mais produtos em
                                        estoque.
                                    </p>
                                </div>
                            </div>
                            <Form {...store.form()} className="mt-6 space-y-5">
                                {({ errors, processing }) => (
                                    <>
                                        <Field
                                            label="Cliente (opcional)"
                                            error={errors.customer_id}
                                        >
                                            <select
                                                name="customer_id"
                                                defaultValue=""
                                            >
                                                <option value="">
                                                    Consumidor não identificado
                                                </option>
                                                {customers.map((customer) => (
                                                    <option
                                                        key={customer.id}
                                                        value={customer.id}
                                                    >
                                                        {customer.name} -{' '}
                                                        {customer.phone}
                                                    </option>
                                                ))}
                                            </select>
                                        </Field>
                                        <div className="space-y-3">
                                            <p className="text-sm font-semibold text-[#34414d]">
                                                Produtos
                                            </p>
                                            {rows.map((row, index) => {
                                                const product = products.find(
                                                    (item) =>
                                                        item.id ===
                                                        Number(row.product_id),
                                                );
                                                return (
                                                    <div
                                                        key={row.key}
                                                        className="grid gap-3 rounded-lg border border-[#edf0f2] p-3 md:grid-cols-[1fr_110px_130px_40px]"
                                                    >
                                                        <Field
                                                            label="Produto"
                                                            error={
                                                                errors[
                                                                    `items.${index}.product_id`
                                                                ]
                                                            }
                                                        >
                                                            <select
                                                                name={`items[${index}][product_id]`}
                                                                value={
                                                                    row.product_id
                                                                }
                                                                onChange={(
                                                                    event,
                                                                ) =>
                                                                    updateRow(
                                                                        row.key,
                                                                        'product_id',
                                                                        event
                                                                            .target
                                                                            .value,
                                                                    )
                                                                }
                                                                required
                                                            >
                                                                <option value="">
                                                                    Selecione
                                                                </option>
                                                                {products.map(
                                                                    (
                                                                        option,
                                                                    ) => (
                                                                        <option
                                                                            key={
                                                                                option.id
                                                                            }
                                                                            value={
                                                                                option.id
                                                                            }
                                                                        >
                                                                            {
                                                                                option.name
                                                                            }{' '}
                                                                            ·{' '}
                                                                            {
                                                                                option.stock
                                                                            }{' '}
                                                                            un.
                                                                        </option>
                                                                    ),
                                                                )}
                                                            </select>
                                                        </Field>
                                                        <Field
                                                            label="Quantidade"
                                                            error={
                                                                errors[
                                                                    `items.${index}.quantity`
                                                                ]
                                                            }
                                                        >
                                                            <input
                                                                name={`items[${index}][quantity]`}
                                                                type="number"
                                                                min="1"
                                                                max={
                                                                    product?.stock
                                                                }
                                                                value={
                                                                    row.quantity
                                                                }
                                                                onChange={(
                                                                    event,
                                                                ) =>
                                                                    updateRow(
                                                                        row.key,
                                                                        'quantity',
                                                                        Number(
                                                                            event
                                                                                .target
                                                                                .value,
                                                                        ),
                                                                    )
                                                                }
                                                                required
                                                            />
                                                        </Field>
                                                        <div className="self-end pb-3 text-right">
                                                            <p className="text-xs text-[#8995a0]">
                                                                Subtotal
                                                            </p>
                                                            <p className="font-semibold text-[#34414d]">
                                                                {formatCurrency(
                                                                    product
                                                                        ? Number(
                                                                              product.sale_price,
                                                                          ) *
                                                                              row.quantity
                                                                        : 0,
                                                                )}
                                                            </p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                rows.length ===
                                                                1
                                                            }
                                                            onClick={() =>
                                                                setRows(
                                                                    (current) =>
                                                                        current.filter(
                                                                            (
                                                                                item,
                                                                            ) =>
                                                                                item.key !==
                                                                                row.key,
                                                                        ),
                                                                )
                                                            }
                                                            className="mt-6 inline-flex size-10 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30"
                                                            aria-label="Remover produto"
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                            <InputError
                                                message={errors.items}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setRows((current) => [
                                                        ...current,
                                                        {
                                                            key: Date.now(),
                                                            product_id: '',
                                                            quantity: 1,
                                                        },
                                                    ])
                                                }
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#e2613f]"
                                            >
                                                <Plus className="size-4" />
                                                Adicionar produto
                                            </button>
                                        </div>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <Field
                                                label="Forma de pagamento"
                                                error={errors.payment_method}
                                            >
                                                <select
                                                    name="payment_method"
                                                    defaultValue="dinheiro"
                                                    required
                                                >
                                                    <option value="dinheiro">
                                                        Dinheiro
                                                    </option>
                                                    <option value="pix">
                                                        PIX
                                                    </option>
                                                    <option value="cartao">
                                                        Cartão
                                                    </option>
                                                </select>
                                            </Field>
                                            <Field
                                                label="Desconto (R$)"
                                                error={errors.discount}
                                            >
                                                <input
                                                    name="discount"
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={discount}
                                                    onChange={(event) =>
                                                        setDiscount(
                                                            Number(
                                                                event.target
                                                                    .value,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </Field>
                                        </div>
                                        <Field
                                            label="Observações"
                                            error={errors.notes}
                                        >
                                            <textarea name="notes" rows={2} />
                                        </Field>
                                        <div className="flex items-end justify-between gap-4 border-t border-[#edf0f2] pt-5">
                                            <div>
                                                <p className="text-sm text-[#8995a0]">
                                                    Total a receber
                                                </p>
                                                <p className="text-2xl font-semibold text-[#17212b]">
                                                    {formatCurrency(
                                                        Math.max(
                                                            0,
                                                            subtotal - discount,
                                                        ),
                                                    )}
                                                </p>
                                            </div>
                                            <button
                                                disabled={processing}
                                                className="rounded-lg bg-[#e2613f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                            >
                                                {processing
                                                    ? 'Finalizando...'
                                                    : 'Finalizar venda'}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </section>

                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-[#17212b] p-6 text-white shadow-sm">
                            <ReceiptText className="size-7 text-[#ff8d6d]" />
                            <h2 className="mt-4 text-lg font-semibold">
                                Venda sem divergência
                            </h2>
                            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                                <li>• O preço é recalculado no servidor.</li>
                                <li>
                                    • A venda só é concluída se existir estoque.
                                </li>
                                <li>
                                    • Cada item gera uma saída no histórico.
                                </li>
                                <li>
                                    • O recebimento entra no fluxo de caixa.
                                </li>
                            </ul>
                        </section>
                    </div>

                    <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                        <div className="border-b border-[#edf0f2] px-5 py-4">
                            <h2 className="font-semibold text-[#17212b]">
                                Vendas recentes
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-170 text-left text-sm">
                                <thead className="bg-[#fafbfc] text-xs tracking-wide text-[#8995a0] uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Venda</th>
                                        <th className="px-5 py-3">Cliente</th>
                                        <th className="px-5 py-3">Itens</th>
                                        <th className="px-5 py-3">Pagamento</th>
                                        <th className="px-5 py-3 text-right">
                                            Total
                                        </th>
                                        <th className="px-5 py-3" />
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#edf0f2]">
                                    {sales.data.map((sale) => (
                                        <tr key={sale.id}>
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-[#34414d]">
                                                    #{sale.id}
                                                </p>
                                                <p className="text-xs text-[#8995a0]">
                                                    {formatDateTime(
                                                        sale.created_at,
                                                    )}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4 text-[#586675]">
                                                {sale.customer?.name ??
                                                    'Não identificado'}
                                            </td>
                                            <td className="px-5 py-4 text-xs text-[#71808e]">
                                                {sale.items
                                                    .map(
                                                        (item) =>
                                                            `${item.quantity}x ${item.product.name}`,
                                                    )
                                                    .join(', ')}
                                            </td>
                                            <td className="px-5 py-4 text-[#586675] capitalize">
                                                {sale.payment_method}
                                            </td>
                                            <td className="px-5 py-4 text-right font-semibold">
                                                {formatCurrency(sale.total)}
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <Link
                                                    href={show(sale.id)}
                                                    aria-label={`Ver venda ${sale.id}`}
                                                >
                                                    <Eye className="size-4 text-[#8995a0] hover:text-[#e2613f]" />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactElement;
}) {
    return (
        <label className="grid gap-1.5 text-sm font-medium text-[#34414d]">
            {label}
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>select]:h-11 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[#dfe4e8] [&>select]:bg-white [&>select]:px-3 [&>select]:outline-none [&>select]:focus:border-[#e2613f] [&>textarea]:w-full [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[#dfe4e8] [&>textarea]:p-3 [&>textarea]:outline-none [&>textarea]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}

Sales.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Vendas', href: index() },
    ],
};
