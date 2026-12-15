export function formatCurrency(
    value: number | string | null | undefined,
): string {
    return Number(value ?? 0).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}

export function formatDate(value: string | null | undefined): string {
    return value
        ? new Date(value).toLocaleDateString('pt-BR')
        : 'Não informado';
}

export function formatDateTime(value: string | null | undefined): string {
    return value ? new Date(value).toLocaleString('pt-BR') : 'Não informado';
}
