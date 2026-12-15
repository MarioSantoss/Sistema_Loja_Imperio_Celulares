import { Form, Head } from '@inertiajs/react';
import { Search, Trash2, UserPlus } from 'lucide-react';
import InputError from '@/components/input-error';
import { dashboard } from '@/routes';
import { destroy, index, store, update } from '@/routes/users';

type UserRow = {
    id: number;
    name: string;
    email: string;
    role: 'proprietario' | 'atendente';
    created_at: string;
};

type Props = {
    users: {
        data: UserRow[];
        from: number | null;
        to: number | null;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    search: string;
    roles: Array<{ value: string; label: string }>;
};

export default function Users({ users, search, roles }: Props) {
    return (
        <>
            <Head title="Usuários" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    <div>
                        <p className="text-sm font-medium text-[#e2613f]">
                            Administração
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                            Usuários
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Cadastre funcionários e defina seus níveis de
                            acesso.
                        </p>
                    </div>

                    <div className="grid gap-5 xl:grid-cols-[1fr_.55fr]">
                        <section className="overflow-hidden rounded-xl border border-[#e5e8eb] bg-white shadow-sm">
                            <div className="border-b border-[#edf0f2] p-4">
                                <Form {...index.form()} className="flex gap-3">
                                    <label className="relative flex-1">
                                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#9aa5ae]" />
                                        <input
                                            name="search"
                                            defaultValue={search}
                                            className="h-11 w-full rounded-lg border border-[#dfe4e8] pr-3 pl-10 text-sm outline-none focus:border-[#e2613f]"
                                            placeholder="Buscar por nome ou e-mail"
                                        />
                                    </label>
                                    <button className="rounded-lg border border-[#dfe4e8] px-4 text-sm font-semibold text-[#586675]">
                                        Buscar
                                    </button>
                                </Form>
                            </div>
                            <div className="divide-y divide-[#edf0f2]">
                                {users.data.map((user) => (
                                    <article key={user.id} className="p-5">
                                        <Form
                                            {...update.form.patch(user.id)}
                                            className="grid gap-3 md:grid-cols-[1fr_1fr_170px_auto]"
                                        >
                                            {({ errors, processing }) => (
                                                <>
                                                    <Field
                                                        label="Nome"
                                                        error={errors.name}
                                                    >
                                                        <input
                                                            name="name"
                                                            defaultValue={
                                                                user.name
                                                            }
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
                                                                user.email
                                                            }
                                                            required
                                                        />
                                                    </Field>
                                                    <Field
                                                        label="Permissão"
                                                        error={errors.role}
                                                    >
                                                        <select
                                                            name="role"
                                                            defaultValue={
                                                                user.role
                                                            }
                                                        >
                                                            {roles.map(
                                                                (role) => (
                                                                    <option
                                                                        key={
                                                                            role.value
                                                                        }
                                                                        value={
                                                                            role.value
                                                                        }
                                                                    >
                                                                        {
                                                                            role.label
                                                                        }
                                                                    </option>
                                                                ),
                                                            )}
                                                        </select>
                                                    </Field>
                                                    <div className="flex items-end">
                                                        <button
                                                            disabled={
                                                                processing
                                                            }
                                                            className="h-11 rounded-lg bg-[#17212b] px-4 text-sm font-semibold text-white disabled:opacity-60"
                                                        >
                                                            Salvar
                                                        </button>
                                                    </div>
                                                    <p className="text-xs text-red-600 md:col-span-4">
                                                        {errors.password ??
                                                            errors.role ??
                                                            errors.user}
                                                    </p>
                                                </>
                                            )}
                                        </Form>
                                        <Form
                                            {...destroy.form(user.id)}
                                            className="mt-2 flex justify-end"
                                        >
                                            <button
                                                type="submit"
                                                aria-label={`Excluir ${user.name}`}
                                                className="inline-flex size-10 items-center justify-center rounded-lg border border-red-100 text-red-500 hover:bg-red-50"
                                            >
                                                <Trash2 className="size-4" />
                                            </button>
                                        </Form>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="h-fit rounded-xl border border-[#e5e8eb] bg-white p-6 shadow-sm">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-[#fff1ec] text-[#e2613f]">
                                <UserPlus className="size-5" />
                            </span>
                            <h2 className="mt-4 font-semibold text-[#17212b]">
                                Novo usuário
                            </h2>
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
                                            label="E-mail"
                                            error={errors.email}
                                        >
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Senha"
                                            error={errors.password}
                                        >
                                            <input
                                                name="password"
                                                type="password"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Confirmar senha"
                                            error={errors.password_confirmation}
                                        >
                                            <input
                                                name="password_confirmation"
                                                type="password"
                                                required
                                            />
                                        </Field>
                                        <Field
                                            label="Permissão"
                                            error={errors.role}
                                        >
                                            <select
                                                name="role"
                                                defaultValue="atendente"
                                            >
                                                {roles.map((role) => (
                                                    <option
                                                        key={role.value}
                                                        value={role.value}
                                                    >
                                                        {role.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </Field>
                                        <button
                                            disabled={processing}
                                            className="w-full rounded-lg bg-[#e2613f] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                                        >
                                            Criar usuário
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

Users.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Usuários', href: index() },
    ],
};
