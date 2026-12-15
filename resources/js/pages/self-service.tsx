import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, Smartphone, Wrench } from 'lucide-react';
import InputError from '@/components/input-error';
import { home } from '@/routes';
import { store } from '@/routes/self-service';

export default function SelfService() {
    return (
        <>
            <Head title="Autoatendimento" />
            <main className="min-h-screen bg-[#f4f6f7] p-4 text-[#182129] sm:p-8">
                <div className="mx-auto max-w-5xl">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580] hover:text-[#e2613f]"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar para a loja
                    </Link>
                    <div className="mt-6 grid overflow-hidden rounded-2xl border border-[#dfe4e8] bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[.8fr_1.2fr]">
                        <section className="bg-[#14202a] p-8 text-white sm:p-10">
                            <span className="flex size-12 items-center justify-center rounded-xl bg-[#e2613f]">
                                <Smartphone className="size-6" />
                            </span>
                            <h1 className="mt-7 text-3xl font-semibold tracking-tight">
                                Solicite seu atendimento
                            </h1>
                            <p className="mt-4 text-sm leading-6 text-slate-300">
                                Envie sua necessidade e a equipe entrará em
                                contato pelo telefone ou WhatsApp informado.
                            </p>
                            <div className="mt-8 space-y-5 text-sm text-slate-300">
                                <p className="flex gap-3">
                                    <Wrench className="mt-0.5 size-4 shrink-0 text-[#ff9d81]" />
                                    Assistência técnica e troca de peças
                                </p>
                                <p className="flex gap-3">
                                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ff9d81]" />
                                    Dúvidas sobre produtos e acessórios
                                </p>
                                <p className="flex gap-3">
                                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#ff9d81]" />
                                    Sem necessidade de criar conta
                                </p>
                            </div>
                        </section>

                        <Form
                            {...store.form()}
                            resetOnSuccess
                            className="p-7 sm:p-10"
                        >
                            {({ errors, processing }) => (
                                <div className="space-y-5">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field
                                            label="Nome completo"
                                            error={errors.name}
                                        >
                                            <input
                                                name="name"
                                                autoComplete="name"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Telefone / WhatsApp"
                                            error={errors.phone}
                                        >
                                            <input
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                required
                                            />
                                        </Field>
                                    </div>
                                    <Field
                                        label="E-mail (opcional)"
                                        error={errors.email}
                                    >
                                        <input
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                        />
                                    </Field>
                                    <Field
                                        label="Tipo de atendimento"
                                        error={errors.type}
                                    >
                                        <select
                                            name="type"
                                            defaultValue="assistencia"
                                        >
                                            <option value="assistencia">
                                                Assistência técnica
                                            </option>
                                            <option value="produto">
                                                Produto ou acessório
                                            </option>
                                            <option value="outro">
                                                Outro assunto
                                            </option>
                                        </select>
                                    </Field>
                                    <Field
                                        label="Como podemos ajudar?"
                                        error={errors.message}
                                    >
                                        <textarea
                                            name="message"
                                            rows={6}
                                            minLength={10}
                                            placeholder="Descreva o aparelho, defeito, peça ou produto que você procura."
                                            required
                                        />
                                    </Field>
                                    <p className="text-xs leading-5 text-[#7a8791]">
                                        Ao enviar, você autoriza o contato da
                                        loja exclusivamente para tratar desta
                                        solicitação.
                                    </p>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full rounded-lg bg-[#e2613f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c95031] disabled:opacity-60"
                                    >
                                        {processing
                                            ? 'Enviando...'
                                            : 'Enviar solicitação'}
                                    </button>
                                </div>
                            )}
                        </Form>
                    </div>
                </div>
            </main>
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
        <label className="grid gap-2 text-sm font-medium text-[#34414d]">
            {label}
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>select]:h-11 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[#dfe4e8] [&>select]:bg-white [&>select]:px-3 [&>select]:outline-none [&>select]:focus:border-[#e2613f] [&>textarea]:w-full [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[#dfe4e8] [&>textarea]:p-3 [&>textarea]:outline-none [&>textarea]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}
