// 18000 -> $18.000
export function formatPrice(price: number) {
  return "$" + price.toLocaleString("es-AR");
}