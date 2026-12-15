import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    Clock3,
    CreditCard,
    ShieldCheck,
    Smartphone,
    Wrench,
} from 'lucide-react';
import { dashboard, login } from '@/routes';
import { index as catalogIndex } from '@/routes/catalog';
import { create as selfService } from '@/routes/self-service';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Império Celulares" />
            <main className="min-h-screen bg-[#0e171d] text-white">
                <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
                    <nav className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <span className="flex size-11 items-center justify-center rounded-xl bg-[#ef6a45]">
                                <Smartphone className="size-6" />
                            </span>
                            <div>
                                <p className="font-semibold">
                                    Império Celulares
                                </p>
                                <p className="text-xs text-slate-400">
                                    Acessórios e assistência técnica
                                </p>
                            </div>
                        </div>
                        <Link
                            href={auth.user ? dashboard() : login()}
                            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-[#ef6a45] hover:text-white"
                        >
                            {auth.user ? 'Abrir sistema' : 'Área da equipe'}
                        </Link>
                    </nav>

                    <section className="grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
                        <div className="max-w-2xl">
                            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ef6a45]/30 bg-[#ef6a45]/10 px-3 py-1 text-sm font-semibold text-[#ff9b7f]">
                                <BadgeCheck className="size-4" />
                                Atendimento rápido e garantia registrada
                            </p>
                            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                                Seu celular volta a funcionar. Seu atendimento
                                fica sob controle.
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                                Acessórios, manutenção de aparelhos e
                                acompanhamento claro de cada serviço realizado
                                pela loja.
                            </p>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href={selfService()}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ef6a45] px-6 py-3.5 font-semibold text-white transition hover:bg-[#d85736]"
                                >
                                    Solicitar atendimento
                                    <ArrowRight className="size-4" />
                                </Link>
                                <Link
                                    href={selfService()}
                                    className="inline-flex items-center justify-center rounded-lg border border-white/15 px-6 py-3.5 font-semibold text-slate-200 transition hover:bg-white/5"
                                >
                                    Solicitar contato
                                </Link>
                                <Link
                                    href={catalogIndex()}
                                    className="inline-flex items-center justify-center rounded-lg border border-white/15 px-6 py-3.5 font-semibold text-slate-200 transition hover:bg-white/5"
                                >
                                    Ver catálogo
                                </Link>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-400">
                                <span className="flex items-center gap-2">
                                    <CreditCard className="size-4 text-[#ef6a45]" />
                                    Cartão, PIX e dinheiro
                                </span>
                                <span className="flex items-center gap-2">
                                    <ShieldCheck className="size-4 text-[#ef6a45]" />
                                    Garantia média de 2 meses
                                </span>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <ServiceCard
                                icon={Wrench}
                                title="Assistência técnica"
                                detail="Diagnóstico, reparo e troca de peças com registro do modelo utilizado."
                            />
                            <ServiceCard
                                icon={Smartphone}
                                title="Acessórios"
                                detail="Produtos e peças disponíveis conforme a demanda dos clientes."
                            />
                            <ServiceCard
                                icon={Clock3}
                                title="Prazo transparente"
                                detail="Acompanhamento das ordens desde a entrada até a entrega."
                            />
                            <ServiceCard
                                icon={ShieldCheck}
                                title="Histórico e garantia"
                                detail="Registro dos atendimentos, valores, datas e garantia de cada serviço."
                            />
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}

function ServiceCard({
    icon: Icon,
    title,
    detail,
}: {
    icon: typeof Wrench;
    title: string;
    detail: string;
}) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/10">
            <span className="flex size-11 items-center justify-center rounded-xl bg-[#ef6a45]/15 text-[#ff8d6d]">
                <Icon className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
        </div>
    );
}
