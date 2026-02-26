export function calculateTotals(items, taxRate) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0
  );

  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  return { subtotal, tax, total };
}