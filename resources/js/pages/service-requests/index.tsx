import { Form, Head } from '@inertiajs/react';
import { CheckCircle2, Clock3, Headphones, Mail, Phone } from 'lucide-react';
import { formatDateTime } from '@/lib/format';
import { dashboard } from '@/routes';
import { index, update } from '@/routes/service-requests';

type ServiceRequest = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    type: string;
    message: string;
    status: string;
    notes: string | null;
    contacted_at: string | null;
    completed_at: string | null;
    created_at: string;
};

export default function ServiceRequests({
    requests,
    newCount,
}: {
    requests: { data: ServiceRequest[] };
    newCount: number;
}) {
    return (
        <>
            <Head title="Solicitações" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-6xl space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-[#e2613f]">
                                Autoatendimento
                            </p>
                            <h1 className="mt-1 text-3xl font-semibold text-[#17212b]">
                                Solicitações de clientes
                            </h1>
                            <p className="mt-1 text-sm text-[#71808e]">
                                Pedidos enviados pela página pública da loja.
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                            {newCount} nova(s)
                        </span>
                    </div>
                    <div className="space-y-4">
                        {requests.data.map((request) => (
                            <article
                                key={request.id}
                                className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6"
                            >
                                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h2 className="text-lg font-semibold text-[#34414d]">
                                                {request.name}
                                            </h2>
                                            <span className="rounded-full bg-[#fff1ec] px-2.5 py-1 text-xs font-semibold text-[#e2613f]">
                                                {typeLabel(request.type)}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-[#8995a0]">
                                            Recebida em{' '}
                                            {formatDateTime(request.created_at)}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-3 text-sm text-[#586675]">
                                        <a
                                            href={`tel:${request.phone}`}
                                            className="inline-flex items-center gap-1.5 font-semibold"
                                        >
                                            <Phone className="size-4" />
                                            {request.phone}
                                        </a>
                                        {request.email && (
                                            <a
                                                href={`mailto:${request.email}`}
                                                className="inline-flex items-center gap-1.5"
                                            >
                                                <Mail className="size-4" />
                                                {request.email}
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p className="mt-5 rounded-lg bg-[#f7f8fa] p-4 text-sm leading-6 whitespace-pre-wrap text-[#586675]">
                                    {request.message}
                                </p>
                                <div className="mt-5 grid gap-4 border-t border-[#edf0f2] pt-5 md:grid-cols-[220px_1fr_auto]">
                                    <Form
                                        {...update.form.patch(request.id)}
                                        className="contents"
                                    >
                                        {({ processing }) => (
                                            <>
                                                <label className="grid gap-2 text-sm font-medium text-[#34414d]">
                                                    Status
                                                    <select
                                                        name="status"
                                                        defaultValue={
                                                            request.status
                                                        }
                                                        className="h-10 rounded-lg border border-[#dfe4e8] bg-white px-3 text-sm outline-none"
                                                    >
                                                        <option value="novo">
                                                            Novo
                                                        </option>
                                                        <option value="em_contato">
                                                            Em contato
                                                        </option>
                                                        <option value="concluido">
                                                            Concluído
                                                        </option>
                                                    </select>
                                                </label>
                                                <label className="grid gap-2 text-sm font-medium text-[#34414d]">
                                                    Observações internas
                                                    <input
                                                        name="notes"
                                                        defaultValue={
                                                            request.notes ?? ''
                                                        }
                                                        className="h-10 rounded-lg border border-[#dfe4e8] px-3 text-sm outline-none"
                                                    />
                                                </label>
                                                <button
                                                    disabled={processing}
                                                    className="self-end rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                                                >
                                                    Atualizar
                                                </button>
                                            </>
                                        )}
                                    </Form>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#8995a0]">
                                    {request.contacted_at && (
                                        <span className="flex items-center gap-1.5">
                                            <Headphones className="size-3.5" />
                                            Contato em{' '}
                                            {formatDateTime(
                                                request.contacted_at,
                                            )}
                                        </span>
                                    )}
                                    {request.completed_at && (
                                        <span className="flex items-center gap-1.5 text-emerald-700">
                                            <CheckCircle2 className="size-3.5" />
                                            Concluída em{' '}
                                            {formatDateTime(
                                                request.completed_at,
                                            )}
                                        </span>
                                    )}
                                    {request.status === 'novo' && (
                                        <span className="flex items-center gap-1.5 text-amber-700">
                                            <Clock3 className="size-3.5" />
                                            Aguardando primeiro contato
                                        </span>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                    {requests.data.length === 0 && (
                        <div className="rounded-xl border border-dashed border-[#dfe4e8] bg-white p-12 text-center">
                            <Headphones className="mx-auto size-8 text-[#b7c0c6]" />
                            <p className="mt-3 font-semibold text-[#586675]">
                                Nenhuma solicitação recebida.
                            </p>
                            <p className="mt-1 text-sm text-[#8995a0]">
                                Os formulários enviados pelo autoatendimento
                                aparecerão aqui.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

function typeLabel(type: string): string {
    return (
        {
            assistencia: 'Assistência técnica',
            produto: 'Produto / acessório',
            outro: 'Outro assunto',
        }[type] ?? type
    );
}

ServiceRequests.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Solicitações', href: index() },
    ],
};
