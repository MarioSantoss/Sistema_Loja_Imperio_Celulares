import { Form, Head, Link } from '@inertiajs/react';
import {
    CircleDollarSign,
    Download,
    Printer,
    ShoppingBag,
    Warehouse,
    Wrench,
} from 'lucide-react';
import { formatCurrency } from '@/lib/format';
import { dashboard } from '@/routes';
import {
    csv as reportCsv,
    index as reportsIndex,
    print as reportPrint,
} from '@/routes/reports';

type Props = {
    period: { from: string; to: string };
    summary: {
        salesCount: number;
        salesTotal: number;
        repairsCount: number;
        cashEntries: number;
        cashExits: number;
        cashBalance: number;
        lowStockCount: number;
    };
};

export default function Reports({ period, summary }: Props) {
    const reports = [
        {
            key: 'sales',
            title: 'Vendas',
            detail: `${summary.salesCount} venda(s) no período`,
            icon: ShoppingBag,
            tone: 'bg-[#fff1ec] text-[#e2613f]',
        },
        {
            key: 'repairs',
            title: 'Assistências',
            detail: `${summary.repairsCount} ordem(s) no período`,
            icon: Wrench,
            tone: 'bg-blue-50 text-blue-600',
        },
        {
            key: 'cash',
            title: 'Fluxo de caixa',
            detail: 'Entradas, saídas e saldo',
            icon: CircleDollarSign,
            tone: 'bg-emerald-50 text-emerald-600',
        },
        {
            key: 'stock',
            title: 'Estoque baixo',
            detail: `${summary.lowStockCount} produto(s) requerem atenção`,
            icon: Warehouse,
            tone: 'bg-amber-50 text-amber-600',
        },
    ];

    return (
        <>
            <Head title="Relatórios" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <p className="text-sm font-medium text-[#e2613f]">
                            Administração
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                            Relatórios
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Consulte o período e exporte os dados da loja.
                        </p>
                    </div>

                    <Form
                        {...reportsIndex.form()}
                        className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm"
                    >
                        <div className="grid gap-4 sm:grid-cols-[180px_180px_auto] sm:items-end">
                            <label className="grid gap-2 text-sm font-medium text-[#34414d]">
                                Data inicial
                                <input
                                    name="from"
                                    type="date"
                                    defaultValue={period.from}
                                    className="h-11 rounded-lg border border-[#dfe4e8] px-3 outline-none focus:border-[#e2613f]"
                                />
                            </label>
                            <label className="grid gap-2 text-sm font-medium text-[#34414d]">
                                Data final
                                <input
                                    name="to"
                                    type="date"
                                    defaultValue={period.to}
                                    className="h-11 rounded-lg border border-[#dfe4e8] px-3 outline-none focus:border-[#e2613f]"
                                />
                            </label>
                            <button
                                type="submit"
                                className="h-11 rounded-lg border border-[#dfe4e8] px-5 text-sm font-semibold text-[#586675] hover:border-[#e2613f] hover:text-[#e2613f]"
                            >
                                Aplicar período
                            </button>
                        </div>
                    </Form>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <Metric
                            label="Total de vendas"
                            value={formatCurrency(summary.salesTotal)}
                            detail={`${summary.salesCount} venda(s)`}
                        />
                        <Metric
                            label="Assistências"
                            value={String(summary.repairsCount)}
                            detail="Ordens no período"
                        />
                        <Metric
                            label="Entradas no caixa"
                            value={formatCurrency(summary.cashEntries)}
                            detail={`${formatCurrency(summary.cashExits)} em saídas`}
                        />
                        <Metric
                            label="Saldo do período"
                            value={formatCurrency(summary.cashBalance)}
                            detail={`${summary.lowStockCount} com estoque baixo`}
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {reports.map((report) => (
                            <section
                                key={report.key}
                                className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start gap-4">
                                    <span
                                        className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${report.tone}`}
                                    >
                                        <report.icon className="size-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <h2 className="font-semibold text-[#17212b]">
                                            {report.title}
                                        </h2>
                                        <p className="mt-1 text-sm text-[#71808e]">
                                            {report.detail}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    <a
                                        href={
                                            reportCsv(report.key, {
                                                query: period,
                                            }).url
                                        }
                                        className="inline-flex items-center gap-2 rounded-lg border border-[#dfe4e8] px-3 py-2 text-sm font-semibold text-[#586675] hover:border-[#e2613f] hover:text-[#e2613f]"
                                    >
                                        <Download className="size-4" />
                                        Baixar CSV
                                    </a>
                                    <Link
                                        href={
                                            reportPrint(report.key, {
                                                query: period,
                                            }).url
                                        }
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#17212b] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2b3944]"
                                    >
                                        <Printer className="size-4" />
                                        Imprimir / PDF
                                    </Link>
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

function Metric({
    label,
    value,
    detail,
}: {
    label: string;
    value: string;
    detail: string;
}) {
    return (
        <div className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#71808e]">{label}</p>
            <p className="mt-3 text-2xl font-semibold text-[#17212b]">
                {value}
            </p>
            <p className="mt-1 text-xs text-[#8995a0]">{detail}</p>
        </div>
    );
}

Reports.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Relatórios', href: reportsIndex() },
    ],
};
