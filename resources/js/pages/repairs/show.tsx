import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarClock,
    Check,
    MessageCircle,
    Printer,
    Save,
    ShieldCheck,
    Smartphone,
    UserRound,
} from 'lucide-react';
import InputError from '@/components/input-error';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/format';
import { index as repairsIndex, update } from '@/routes/repairs';
import { StatusBadge, statusLabel } from './index';

type RepairOrder = {
    id: number;
    device_brand: string;
    device_model: string;
    imei: string | null;
    reported_issue: string;
    service_performed: string | null;
    part_model: string | null;
    service_price: string;
    status: string;
    estimated_completion_at: string | null;
    ready_at: string | null;
    warranty_ends_at: string | null;
    notified_at: string | null;
    delivered_at: string | null;
    paid_at: string | null;
    payment_method: string | null;
    notes: string | null;
    created_at: string;
    customer: { id: number; name: string; phone: string; email: string | null };
    user: { id: number; name: string } | null;
};

export default function ShowRepair({
    repairOrder,
    statuses,
}: {
    repairOrder: RepairOrder;
    statuses: string[];
}) {
    return (
        <>
            <Head title={`Assistência #${repairOrder.id}`} />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-6xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                        <Link
                            href={repairsIndex()}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580] hover:text-[#e2613f]"
                        >
                            <ArrowLeft className="size-4" />
                            Voltar para assistências
                        </Link>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#dfe4e8] bg-white px-4 py-2 text-sm font-semibold text-[#586675]"
                        >
                            <Printer className="size-4" />
                            Imprimir recibo
                        </button>
                    </div>

                    <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
                        <section className="rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm sm:p-8">
                            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#edf0f2] pb-5">
                                <div>
                                    <p className="text-sm font-medium text-[#e2613f]">
                                        Ordem #
                                        {String(repairOrder.id).padStart(
                                            5,
                                            '0',
                                        )}
                                    </p>
                                    <h1 className="mt-1 text-2xl font-semibold text-[#17212b]">
                                        {repairOrder.device_brand}{' '}
                                        {repairOrder.device_model}
                                    </h1>
                                    <p className="mt-1 text-sm text-[#71808e]">
                                        Entrada em{' '}
                                        {formatDateTime(repairOrder.created_at)}
                                    </p>
                                </div>
                                <StatusBadge status={repairOrder.status} />
                            </div>
                            <div className="mt-6 grid gap-6 sm:grid-cols-2">
                                <Info
                                    icon={UserRound}
                                    label="Cliente"
                                    value={repairOrder.customer.name}
                                    detail={`${repairOrder.customer.phone}${repairOrder.customer.email ? ` • ${repairOrder.customer.email}` : ''}`}
                                />
                                <Info
                                    icon={Smartphone}
                                    label="Aparelho"
                                    value={`${repairOrder.device_brand} ${repairOrder.device_model}`}
                                    detail={
                                        repairOrder.imei
                                            ? `IMEI: ${repairOrder.imei}`
                                            : 'IMEI não informado'
                                    }
                                />
                                <Info
                                    icon={CalendarClock}
                                    label="Previsão"
                                    value={formatDateTime(
                                        repairOrder.estimated_completion_at,
                                    )}
                                    detail={
                                        repairOrder.ready_at
                                            ? `Pronto em ${formatDateTime(repairOrder.ready_at)}`
                                            : 'Ainda em atendimento'
                                    }
                                />
                                <Info
                                    icon={ShieldCheck}
                                    label="Garantia"
                                    value={formatDate(
                                        repairOrder.warranty_ends_at,
                                    )}
                                    detail={
                                        repairOrder.warranty_ends_at
                                            ? 'Garantia calculada por 2 meses'
                                            : 'Será definida na conclusão'
                                    }
                                />
                            </div>
                            <div className="mt-6 space-y-5 border-t border-[#edf0f2] pt-6">
                                <TextBlock
                                    label="Defeito relatado"
                                    value={repairOrder.reported_issue}
                                />
                                <TextBlock
                                    label="Serviço realizado"
                                    value={repairOrder.service_performed}
                                />
                                <TextBlock
                                    label="Modelo da peça"
                                    value={repairOrder.part_model}
                                />
                                <TextBlock
                                    label="Observações"
                                    value={repairOrder.notes}
                                />
                            </div>
                            <div className="mt-7 flex items-center justify-between rounded-xl bg-[#fff8f5] p-5">
                                <div>
                                    <p className="text-sm text-[#8a6a60]">
                                        Valor do serviço
                                    </p>
                                    <p className="text-2xl font-semibold text-[#17212b]">
                                        {formatCurrency(
                                            repairOrder.service_price,
                                        )}
                                    </p>
                                </div>
                                {repairOrder.paid_at && (
                                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                        <Check className="size-3.5" />
                                        Recebido em {repairOrder.payment_method}
                                    </span>
                                )}
                            </div>
                        </section>

                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm print:hidden">
                            <h2 className="font-semibold text-[#17212b]">
                                Atualizar atendimento
                            </h2>
                            <p className="mt-1 text-sm text-[#71808e]">
                                A conclusão preenche a garantia. A entrega lança
                                o pagamento no caixa.
                            </p>
                            <Form
                                {...update.form.patch(repairOrder.id)}
                                className="mt-5 space-y-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <Field
                                            label="Status"
                                            error={errors.status}
                                        >
                                            <select
                                                name="status"
                                                defaultValue={
                                                    repairOrder.status
                                                }
                                            >
                                                {statuses.map((status) => (
                                                    <option
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {statusLabel(status)}
                                                    </option>
                                                ))}
                                            </select>
                                        </Field>
                                        <Field
                                            label="Serviço realizado"
                                            error={errors.service_performed}
                                        >
                                            <textarea
                                                name="service_performed"
                                                defaultValue={
                                                    repairOrder.service_performed ??
                                                    ''
                                                }
                                                rows={4}
                                                placeholder="Obrigatório para pronto ou entregue"
                                            />
                                        </Field>
                                        <Field
                                            label="Modelo da peça utilizada"
                                            error={errors.part_model}
                                        >
                                            <input
                                                name="part_model"
                                                defaultValue={
                                                    repairOrder.part_model ?? ''
                                                }
                                            />
                                        </Field>
                                        <Field
                                            label="Forma de pagamento (ao entregar)"
                                            error={errors.payment_method}
                                        >
                                            <select
                                                name="payment_method"
                                                defaultValue={
                                                    repairOrder.payment_method ??
                                                    ''
                                                }
                                            >
                                                <option value="">
                                                    Selecione
                                                </option>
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
                                            label="Observações"
                                            error={errors.notes}
                                        >
                                            <textarea
                                                name="notes"
                                                defaultValue={
                                                    repairOrder.notes ?? ''
                                                }
                                                rows={3}
                                            />
                                        </Field>
                                        <label className="flex items-center gap-3 rounded-lg border border-[#e5e8eb] p-3 text-sm text-[#586675]">
                                            <input
                                                name="mark_notified"
                                                type="checkbox"
                                                value="1"
                                                className="size-4 accent-[#e2613f]"
                                            />
                                            <MessageCircle className="size-4 text-[#e2613f]" />
                                            Registrar que o cliente foi avisado
                                        </label>
                                        {repairOrder.notified_at && (
                                            <p className="text-xs text-emerald-700">
                                                Cliente avisado em{' '}
                                                {formatDateTime(
                                                    repairOrder.notified_at,
                                                )}
                                                .
                                            </p>
                                        )}
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e2613f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                        >
                                            <Save className="size-4" />
                                            {processing
                                                ? 'Salvando...'
                                                : 'Salvar atualização'}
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

function Info({
    icon: Icon,
    label,
    value,
    detail,
}: {
    icon: typeof UserRound;
    label: string;
    value: string;
    detail: string;
}) {
    return (
        <div className="flex gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                <Icon className="size-4" />
            </span>
            <div>
                <p className="text-xs text-[#8995a0]">{label}</p>
                <p className="text-sm font-semibold text-[#34414d]">{value}</p>
                <p className="mt-0.5 text-xs text-[#8995a0]">{detail}</p>
            </div>
        </div>
    );
}

function TextBlock({ label, value }: { label: string; value: string | null }) {
    return (
        <div>
            <p className="text-xs font-semibold tracking-wide text-[#8995a0] uppercase">
                {label}
            </p>
            <p className="mt-1 text-sm leading-6 whitespace-pre-wrap text-[#586675]">
                {value || 'Não informado'}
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
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>select]:h-11 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[#dfe4e8] [&>select]:bg-white [&>select]:px-3 [&>select]:outline-none [&>select]:focus:border-[#e2613f] [&>textarea]:w-full [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[#dfe4e8] [&>textarea]:p-3 [&>textarea]:outline-none [&>textarea]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}

ShowRepair.layout = {
    breadcrumbs: [
        { title: 'Assistências', href: repairsIndex() },
        { title: 'Detalhes' },
    ],
};
