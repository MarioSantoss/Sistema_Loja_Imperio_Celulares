import { Form, Head, Link } from '@inertiajs/react';
import { Eye, Search, UserPlus, Users } from 'lucide-react';
import InputError from '@/components/input-error';
import { dashboard } from '@/routes';
import { index, show, store } from '@/routes/customers';

type Customer = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    repair_orders_count: number;
    sales_count: number;
};
type Props = {
    customers: {
        data: Customer[];
        from: number | null;
        to: number | null;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    search: string;
};

export default function Customers({ customers, search }: Props) {
    return (
        <>
            <Head title="Clientes" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <p className="text-sm font-medium text-[#e2613f]">
                            Relacionamento
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                            Clientes
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Cadastro, contatos e histórico de compras e
                            assistências.
                        </p>
                    </div>
                    <div className="grid gap-5 xl:grid-cols-[1fr_.65fr]">
                        <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                            <div className="border-b border-[#edf0f2] p-4">
                                <Form {...index.form()} className="flex gap-3">
                                    <label className="relative flex-1">
                                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#9aa5ae]" />
                                        <input
                                            name="search"
                                            defaultValue={search}
                                            className="h-11 w-full rounded-lg border border-[#dfe4e8] pr-3 pl-10 text-sm outline-none focus:border-[#e2613f]"
                                            placeholder="Buscar por nome, telefone ou e-mail"
                                        />
                                    </label>
                                    <button className="rounded-lg border border-[#dfe4e8] px-4 text-sm font-semibold text-[#586675]">
                                        Buscar
                                    </button>
                                </Form>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-150 text-left text-sm">
                                    <thead className="bg-[#fafbfc] text-xs tracking-wide text-[#8995a0] uppercase">
                                        <tr>
                                            <th className="px-5 py-3">
                                                Cliente
                                            </th>
                                            <th className="px-5 py-3">
                                                Contato
                                            </th>
                                            <th className="px-5 py-3">
                                                Histórico
                                            </th>
                                            <th className="px-5 py-3" />
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#edf0f2]">
                                        {customers.data.map((customer) => (
                                            <tr key={customer.id}>
                                                <td className="px-5 py-4 font-semibold text-[#34414d]">
                                                    {customer.name}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="text-[#586675]">
                                                        {customer.phone}
                                                    </p>
                                                    <p className="text-xs text-[#8995a0]">
                                                        {customer.email ??
                                                            'E-mail não informado'}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-4 text-[#71808e]">
                                                    {
                                                        customer.repair_orders_count
                                                    }{' '}
                                                    assistência(s)
                                                    <br />
                                                    {customer.sales_count}{' '}
                                                    compra(s)
                                                </td>
                                                <td className="px-5 py-4 text-right">
                                                    <Link
                                                        href={show(customer.id)}
                                                        className="inline-flex size-8 items-center justify-center rounded-lg border border-[#dfe4e8] text-[#8995a0] hover:border-[#e2613f] hover:text-[#e2613f]"
                                                        aria-label={`Abrir ${customer.name}`}
                                                    >
                                                        <Eye className="size-4" />
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {customers.data.length === 0 && (
                                <p className="py-12 text-center text-sm text-[#8995a0]">
                                    <Users className="mx-auto mb-2 size-5" />
                                    Nenhum cliente encontrado.
                                </p>
                            )}
                            <div className="flex items-center justify-between border-t border-[#edf0f2] px-5 py-4 text-xs text-[#8995a0]">
                                <span>
                                    {customers.from ?? 0}-{customers.to ?? 0} de{' '}
                                    {customers.total}
                                </span>
                                <div className="flex gap-2">
                                    {customers.prev_page_url ? (
                                        <Link href={customers.prev_page_url}>
                                            Anterior
                                        </Link>
                                    ) : (
                                        <span>Anterior</span>
                                    )}
                                    {customers.next_page_url ? (
                                        <Link href={customers.next_page_url}>
                                            Próxima
                                        </Link>
                                    ) : (
                                        <span>Próxima</span>
                                    )}
                                </div>
                            </div>
                        </section>

                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                                <UserPlus className="size-5" />
                            </span>
                            <h2 className="mt-4 font-semibold text-[#17212b]">
                                Novo cliente
                            </h2>
                            <p className="mt-1 text-sm text-[#71808e]">
                                Cadastre contatos para manter o histórico da
                                loja.
                            </p>
                            <Form
                                {...store.form()}
                                resetOnSuccess
                                className="mt-5 space-y-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <Field label="Nome" error={errors.name}>
                                            <input name="name" required />
                                        </Field>
                                        <Field
                                            label="Telefone / WhatsApp"
                                            error={errors.phone}
                                        >
                                            <input
                                                name="phone"
                                                type="tel"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="E-mail"
                                            error={errors.email}
                                        >
                                            <input name="email" type="email" />
                                        </Field>
                                        <Field
                                            label="CPF / documento"
                                            error={errors.document}
                                        >
                                            <input name="document" />
                                        </Field>
                                        <Field
                                            label="Observações"
                                            error={errors.notes}
                                        >
                                            <textarea name="notes" rows={3} />
                                        </Field>
                                        <button
                                            disabled={processing}
                                            className="w-full rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                        >
                                            {processing
                                                ? 'Salvando...'
                                                : 'Cadastrar cliente'}
                                        </button>
                                    </>
                                )}
                            </Form>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

export function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactElement;
}) {
    return (
        <label className="grid gap-2 text-sm font-medium text-[#34414d]">
            {label}
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>textarea]:w-full [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[#dfe4e8] [&>textarea]:p-3 [&>textarea]:outline-none [&>textarea]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}

Customers.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Clientes', href: index() },
    ],
};
