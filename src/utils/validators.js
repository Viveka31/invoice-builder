export function validateClient(client) {
  if (!client.name.trim()) return "Client name is required";
  if (!client.address.trim()) return "Client address is required";
  return null;
}

export function validateItems(items) {
  if (items.length === 0) return "Add at least one item";

  for (let item of items) {
    if (!item.description.trim()) return "Item description required";
    if (item.quantity <= 0) return "Quantity must be > 0";
    if (item.rate <= 0) return "Rate must be > 0";
  }

  return null;
}