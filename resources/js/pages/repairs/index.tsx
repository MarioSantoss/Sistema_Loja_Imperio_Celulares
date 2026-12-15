import { Form, Head, Link } from '@inertiajs/react';
import { CheckCircle2, Plus, Search, Wrench } from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { dashboard } from '@/routes';
import {
    create as repairCreate,
    index as repairsIndex,
    show as repairShow,
} from '@/routes/repairs';

type RepairOrder = {
    id: number;
    device_brand: string;
    device_model: string;
    service_price: string;
    status: string;
    created_at: string;
    customer: { name: string; phone: string };
};

type Props = {
    repairOrders: {
        data: RepairOrder[];
        from: number | null;
        to: number | null;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    filters: { search: string; status: string };
    statuses: string[];
    metrics: { open: number; ready: number };
};

export default function RepairOrders({
    repairOrders,
    filters,
    statuses,
    metrics,
}: Props) {
    return (
        <>
            <Head title="Assistências" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <PageHeading
                        eyebrow="Assistência técnica"
                        title="Ordens de serviço"
                        description="Registre a entrada, acompanhe o conserto e controle a entrega."
                        action={
                            <Link
                                href={repairCreate()}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031]"
                            >
                                <Plus className="size-4" />
                                Nova assistência
                            </Link>
                        }
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Metric
                            icon={Wrench}
                            label="Assistências em aberto"
                            value={String(metrics.open)}
                            detail="Aguardando ou em andamento"
                        />
                        <Metric
                            icon={CheckCircle2}
                            label="Prontas para retirada"
                            value={String(metrics.ready)}
                            detail="Clientes podem ser avisados"
                        />
                    </div>

                    <Form
                        {...repairsIndex.form()}
                        className="rounded-xl border border-[#e5e8eb] bg-white p-4 shadow-sm"
                    >
                        <div className="grid gap-3 md:grid-cols-[1fr_240px_auto]">
                            <label className="relative">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#9aa5ae]" />
                                <input
                                    name="search"
                                    defaultValue={filters.search}
                                    className="h-11 w-full rounded-lg border border-[#dfe4e8] pr-3 pl-10 text-sm outline-none focus:border-[#e2613f]"
                                    placeholder="Buscar cliente, telefone, aparelho ou IMEI"
                                />
                            </label>
                            <select
                                name="status"
                                defaultValue={filters.status}
                                className="h-11 rounded-lg border border-[#dfe4e8] bg-white px-3 text-sm outline-none focus:border-[#e2613f]"
                            >
                                <option value="">Todos os status</option>
                                {statuses.map((status) => (
                                    <option key={status} value={status}>
                                        {statusLabel(status)}
                                    </option>
                                ))}
                            </select>
                            <button
                                type="submit"
                                className="h-11 rounded-lg border border-[#dfe4e8] px-4 text-sm font-semibold text-[#586675] hover:border-[#e2613f]"
                            >
                                Filtrar
                            </button>
                        </div>
                    </Form>

                    <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-190 text-left text-sm">
                                <thead className="bg-[#fafbfc] text-xs tracking-wide text-[#8995a0] uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Ordem</th>
                                        <th className="px-5 py-3">Cliente</th>
                                        <th className="px-5 py-3">Aparelho</th>
                                        <th className="px-5 py-3">Entrada</th>
                                        <th className="px-5 py-3">Status</th>
                                        <th className="px-5 py-3 text-right">
                                            Valor
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#edf0f2]">
                                    {repairOrders.data.map((repair) => (
                                        <tr
                                            key={repair.id}
                                            className="hover:bg-[#fffaf8]"
                                        >
                                            <td className="px-5 py-4 font-semibold text-[#34414d]">
                                                <Link
                                                    href={repairShow(repair.id)}
                                                    className="hover:text-[#e2613f]"
                                                >
                                                    #
                                                    {String(repair.id).padStart(
                                                        5,
                                                        '0',
                                                    )}
                                                </Link>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="font-medium text-[#34414d]">
                                                    {repair.customer.name}
                                                </p>
                                                <p className="text-xs text-[#8995a0]">
                                                    {repair.customer.phone}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4 text-[#586675]">
                                                {repair.device_brand}{' '}
                                                {repair.device_model}
                                            </td>
                                            <td className="px-5 py-4 text-xs text-[#71808e]">
                                                {formatDateTime(
                                                    repair.created_at,
                                                )}
                                            </td>
                                            <td className="px-5 py-4">
                                                <StatusBadge
                                                    status={repair.status}
                                                />
                                            </td>
                                            <td className="px-5 py-4 text-right font-semibold text-[#34414d]">
                                                {formatCurrency(
                                                    repair.service_price,
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {repairOrders.data.length === 0 && (
                            <p className="px-5 py-12 text-center text-sm text-[#8995a0]">
                                Nenhuma assistência encontrada.
                            </p>
                        )}
                        <Pagination
                            from={repairOrders.from}
                            to={repairOrders.to}
                            total={repairOrders.total}
                            previous={repairOrders.prev_page_url}
                            next={repairOrders.next_page_url}
                            noun="assistências"
                        />
                    </section>
                </div>
            </div>
        </>
    );
}

export function PageHeading({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow: string;
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p className="text-sm font-medium text-[#e2613f]">{eyebrow}</p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-[#71808e]">{description}</p>
            </div>
            {action}
        </div>
    );
}

export function Metric({
    icon: Icon,
    label,
    value,
    detail,
}: {
    icon: typeof Wrench;
    label: string;
    value: string;
    detail: string;
}) {
    return (
        <div className="flex items-center gap-4 rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm">
            <span className="flex size-11 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                <Icon className="size-5" />
            </span>
            <div>
                <p className="text-sm text-[#71808e]">{label}</p>
                <p className="text-2xl font-semibold text-[#17212b]">{value}</p>
                <p className="text-xs text-[#8995a0]">{detail}</p>
            </div>
        </div>
    );
}

export function StatusBadge({ status }: { status: string }) {
    const colors: Record<string, string> = {
        aguardando: 'bg-amber-50 text-amber-700',
        em_andamento: 'bg-blue-50 text-blue-700',
        pronto: 'bg-emerald-50 text-emerald-700',
        entregue: 'bg-slate-100 text-slate-700',
        cancelado: 'bg-red-50 text-red-700',
    };
    return (
        <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${colors[status] ?? 'bg-slate-100 text-slate-700'}`}
        >
            {statusLabel(status)}
        </span>
    );
}

export function statusLabel(status: string): string {
    return (
        {
            aguardando: 'Aguardando',
            em_andamento: 'Em andamento',
            pronto: 'Pronto',
            entregue: 'Entregue',
            cancelado: 'Cancelado',
        }[status] ?? status
    );
}

function Pagination({
    from,
    to,
    total,
    previous,
    next,
    noun,
}: {
    from: number | null;
    to: number | null;
    total: number;
    previous: string | null;
    next: string | null;
    noun: string;
}) {
    return (
        <div className="flex flex-col gap-3 border-t border-[#edf0f2] px-5 py-4 text-xs text-[#8995a0] sm:flex-row sm:items-center sm:justify-between">
            <span>
                Mostrando {from ?? 0} a {to ?? 0} de {total} {noun}
            </span>
            <div className="flex gap-2">
                {previous ? (
                    <Link
                        href={previous}
                        className="rounded border border-[#dfe4e8] px-3 py-1.5"
                    >
                        Anterior
                    </Link>
                ) : (
                    <span className="rounded border border-[#edf0f2] px-3 py-1.5 text-[#c0c7cd]">
                        Anterior
                    </span>
                )}
                {next ? (
                    <Link
                        href={next}
                        className="rounded border border-[#dfe4e8] px-3 py-1.5"
                    >
                        Próxima
                    </Link>
                ) : (
                    <span className="rounded border border-[#edf0f2] px-3 py-1.5 text-[#c0c7cd]">
                        Próxima
                    </span>
                )}
            </div>
        </div>
    );
}

RepairOrders.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Assistências', href: repairsIndex() },
    ],
};
