import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronDown, Save } from 'lucide-react';
import InputError from '@/components/input-error';
import { dashboard } from '@/routes';
import {
    create as productsCreate,
    index as productsIndex,
    store,
} from '@/routes/products';

const defaultBrands = ['Apple', 'Samsung', 'Motorola', 'Xiaomi'];

function Field({
    name,
    label,
    placeholder,
    error,
    required = false,
}: {
    name: string;
    label: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
}) {
    return (
        <label className="grid gap-2 text-sm font-medium text-[#34414d]">
            {label}
            {required && <span className="text-[#e2613f]"> *</span>}
            <input
                name={name}
                placeholder={placeholder}
                className="h-11 rounded-lg border border-[#dfe4e8] bg-white px-3 text-sm font-normal outline-none placeholder:text-[#a1aab2] focus:border-[#e2613f]"
            />
            {error && <InputError message={error} />}
        </label>
    );
}

export default function CreateProduct({ brands }: { brands: string[] }) {
    const options = Array.from(new Set([...brands, ...defaultBrands]));

    return (
        <>
            <Head title="Cadastrar produto" />
            <div className="min-h-full bg-[#f7f8fa] p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-4xl space-y-6">
                    <Link
                        href={productsIndex()}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#71808e] hover:text-[#e2613f]"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar para produtos
                    </Link>
                    <div>
                        <p className="text-sm font-medium text-[#e2613f]">
                            Novo cadastro
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#17212b]">
                            Cadastrar produto
                        </h1>
                        <p className="mt-1 text-sm text-[#71808e]">
                            Preencha os detalhes para registrar um novo aparelho
                            no estoque.
                        </p>
                    </div>

                    <Form
                        {...store.form()}
                        resetOnSuccess
                        className="space-y-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                                    <h2 className="font-semibold text-[#17212b]">
                                        Informações básicas
                                    </h2>
                                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                        <Field
                                            name="name"
                                            label="Nome do modelo"
                                            placeholder="Ex.: iPhone 15 Pro Max"
                                            error={errors.name}
                                            required
                                        />
                                        <label className="grid gap-2 text-sm font-medium text-[#34414d]">
                                            <span>
                                                Marca{' '}
                                                <span className="text-[#e2613f]">
                                                    *
                                                </span>
                                            </span>
                                            <span className="relative">
                                                <select
                                                    name="brand"
                                                    className="h-11 w-full appearance-none rounded-lg border border-[#dfe4e8] bg-white px-3 text-sm font-normal outline-none focus:border-[#e2613f]"
                                                >
                                                    <option value="">
                                                        Selecione a marca
                                                    </option>
                                                    {options.map((brand) => (
                                                        <option
                                                            key={brand}
                                                            value={brand}
                                                        >
                                                            {brand}
                                                        </option>
                                                    ))}
                                                </select>
                                                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#8995a0]" />
                                            </span>
                                            <InputError
                                                message={errors.brand}
                                            />
                                        </label>
                                    </div>
                                </section>

                                <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                                    <h2 className="font-semibold text-[#17212b]">
                                        Especificações
                                    </h2>
                                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                        <Field
                                            name="ram"
                                            label="Memória RAM"
                                            placeholder="Ex.: 8 GB"
                                            error={errors.ram}
                                        />
                                        <Field
                                            name="storage"
                                            label="Armazenamento"
                                            placeholder="Ex.: 256 GB"
                                            error={errors.storage}
                                        />
                                        <Field
                                            name="color"
                                            label="Cor"
                                            placeholder="Ex.: Titânio natural"
                                            error={errors.color}
                                        />
                                        <Field
                                            name="imei"
                                            label="IMEI"
                                            placeholder="Digite o IMEI do aparelho"
                                            error={errors.imei}
                                        />
                                    </div>
                                </section>

                                <section className="rounded-xl border border-[#e5e8eb] bg-white p-5 shadow-sm sm:p-6">
                                    <h2 className="font-semibold text-[#17212b]">
                                        Valores e estoque
                                    </h2>
                                    <div className="mt-5 grid gap-5 sm:grid-cols-3">
                                        <Field
                                            name="cost_price"
                                            label="Preço de custo (R$)"
                                            placeholder="0,00"
                                            error={errors.cost_price}
                                            required
                                        />
                                        <Field
                                            name="sale_price"
                                            label="Preço de venda (R$)"
                                            placeholder="0,00"
                                            error={errors.sale_price}
                                            required
                                        />
                                        <Field
                                            name="stock"
                                            label="Estoque inicial"
                                            placeholder="0"
                                            error={errors.stock}
                                        />
                                        <Field
                                            name="minimum_stock"
                                            label="Estoque mínimo"
                                            placeholder="1"
                                            error={errors.minimum_stock}
                                        />
                                    </div>
                                </section>

                                <div className="flex justify-end gap-3">
                                    <Link
                                        href={productsIndex()}
                                        className="rounded-lg border border-[#dfe4e8] bg-white px-5 py-2.5 text-sm font-semibold text-[#586675] hover:border-[#e2613f]"
                                    >
                                        Cancelar
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#e2613f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c95031] disabled:opacity-60"
                                    >
                                        <Save className="size-4" />
                                        {processing
                                            ? 'Cadastrando...'
                                            : 'Cadastrar produto'}
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}

CreateProduct.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Produtos', href: productsIndex() },
        { title: 'Cadastrar produto', href: productsCreate() },
    ],
};
