import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Search,
    ShieldCheck,
    ShoppingBag,
    Smartphone,
    Wrench,
} from 'lucide-react';
import { formatCurrency } from '@/lib/format';
import { home, login } from '@/routes';
import { index as catalogIndex, show as catalogShow } from '@/routes/catalog';

type Product = {
    id: number;
    name: string;
    brand: string;
    ram: string | null;
    storage: string | null;
    color: string | null;
    sale_price: string;
    stock: number;
};

type Props = {
    products: {
        data: Product[];
        from: number | null;
        to: number | null;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    search: string;
};

export default function Catalog({ products, search }: Props) {
    return (
        <>
            <Head title="Catálogo" />
            <main className="min-h-screen bg-[#f4f6f7] text-[#17212b]">
                <header className="border-b border-white/10 bg-[#0e171d] text-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                        <Link href={home()} className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-[#ef6a45]">
                                <Smartphone className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold">
                                    Império Celulares
                                </p>
                                <p className="text-xs text-slate-400">
                                    Catálogo público
                                </p>
                            </div>
                        </Link>
                        <Link
                            href={login()}
                            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200"
                        >
                            Área da equipe
                        </Link>
                    </div>
                </header>

                <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
                    <section className="overflow-hidden rounded-2xl bg-[#17212b] px-6 py-10 text-white sm:px-10">
                        <p className="text-sm font-semibold text-[#ff9d81]">
                            Produtos disponíveis
                        </p>
                        <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
                            Encontre seu celular ou acessório.
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                            Consulte os produtos com disponibilidade registrada
                            pela loja e fale conosco para concluir o
                            atendimento.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-4 text-xs text-slate-300">
                            <span className="flex items-center gap-2">
                                <ShoppingBag className="size-4 text-[#ef6a45]" />
                                Estoque atualizado pela loja
                            </span>
                            <span className="flex items-center gap-2">
                                <Wrench className="size-4 text-[#ef6a45]" />
                                Assistência técnica disponível
                            </span>
                            <span className="flex items-center gap-2">
                                <ShieldCheck className="size-4 text-[#ef6a45]" />
                                Informações verificadas
                            </span>
                        </div>
                    </section>

                    <Form
                        {...catalogIndex.form()}
                        className="mt-6 rounded-xl border border-[#dfe4e8] bg-white p-4 shadow-sm"
                    >
                        <label className="relative block">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#9aa5ae]" />
                            <input
                                name="search"
                                defaultValue={search}
                                className="h-12 w-full rounded-lg border border-[#dfe4e8] pr-3 pl-10 text-sm outline-none focus:border-[#e2613f]"
                                placeholder="Buscar por modelo, marca, memória, armazenamento ou cor"
                            />
                        </label>
                    </Form>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {products.data.map((product) => (
                            <article
                                key={product.id}
                                className="group overflow-hidden rounded-xl border border-[#dfe4e8] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#efb29f] hover:shadow-md"
                            >
                                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#fff7f3] to-[#eef1f3]">
                                    <Smartphone className="size-14 text-[#e2613f] transition group-hover:scale-105" />
                                </div>
                                <div className="p-5">
                                    <p className="text-xs font-semibold tracking-wide text-[#8995a0] uppercase">
                                        {product.brand}
                                    </p>
                                    <h2 className="mt-1 text-lg font-semibold">
                                        {product.name}
                                    </h2>
                                    <p className="mt-2 min-h-10 text-sm text-[#71808e]">
                                        {[
                                            product.ram,
                                            product.storage,
                                            product.color,
                                        ]
                                            .filter(Boolean)
                                            .join(' · ') ||
                                            'Descrição não informada'}
                                    </p>
                                    <div className="mt-5 flex items-end justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-[#8995a0]">
                                                Preço
                                            </p>
                                            <p className="text-xl font-semibold text-[#e2613f]">
                                                {formatCurrency(
                                                    product.sale_price,
                                                )}
                                            </p>
                                        </div>
                                        <Link
                                            href={catalogShow(product.id)}
                                            className="inline-flex size-10 items-center justify-center rounded-lg border border-[#dfe4e8] text-[#586675] group-hover:border-[#e2613f] group-hover:text-[#e2613f]"
                                            aria-label={`Ver ${product.name}`}
                                        >
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {products.data.length === 0 && (
                        <div className="mt-6 rounded-xl border border-dashed border-[#dfe4e8] bg-white py-16 text-center">
                            <ShoppingBag className="mx-auto size-8 text-[#b7c0c6]" />
                            <p className="mt-3 font-semibold text-[#586675]">
                                Nenhum produto encontrado.
                            </p>
                        </div>
                    )}

                    <div className="mt-6 flex items-center justify-between text-xs text-[#8995a0]">
                        <span>
                            {products.from ?? 0}-{products.to ?? 0} de{' '}
                            {products.total}
                        </span>
                        <div className="flex gap-2">
                            {products.prev_page_url ? (
                                <Link
                                    href={products.prev_page_url}
                                    className="rounded border border-[#dfe4e8] px-3 py-1.5"
                                >
                                    Anterior
                                </Link>
                            ) : (
                                <span>Anterior</span>
                            )}
                            {products.next_page_url ? (
                                <Link
                                    href={products.next_page_url}
                                    className="rounded border border-[#dfe4e8] px-3 py-1.5"
                                >
                                    Próxima
                                </Link>
                            ) : (
                                <span>Próxima</span>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
