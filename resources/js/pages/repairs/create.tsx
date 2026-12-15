import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, Save, UserPlus, Users } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { index as repairsIndex, store } from '@/routes/repairs';

export default function CreateRepair({
    customers,
}: {
    customers: { id: number; name: string; phone: string }[];
}) {
    const [existingCustomer, setExistingCustomer] = useState(true);

    return (
        <>
            <Head title="Nova assistência" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-4xl">
                    <Link
                        href={repairsIndex()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580] hover:text-[#e2613f]"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar para assistências
                    </Link>
                    <div className="mt-5 rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm sm:p-8">
                        <p className="text-sm font-medium text-[#e2613f]">
                            Assistência técnica
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-[#17212b]">
                            Registrar entrada do aparelho
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Preencha os dados que serão usados no acompanhamento
                            e no recibo.
                        </p>

                        <Form {...store.form()} className="mt-7 space-y-7">
                            {({ errors, processing }) => (
                                <>
                                    <section>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExistingCustomer(true)
                                                }
                                                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold ${existingCustomer ? 'border-[#e2613f] bg-[#fff1ec] text-[#e2613f]' : 'border-[#dfe4e8] text-[#71808e]'}`}
                                            >
                                                <Users className="size-4" />
                                                Cliente cadastrado
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExistingCustomer(false)
                                                }
                                                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold ${!existingCustomer ? 'border-[#e2613f] bg-[#fff1ec] text-[#e2613f]' : 'border-[#dfe4e8] text-[#71808e]'}`}
                                            >
                                                <UserPlus className="size-4" />
                                                Novo cliente
                                            </button>
                                        </div>
                                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                            {existingCustomer ? (
                                                <Field
                                                    label="Cliente"
                                                    error={errors.customer_id}
                                                    full
                                                >
                                                    <select
                                                        name="customer_id"
                                                        defaultValue=""
                                                        required
                                                    >
                                                        <option value="">
                                                            Selecione o cliente
                                                        </option>
                                                        {customers.map(
                                                            (customer) => (
                                                                <option
                                                                    key={
                                                                        customer.id
                                                                    }
                                                                    value={
                                                                        customer.id
                                                                    }
                                                                >
                                                                    {
                                                                        customer.name
                                                                    }{' '}
                                                                    -{' '}
                                                                    {
                                                                        customer.phone
                                                                    }
                                                                </option>
                                                            ),
                                                        )}
                                                    </select>
                                                </Field>
                                            ) : (
                                                <>
                                                    <Field
                                                        label="Nome"
                                                        error={
                                                            errors.customer_name
                                                        }
                                                    >
                                                        <input
                                                            name="customer_name"
                                                            required
                                                        />
                                                    </Field>
                                                    <Field
                                                        label="Telefone / WhatsApp"
                                                        error={
                                                            errors.customer_phone
                                                        }
                                                    >
                                                        <input
                                                            name="customer_phone"
                                                            type="tel"
                                                            required
                                                        />
                                                    </Field>
                                                    <Field
                                                        label="E-mail (opcional)"
                                                        error={
                                                            errors.customer_email
                                                        }
                                                        full
                                                    >
                                                        <input
                                                            name="customer_email"
                                                            type="email"
                                                        />
                                                    </Field>
                                                </>
                                            )}
                                        </div>
                                    </section>

                                    <section className="border-t border-[#edf0f2] pt-6">
                                        <h2 className="font-semibold text-[#34414d]">
                                            Dados do aparelho
                                        </h2>
                                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                            <Field
                                                label="Marca"
                                                error={errors.device_brand}
                                            >
                                                <input
                                                    name="device_brand"
                                                    placeholder="Ex.: Samsung"
                                                    required
                                                />
                                            </Field>
                                            <Field
                                                label="Modelo"
                                                error={errors.device_model}
                                            >
                                                <input
                                                    name="device_model"
                                                    placeholder="Ex.: Galaxy S23"
                                                    required
                                                />
                                            </Field>
                                            <Field
                                                label="IMEI / nº de série"
                                                error={errors.imei}
                                                full
                                            >
                                                <input name="imei" />
                                            </Field>
                                            <Field
                                                label="Defeito relatado"
                                                error={errors.reported_issue}
                                                full
                                            >
                                                <textarea
                                                    name="reported_issue"
                                                    rows={4}
                                                    placeholder="Descreva o problema informado pelo cliente."
                                                    required
                                                />
                                            </Field>
                                        </div>
                                    </section>

                                    <section className="border-t border-[#edf0f2] pt-6">
                                        <h2 className="font-semibold text-[#34414d]">
                                            Serviço e prazo
                                        </h2>
                                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                            <Field
                                                label="Valor do serviço (R$)"
                                                error={errors.service_price}
                                            >
                                                <input
                                                    name="service_price"
                                                    type="number"
                                                    min="0.01"
                                                    step="0.01"
                                                    required
                                                />
                                            </Field>
                                            <Field
                                                label="Previsão de conclusão"
                                                error={
                                                    errors.estimated_completion_at
                                                }
                                            >
                                                <input
                                                    name="estimated_completion_at"
                                                    type="datetime-local"
                                                />
                                            </Field>
                                            <Field
                                                label="Observações internas"
                                                error={errors.notes}
                                                full
                                            >
                                                <textarea
                                                    name="notes"
                                                    rows={3}
                                                />
                                            </Field>
                                        </div>
                                    </section>

                                    <div className="flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center gap-2 rounded-lg bg-[#e2613f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                        >
                                            <Save className="size-4" />
                                            {processing
                                                ? 'Registrando...'
                                                : 'Registrar assistência'}
                                        </button>
                                    </div>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </div>
        </>
    );
}

function Field({
    label,
    error,
    children,
    full = false,
}: {
    label: string;
    error?: string;
    children: React.ReactElement;
    full?: boolean;
}) {
    return (
        <label
            className={`grid gap-2 text-sm font-medium text-[#34414d] ${full ? 'sm:col-span-2' : ''}`}
        >
            {label}
            <div className="[&>input]:h-11 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[#dfe4e8] [&>input]:px-3 [&>input]:outline-none [&>input]:focus:border-[#e2613f] [&>select]:h-11 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[#dfe4e8] [&>select]:bg-white [&>select]:px-3 [&>select]:outline-none [&>select]:focus:border-[#e2613f] [&>textarea]:w-full [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[#dfe4e8] [&>textarea]:p-3 [&>textarea]:outline-none [&>textarea]:focus:border-[#e2613f]">
                {children}
            </div>
            <InputError message={error} />
        </label>
    );
}

CreateRepair.layout = {
    breadcrumbs: [
        { title: 'Assistências', href: repairsIndex() },
        { title: 'Nova assistência' },
    ],
};
