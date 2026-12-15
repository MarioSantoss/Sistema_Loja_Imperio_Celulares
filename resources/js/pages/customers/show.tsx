import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, Save, ShoppingBag, Wrench } from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { index, update } from '@/routes/customers';
import { show as repairShow } from '@/routes/repairs';
import { show as saleShow } from '@/routes/sales';
import { Field } from './index';
import { StatusBadge } from '@/pages/repairs/index';

type Customer = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    document: string | null;
    notes: string | null;
    created_at: string;
    repair_orders: {
        id: number;
        device_model: string;
        status: string;
        service_price: string;
        created_at: string;
    }[];
    sales: {
        id: number;
        total: string;
        created_at: string;
        items: {
            id: number;
            quantity: number;
            subtotal: string;
            product: { name: string };
        }[];
    }[];
};

export default function ShowCustomer({ customer }: { customer: Customer }) {
    return (
        <>
            <Head title={customer.name} />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-6xl">
                    <Link
                        href={index()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580] hover:text-[#e2613f]"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar para clientes
                    </Link>
                    <div className="mt-5 grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm">
                            <h1 className="text-2xl font-semibold text-[#17212b]">
                                {customer.name}
                            </h1>
                            <p className="mt-1 text-sm text-[#71808e]">
                                Cliente desde{' '}
                                {formatDateTime(customer.created_at)}
                            </p>
                            <Form
                                {...update.form.patch(customer.id)}
                                className="mt-6 space-y-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <Field label="Nome" error={errors.name}>
                                            <input
                                                name="name"
                                                defaultValue={customer.name}
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Telefone / WhatsApp"
                                            error={errors.phone}
                                        >
                                            <input
                                                name="phone"
                                                defaultValue={customer.phone}
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="E-mail"
                                            error={errors.email}
                                        >
                                            <input
                                                name="email"
                                                type="email"
                                                defaultValue={
                                                    customer.email ?? ''
                                                }
                                            />
                                        </Field>
                                        <Field
                                            label="Documento"
                                            error={errors.document}
                                        >
                                            <input
                                                name="document"
                                                defaultValue={
                                                    customer.document ?? ''
                                                }
                                            />
                                        </Field>
                                        <Field
                                            label="Observações"
                                            error={errors.notes}
                                        >
                                            <textarea
                                                name="notes"
                                                defaultValue={
                                                    customer.notes ?? ''
                                                }
                                                rows={4}
                                            />
                                        </Field>
                                        <button
                                            disabled={processing}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white"
                                        >
                                            <Save className="size-4" />
                                            Salvar cliente
                                        </button>
                                    </>
                                )}
                            </Form>
                        </section>

                        <div className="space-y-5">
                            <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                                <div className="flex items-center gap-3 border-b border-[#edf0f2] px-5 py-4">
                                    <Wrench className="size-5 text-[#e2613f]" />
                                    <div>
                                        <h2 className="font-semibold text-[#17212b]">
                                            Assistências
                                        </h2>
                                        <p className="text-xs text-[#8995a0]">
                                            {customer.repair_orders.length}{' '}
                                            registro(s)
                                        </p>
                                    </div>
                                </div>
                                <div className="divide-y divide-[#edf0f2]">
                                    {customer.repair_orders.map((repair) => (
                                        <Link
                                            key={repair.id}
                                            href={repairShow(repair.id)}
                                            className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#fffaf8]"
                                        >
                                            <div>
                                                <p className="font-semibold text-[#34414d]">
                                                    #{repair.id} ·{' '}
                                                    {repair.device_model}
                                                </p>
                                                <p className="mt-1 text-xs text-[#8995a0]">
                                                    {formatDateTime(
                                                        repair.created_at,
                                                    )}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <StatusBadge
                                                    status={repair.status}
                                                />
                                                <p className="mt-1 text-sm font-semibold">
                                                    {formatCurrency(
                                                        repair.service_price,
                                                    )}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                                {customer.repair_orders.length === 0 && (
                                    <p className="px-5 py-8 text-center text-sm text-[#8995a0]">
                                        Sem assistências registradas.
                                    </p>
                                )}
                            </section>

                            <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                                <div className="flex items-center gap-3 border-b border-[#edf0f2] px-5 py-4">
                                    <ShoppingBag className="size-5 text-[#e2613f]" />
                                    <div>
                                        <h2 className="font-semibold text-[#17212b]">
                                            Compras
                                        </h2>
                                        <p className="text-xs text-[#8995a0]">
                                            {customer.sales.length} registro(s)
                                        </p>
                                    </div>
                                </div>
                                <div className="divide-y divide-[#edf0f2]">
                                    {customer.sales.map((sale) => (
                                        <Link
                                            key={sale.id}
                                            href={saleShow(sale.id)}
                                            className="block px-5 py-4 hover:bg-[#fffaf8]"
                                        >
                                            <div className="flex justify-between gap-4">
                                                <div>
                                                    <p className="font-semibold text-[#34414d]">
                                                        Venda #{sale.id}
                                                    </p>
                                                    <p className="text-xs text-[#8995a0]">
                                                        {formatDateTime(
                                                            sale.created_at,
                                                        )}
                                                    </p>
                                                </div>
                                                <p className="font-semibold">
                                                    {formatCurrency(sale.total)}
                                                </p>
                                            </div>
                                            <p className="mt-2 text-xs leading-5 text-[#71808e]">
                                                {sale.items
                                                    .map(
                                                        (item) =>
                                                            `${item.quantity}x ${item.product.name}`,
                                                    )
                                                    .join(' · ')}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                                {customer.sales.length === 0 && (
                                    <p className="px-5 py-8 text-center text-sm text-[#8995a0]">
                                        Sem compras registradas.
                                    </p>
                                )}
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

ShowCustomer.layout = {
    breadcrumbs: [{ title: 'Clientes', href: index() }, { title: 'Histórico' }],
};
