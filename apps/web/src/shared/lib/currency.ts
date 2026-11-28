const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatCents = (cents: number) => currencyFormatter.format(cents / 100);

export const centsToInput = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');

export const inputToCents = (value: string) => Math.round(Number(value.replace(',', '.')) * 100);
