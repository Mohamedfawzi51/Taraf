export function formatSAR(amount: number): string {
  return `${amount.toLocaleString("ar-SA")} ر.س`;
}

export function formatCount(count: number): string {
  return count.toLocaleString("ar-SA");
}
