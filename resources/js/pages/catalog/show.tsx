import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    MessageCircle,
    ShieldCheck,
    Smartphone,
} from 'lucide-react';
import { formatCurrency } from '@/lib/format';
import { index as catalogIndex } from '@/routes/catalog';
import { create as selfService } from '@/routes/self-service';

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

export default function CatalogShow({ product }: { product: Product }) {
    return (
        <>
            <Head title={`${product.brand} ${product.name}`} />
            <main className="min-h-screen bg-[#f4f6f7] p-4 text-[#17212b] sm:p-8">
                <div className="mx-auto max-w-5xl">
                    <Link
                        href={catalogIndex()}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#667580]"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar ao catálogo
                    </Link>

                    <article className="mt-5 grid overflow-hidden rounded-2xl border border-[#dfe4e8] bg-white shadow-xl lg:grid-cols-[.9fr_1.1fr]">
                        <div className="flex min-h-80 items-center justify-center bg-gradient-to-br from-[#fff7f3] to-[#eef1f3]">
                            <Smartphone className="size-28 text-[#e2613f]" />
                        </div>
                        <div className="p-7 sm:p-10">
                            <p className="text-sm font-semibold tracking-wide text-[#8995a0] uppercase">
                                {product.brand}
                            </p>
                            <h1 className="mt-2 text-3xl font-semibold">
                                {product.name}
                            </h1>
                            <p className="mt-4 text-3xl font-semibold text-[#e2613f]">
                                {formatCurrency(product.sale_price)}
                            </p>
                            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                                <Detail label="Memória" value={product.ram} />
                                <Detail
                                    label="Armazenamento"
                                    value={product.storage}
                                />
                                <Detail label="Cor" value={product.color} />
                            </div>
                            <div className="mt-6 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                                <ShieldCheck className="size-4" />
                                {product.stock} unidade(s) disponível(is)
                            </div>
                            <Link
                                href={selfService()}
                                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#e2613f] px-5 py-3 text-sm font-semibold text-white"
                            >
                                <MessageCircle className="size-4" />
                                Solicitar este produto
                            </Link>
                        </div>
                    </article>
                </div>
            </main>
        </>
    );
}

function Detail({ label, value }: { label: string; value: string | null }) {
    return (
        <div className="rounded-lg border border-[#e5e8eb] p-3">
            <p className="text-xs text-[#8995a0]">{label}</p>
            <p className="mt-1 text-sm font-semibold text-[#34414d]">
                {value || 'Não informado'}
            </p>
        </div>
    );
}
