import { Form, Head } from '@inertiajs/react';
import {
    ArrowDownLeft,
    ArrowUpRight,
    CircleDollarSign,
    PlusCircle,
} from 'lucide-react';
import InputError from '@/components/input-error';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { dashboard } from '@/routes';
import { index, store } from '@/routes/cash';

type Transaction = {
    id: number;
    type: 'entrada' | 'saida';
    category: string;
    description: string;
    amount: string;
    payment_method: string | null;
    occurred_at: string;
    user: { name: string } | null;
};

export default function Cash({
    transactions,
    summary,
}: {
    transactions: {
        data: Transaction[];
        from: number | null;
        to: number | null;
        total: number;
    };
    summary: {
        entries: number;
        exits: number;
        balance: number;
        allTime: number;
    };
}) {
    return (
        <>
            <Head title="Fluxo de caixa" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <p className="text-sm font-medium text-[#e2613f]">
                            Financeiro
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                            Fluxo de caixa
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Entradas, saídas e saldo diário da loja.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <Summary
                            label="Entradas hoje"
                            value={formatCurrency(summary.entries)}
                            icon={ArrowDownLeft}
                            tone="green"
                        />
                        <Summary
                            label="Saídas hoje"
                            value={formatCurrency(summary.exits)}
                            icon={ArrowUpRight}
                            tone="red"
                        />
                        <Summary
                            label="Saldo de hoje"
                            value={formatCurrency(summary.balance)}
                            icon={CircleDollarSign}
                            tone="orange"
                        />
                        <Summary
                            label="Saldo acumulado"
                            value={formatCurrency(summary.allTime)}
                            icon={CircleDollarSign}
                            tone="blue"
                        />
                    </div>

                    <div className="grid gap-5 xl:grid-cols-[.7fr_1.3fr]">
                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                                <PlusCircle className="size-5" />
                            </span>
                            <h2 className="mt-4 font-semibold text-[#17212b]">
                                Novo lançamento
                            </h2>
                            <p className="mt-1 text-sm text-[#71808e]">
                                Use este formulário para despesas, ajustes ou
                                recebimentos manuais.
                            </p>
                            <Form
                                {...store.form()}
                                resetOnSuccess
                                className="mt-5 space-y-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <Field label="Tipo" error={errors.type}>
                                            <select
                                                name="type"
                                                defaultValue="saida"
                                            >
                                                <option value="entrada">
                                                    Entrada
                                                </option>
                                                <option value="saida">
                                                    Saída
                                                </option>
                                            </select>
                                        </Field>
                                        <Field
                                            label="Categoria"
                                            error={errors.category}
                                        >
                                            <select
                                                name="category"
                                                defaultValue="despesa"
                                            >
                                                <option value="despesa">
                                                    Despesa
                                                </option>
                                                <option value="fornecedor">
                                                    Fornecedor
                                                </option>
                                                <option value="devolucao">
                                                    Devolução
                                                </option>
                                                <option value="ajuste">
                                                    Ajuste
                                                </option>
                                                <option value="outro">
                                                    Outro
                                                </option>
                                            </select>
                                        </Field>
                                        <Field
                                            label="Descrição"
                                            error={errors.description}
                                        >
                                            <input
                                                name="description"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Valor (R$)"
                                            error={errors.amount}
                                        >
                                            <input
                                                name="amount"
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Forma de pagamento"
                                            error={errors.payment_method}
                                        >
                                            <select
                                                name="payment_method"
                                                defaultValue="dinheiro"
                                            >
                                                <option value="dinheiro">
                                                    Dinheiro
                                                </option>
                                                <option value="pix">PIX</option>
                                                <option value="cartao">
                                                    Cartão
                                                </option>
                                            </select>
                                        </Field>
                                        <Field
                                            label="Data e hora"
                                            error={errors.occurred_at}
                                        >
                                            <input
                                                name="occurred_at"
                                                type="datetime-local"
                                            />
                                        </Field>
                                        <button
                                            disabled={processing}
                                            className="w-full rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                        >
                                            {processing
                                                ? 'Registrando...'
                                                : 'Registrar no caixa'}
                                        </button>
                                    </>
                                )}
                            </Form>
                        </section>

                        <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                            <div className="border-b border-[#edf0f2] px-5 py-4">
                                <h2 className="font-semibold text-[#17212b]">
                                    Movimentações financeiras
                                </h2>
                                <p className="mt-1 text-sm text-[#71808e]">
                                    Vendas e assistências aparecem
                                    automaticamente.
                                </p>
                            </div>
                            <div className="divide-y divide-[#edf0f2]">
                                {transactions.data.map((transaction) => (
                                    <div
                                        key={transaction.id}
                                        className="flex items-start gap-4 px-5 py-4"
                                    >
                                        <span
                                            className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${transaction.type === 'entrada' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}
                                        >
                                            {transaction.type === 'entrada' ? (
                                                <ArrowDownLeft className="size-4" />
                                            ) : (
                                                <ArrowUpRight className="size-4" />
                                            )}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-semibold text-[#34414d]">
                                                {transaction.description}
                                            </p>
                                            <p className="mt-1 text-xs text-[#8995a0]">
                                                {transaction.category} ·{' '}
                                                {formatDateTime(
                                                    transaction.occurred_at,
                                                )}{' '}
                                                ·{' '}
                                                {transaction.user?.name ??
                                                    'Sistema'}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p
                                                className={`font-semibold ${transaction.type === 'entrada' ? 'text-emerald-600' : 'text-red-600'}`}
                                            >
                                                {transaction.type === 'entrada'
                                                    ? '+'
                                                    : '-'}{' '}
                                                {formatCurrency(
                                                    transaction.amount,
                                                )}
                                            </p>
                                            <p className="mt-1 text-xs text-[#8995a0] capitalize">
                                                {transaction.payment_method ??
                                                    'Não informado'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {transactions.data.length === 0 && (
                                <p className="px-5 py-12 text-center text-sm text-[#8995a0]">
                                    Nenhum lançamento registrado.
                                </p>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

function Summary({
    label,
    value,
    icon: Icon,
    tone,
}: {
    label: string;
    value: string;
    icon: typeof ArrowDownLeft;
    tone: 'green' | 'red' | 'orange' | 'blue';
}) {
    const colors = {
        green: 'bg-emerald-50 text-emerald-600',
        red: 'bg-red-50 text-red-600',
        orange: 'bg-[#fff1ec] text-[#e2613f]',
        blue: 'bg-blue-50 text-blue-600',
    };
    return (
        <div className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-[#71808e]">{label}</p>
                <span
                    className={`flex size-9 items-center justify-center rounded-lg ${colors[tone]}`}
                >
                    <Icon className="size-4" />
                </span>
            </div>
            <p className="mt-4 text-2xl font-semibold text-[#17212b]">
                {value}
            </p>
        </div>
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
        <label className="grid gap-2 text-sm font-medium text-[#34414d]">
            {label}
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>select]:h-11 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[#dfe4e8] [&>select]:bg-white [&>select]:px-3 [&>select]:outline-none [&>select]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}

Cash.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Fluxo de caixa', href: index() },
    ],
};
