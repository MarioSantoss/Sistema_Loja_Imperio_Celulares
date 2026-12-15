import { Head } from '@inertiajs/react';
import { Printer } from 'lucide-react';

type Props = {
    title: string;
    period: { from: string; to: string };
    headers: string[];
    rows: Array<Array<string | number>>;
};

export default function PrintReport({ title, period, headers, rows }: Props) {
    return (
        <>
            <Head title={title} />
            <main className="min-h-screen bg-white p-6 text-[#17212b] print:p-0">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-end justify-between print:mb-4">
                        <div>
                            <p className="text-xs font-semibold tracking-wide text-[#e2613f] uppercase">
                                Império Celulares
                            </p>
                            <h1 className="mt-1 text-2xl font-semibold">
                                {title}
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Período: {period.from} a {period.to}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#17212b] px-4 py-2 text-sm font-semibold text-white print:hidden"
                        >
                            <Printer className="size-4" />
                            Imprimir ou salvar PDF
                        </button>
                    </div>

                    <div className="overflow-x-auto border border-slate-200">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead className="bg-slate-100">
                                <tr>
                                    {headers.map((header) => (
                                        <th
                                            key={header}
                                            className="border-b border-slate-200 px-3 py-2 font-semibold"
                                        >
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, rowIndex) => (
                                    <tr
                                        key={rowIndex}
                                        className="border-b border-slate-100"
                                    >
                                        {row.map((value, valueIndex) => (
                                            <td
                                                key={valueIndex}
                                                className="px-3 py-2"
                                            >
                                                {value ?? ''}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {rows.length === 0 && (
                        <p className="py-10 text-center text-sm text-slate-500">
                            Nenhum registro encontrado no período selecionado.
                        </p>
                    )}
                </div>
            </main>
        </>
    );
}
