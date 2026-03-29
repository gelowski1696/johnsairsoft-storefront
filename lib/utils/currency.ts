const pesoFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? "PHP",
  maximumFractionDigits: 0
});

export function formatPeso(amount: number): string {
  return pesoFormatter.format(amount);
}
