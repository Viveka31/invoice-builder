export default function InvoicePreview({ client, meta, items, totals }) {
  return (
    <div
      id="invoice-preview"
      className="mt-10 p-6 bg-white border rounded-2xl shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4">Invoice Preview</h2>

      <p><strong>Client:</strong> {client.name}</p>
      <p><strong>Address:</strong> {client.address}</p>
      <p><strong>Invoice #:</strong> {meta.invoiceNumber}</p>
      <p><strong>Date:</strong> {meta.date}</p>

      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between">
            <span>{item.description}</span>
            <span>
              ₹{(item.quantity * item.rate).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t pt-4 text-right">
        <p>Subtotal: ₹{totals.subtotal.toFixed(2)}</p>
        <p>Tax: ₹{totals.tax.toFixed(2)}</p>
        <p className="font-bold text-lg">
          Total: ₹{totals.total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}