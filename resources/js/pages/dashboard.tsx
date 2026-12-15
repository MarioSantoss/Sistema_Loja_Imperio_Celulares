import { Head, Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Boxes,
    ChevronRight,
    CircleAlert,
    ClipboardCheck,
    Headphones,
    PackagePlus,
    Plus,
    ReceiptText,
    Search,
    Wrench,
} from 'lucide-react';
import { dashboard } from '@/routes';
import { index as cashIndex } from '@/routes/cash';
import { index as movementsIndex } from '@/routes/movements';
import {
    index as productsIndex,
    create as productsCreate,
} from '@/routes/products';
import {
    create as repairCreate,
    index as repairsIndex,
    show as repairShow,
} from '@/routes/repairs';
import { index as salesIndex } from '@/routes/sales';
import { formatCurrency, formatDateTime } from '@/lib/format';
import type { RouteDefinition } from '@/wayfinder';

type Metrics = {
    totalProducts: number;
    totalStock: number;
    lowStock: number;
    repairsToday: number;
    openRepairs: number;
    receivedToday: number;
    newRequests: number;
};
type RecentMovement = {
    id: number;
    type: 'Entrada' | 'Saída';
    quantity: number;
    reason: string;
    created_at: string;
    product: { name: string };
};
type WeeklyMovement = { label: string; entries: number; exits: number };
type DailyRepair = {
    id: number;
    device_model: string;
    part_model: string | null;
    service_price: string;
    status: string;
    created_at: string;
    customer: { name: string; phone: string };
};

