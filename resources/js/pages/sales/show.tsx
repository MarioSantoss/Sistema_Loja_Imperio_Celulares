import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { index } from '@/routes/sales';

type Sale = {
    id: number;
    payment_method: string;
    subtotal: string;
    discount: string;
    total: string;
    notes: string | null;
    created_at: string;
    customer: { name: string; phone: string } | null;
    user: { name: string } | null;
    items: {
        id: number;
        quantity: number;
        unit_price: string;
        subtotal: string;
        product: { name: string; brand: string };
    }[];
};

export default function ShowSale({ sale }: { sale: Sale }) {
    return (
        <>
            <Head title={`Venda #${sale.id}`} />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-3xl">
                    <div className="flex items-center justify-between print:hidden">
                        <Link
                            href={index()}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580] hover:text-[#e2613f]"
                        >
                            <ArrowLeft className="size-4" />
                            Voltar para vendas
                        </Link>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#dfe4e8] bg-white px-4 py-2 text-sm font-semibold text-[#586675]"
                        >
                            <Printer className="size-4" />
                            Imprimir
                        </button>
                    </div>
                    <article className="mt-5 rounded-xl border border-[#e5e8eb] bg-white p-7 shadow-sm sm:p-10">
                        <header className="flex flex-wrap justify-between gap-4 border-b border-[#edf0f2] pb-6">
                            <div>
                                <p className="text-sm font-semibold tracking-wide text-[#e2613f] uppercase">
                                    Império Celulares
                                </p>
                                <h1 className="mt-2 text-2xl font-semibold">
                                    Comprovante de venda
                                </h1>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold">
                                    Venda #{sale.id}
                                </p>
                                <p className="mt-1 text-sm text-[#71808e]">
                                    {formatDateTime(sale.created_at)}
                                </p>
                            </div>
                        </header>
                        <div className="grid gap-3 border-b border-[#edf0f2] py-6 text-sm sm:grid-cols-2">
                            <p>
                                <span className="text-[#8995a0]">Cliente:</span>
                                <br />
                                <strong>
                                    {sale.customer?.name ??
                                        'Consumidor não identificado'}
                                </strong>
                                {sale.customer && (
                                    <>
                                        <br />
                                        {sale.customer.phone}
                                    </>
                                )}
                            </p>
                            <p className="sm:text-right">
                                <span className="text-[#8995a0]">
                                    Atendido por:
                                </span>
                                <br />
                                <strong>{sale.user?.name ?? 'Equipe'}</strong>
                            </p>
                        </div>
                        <table className="mt-6 w-full text-left text-sm">
                            <thead className="border-b border-[#edf0f2] text-xs text-[#8995a0] uppercase">
                                <tr>
                                    <th className="py-3">Produto</th>
                                    <th className="py-3 text-center">Qtd.</th>
                                    <th className="py-3 text-right">
                                        Unitário
                                    </th>
                                    <th className="py-3 text-right">
                                        Subtotal
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sale.items.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-[#edf0f2]"
                                    >
                                        <td className="py-4">
                                            <p className="font-semibold">
                                                {item.product.name}
                                            </p>
                                            <p className="text-xs text-[#8995a0]">
                                                {item.product.brand}
                                            </p>
                                        </td>
                                        <td className="py-4 text-center">
                                            {item.quantity}
                                        </td>
                                        <td className="py-4 text-right">
                                            {formatCurrency(item.unit_price)}
                                        </td>
                                        <td className="py-4 text-right font-semibold">
                                            {formatCurrency(item.subtotal)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="mt-5 ml-auto max-w-xs space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-[#71808e]">Subtotal</span>
                                <span>{formatCurrency(sale.subtotal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#71808e]">Desconto</span>
                                <span>- {formatCurrency(sale.discount)}</span>
                            </div>
                            <div className="flex justify-between border-t border-[#dfe4e8] pt-3 text-lg font-semibold">
                                <span>Total</span>
                                <span>{formatCurrency(sale.total)}</span>
                            </div>
                            <p className="text-right text-[#71808e] capitalize">
                                Pagamento: {sale.payment_method}
                            </p>
                        </div>
                        {sale.notes && (
                            <p className="mt-6 rounded-lg bg-[#f7f8fa] p-4 text-sm text-[#71808e]">
                                {sale.notes}
                            </p>
                        )}
                    </article>
                </div>
            </div>
        </>
    );
}

ShowSale.layout = {
    breadcrumbs: [{ title: 'Vendas', href: index() }, { title: 'Comprovante' }],
};