export default function Dashboard({
    metrics,
    recentMovements,
    weeklyMovement,
    dailyRepairs,
}: {
    metrics: Metrics;
    recentMovements: RecentMovement[];
    weeklyMovement: WeeklyMovement[];
    dailyRepairs: DailyRepair[];
}) {
    const activity = recentMovements.map((movement) => ({
        icon: movement.type === 'Entrada' ? PackagePlus : ArrowUpRight,
        title: `${movement.type} registrada`,
        description: `${movement.quantity} unidade(s) de ${movement.product.name}: ${movement.reason}.`,
        time: formatDateTime(movement.created_at),
        tone:
            movement.type === 'Entrada'
                ? 'bg-emerald-50 text-emerald-600'
                : 'bg-blue-50 text-blue-600',
    }));

    return (
        <>
            <Head title="Visão geral" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-7">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-sm font-medium text-[#e2613f] capitalize">
                                {new Date().toLocaleDateString('pt-BR', {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                })}
                            </p>
                            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                                Visão geral
                            </h1>
                            <p className="mt-1 text-sm text-[#71808e]">
                                Estoque, assistências e resultado financeiro do
                                dia.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={productsIndex()}
                                className="inline-flex items-center gap-2 rounded-lg border border-[#dfe4e8] bg-white px-4 py-2.5 text-sm font-semibold text-[#34414d] hover:border-[#e2613f] hover:text-[#e2613f]"
                            >
                                <Search className="size-4" />
                                Consultar estoque
                            </Link>
                            <Link
                                href={repairCreate()}
                                className="inline-flex items-center gap-2 rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031]"
                            >
                                <Plus className="size-4" />
                                Nova assistência
                            </Link>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <MetricCard
                            label="Recebido hoje"
                            value={formatCurrency(metrics.receivedToday)}
                            detail={`${metrics.repairsToday} assistência(s) registradas`}
                            icon={ReceiptText}
                            tone="orange"
                        />
                        <MetricCard
                            label="Assistências abertas"
                            value={String(metrics.openRepairs)}
                            detail="Aguardando, em serviço ou prontas"
                            icon={Wrench}
                            tone="blue"
                        />
                        <MetricCard
                            label="Unidades em estoque"
                            value={String(metrics.totalStock)}
                            detail={`${metrics.totalProducts} produtos cadastrados`}
                            icon={Boxes}
                            tone="green"
                        />
                        <MetricCard
                            label="Estoque baixo"
                            value={String(metrics.lowStock)}
                            detail="Itens que precisam de reposição"
                            icon={CircleAlert}
                            tone="amber"
                        />
                    </div>

                    <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
                        <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 className="font-semibold text-[#17212b]">
                                        Movimentação semanal
                                    </h2>
                                    <p className="mt-1 text-sm text-[#71808e]">
                                        Entradas e saídas nos últimos 7 dias
                                    </p>
                                </div>
                                <Link
                                    href={movementsIndex()}
                                    className="text-xs font-semibold text-[#e2613f]"
                                >
                                    Ver movimentações
                                </Link>
                            </div>
                            <div className="mt-7 flex h-52 items-end gap-2 border-b border-l border-[#e9edf0] px-2 sm:gap-4 sm:px-3">
                                {weeklyMovement.map((movement) => {
                                    const max = Math.max(
                                        ...weeklyMovement.flatMap((item) => [
                                            item.entries,
                                            item.exits,
                                        ]),
                                        1,
                                    );
                                    return (
                                        <div
                                            key={movement.label}
                                            className="flex h-full flex-1 items-end gap-1"
                                        >
                                            <div
                                                className="w-full rounded-t-sm bg-[#f6b59f]"
                                                style={{
                                                    height: `${(movement.entries / max) * 100}%`,
                                                }}
                                            />
                                            <div
                                                className="w-full rounded-t-sm bg-[#e2613f]"
                                                style={{
                                                    height: `${(movement.exits / max) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="mt-3 flex justify-between pl-2 text-xs text-[#8995a0] capitalize sm:pl-3">
                                {weeklyMovement.map((movement) => (
                                    <span key={movement.label}>
                                        {movement.label}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-5 flex gap-5 text-xs text-[#71808e]">
                                <span className="flex items-center gap-2">
                                    <i className="size-2 rounded-full bg-[#e2613f]" />
                                    Saídas
                                </span>
                                <span className="flex items-center gap-2">
                                    <i className="size-2 rounded-full bg-[#f6b59f]" />
                                    Entradas
                                </span>
                            </div>
                        </section>

                        <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="font-semibold text-[#17212b]">
                                        Atividades recentes
                                    </h2>
                                    <p className="mt-1 text-sm text-[#71808e]">
                                        Últimas atualizações do estoque
                                    </p>
                                </div>
                                <Headphones className="size-5 text-[#e2613f]" />
                            </div>
                            <div className="mt-5 divide-y divide-[#edf0f2]">
                                {activity.map((item, index) => (
                                    <div
                                        key={`${item.title}-${index}`}
                                        className="flex gap-3 py-4 first:pt-0 last:pb-0"
                                    >
                                        <div
                                            className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                                        >
                                            <item.icon className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-[#34414d]">
                                                {item.title}
                                            </p>
                                            <p className="mt-0.5 text-xs leading-5 text-[#71808e]">
                                                {item.description}
                                            </p>
                                            <p className="mt-1 text-[11px] text-[#a1aab2]">
                                                {item.time}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {activity.length === 0 && (
                                <p className="py-8 text-center text-sm text-[#8995a0]">
                                    Nenhuma movimentação registrada.
                                </p>
                            )}
                        </section>
                    </div>

                    <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-[#edf0f2] px-5 py-4">
                            <div>
                                <h2 className="font-semibold text-[#17212b]">
                                    Assistências registradas hoje
                                </h2>
                                <p className="mt-1 text-sm text-[#71808e]">
                                    Cliente, contato, valor e peça utilizada
                                </p>
                            </div>
                            <Link
                                href={repairsIndex()}
                                className="text-xs font-semibold text-[#e2613f]"
                            >
                                Ver todas
                            </Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-180 text-left text-sm">
                                <thead className="bg-[#fafbfc] text-xs tracking-wide text-[#8995a0] uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Cliente</th>
                                        <th className="px-5 py-3">
                                            Aparelho / peça
                                        </th>
                                        <th className="px-5 py-3">Status</th>
                                        <th className="px-5 py-3 text-right">
                                            Valor
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#edf0f2]">
                                    {dailyRepairs.map((repair) => (
                                        <tr
                                            key={repair.id}
                                            className="hover:bg-[#fffaf8]"
                                        >
                                            <td className="px-5 py-4">
                                                <Link
                                                    href={repairShow(repair.id)}
                                                    className="font-semibold text-[#34414d] hover:text-[#e2613f]"
                                                >
                                                    {repair.customer.name}
                                                </Link>
                                                <p className="text-xs text-[#8995a0]">
                                                    {repair.customer.phone}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4 text-[#586675]">
                                                {repair.device_model}
                                                <p className="text-xs text-[#8995a0]">
                                                    {repair.part_model ??
                                                        'Peça não informada'}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 capitalize">
                                                    {repair.status.replace(
                                                        '_',
                                                        ' ',
                                                    )}
                                                </span>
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
                        {dailyRepairs.length === 0 && (
                            <p className="px-5 py-10 text-center text-sm text-[#8995a0]">
                                Nenhuma assistência registrada hoje.
                            </p>
                        )}
                    </section>

                    <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-[#17212b]">
                                    Acesso rápido
                                </h2>
                                <p className="mt-1 text-sm text-[#71808e]">
                                    Atalhos para as tarefas mais usadas
                                </p>
                            </div>
                            <ChevronRight className="size-5 text-[#a1aab2]" />
                        </div>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <QuickLink
                                href={salesIndex()}
                                icon={ClipboardCheck}
                                label="Registrar venda"
                                detail="Baixa estoque automaticamente"
                            />
                            <QuickLink
                                href={repairsIndex()}
                                icon={Wrench}
                                label="Assistências"
                                detail={`${metrics.openRepairs} em andamento`}
                            />
                            <QuickLink
                                href={cashIndex()}
                                icon={ReceiptText}
                                label="Fluxo de caixa"
                                detail={
                                    formatCurrency(metrics.receivedToday) +
                                    ' hoje'
                                }
                            />
                            <QuickLink
                                href={productsCreate()}
                                icon={PackagePlus}
                                label="Cadastrar produto"
                                detail="Adicione ao estoque"
                            />
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

function MetricCard({
    label,
    value,
    detail,
    icon: Icon,
    tone,
}: {
    label: string;
    value: string;
    detail: string;
    icon: typeof Boxes;
    tone: 'orange' | 'amber' | 'green' | 'blue';
}) {
    const tones = {
        orange: 'bg-[#fff1ec] text-[#e2613f]',
        amber: 'bg-[#fff7e7] text-[#d28a16]',
        green: 'bg-[#ebf8f0] text-[#2e9b5e]',
        blue: 'bg-[#edf5ff] text-[#4386d9]',
    };
    return (
        <div className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <p className="text-sm text-[#71808e]">{label}</p>
                <span
                    className={`flex size-9 items-center justify-center rounded-lg ${tones[tone]}`}
                >
                    <Icon className="size-4" />
                </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-[#17212b]">
                {value}
            </p>
            <p className="mt-1 text-xs text-[#71808e]">{detail}</p>
        </div>
    );
}

function QuickLink({
    href,
    icon: Icon,
    label,
    detail,
}: {
    href: RouteDefinition<'get'>;
    icon: typeof Boxes;
    label: string;
    detail: string;
}) {
    return (
        <Link
            href={href}
            className="group flex items-center gap-3 rounded-lg border border-[#edf0f2] p-3 transition hover:border-[#f3c2b3] hover:bg-[#fffaf8]"
        >
            <span className="flex size-9 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                <Icon className="size-4" />
            </span>
            <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#34414d]">
                    {label}
                </span>
                <span className="block text-xs text-[#8995a0]">{detail}</span>
            </span>
            <ChevronRight className="ml-auto size-4 text-[#b8c0c7] transition group-hover:translate-x-0.5 group-hover:text-[#e2613f]" />
        </Link>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
};
