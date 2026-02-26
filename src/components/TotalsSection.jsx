export default function TotalsSection({
  totals,
  meta,
  setMeta,
}) {
  return (
    <div className="mt-8 flex justify-end">
      <div className="w-full max-w-sm space-y-3 bg-gray-50 p-6 rounded-2xl shadow">
        
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>₹{totals.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">Tax</span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={meta.taxRate}
              onChange={(e) =>
                setMeta({
                  ...meta,
                  taxRate: Number(e.target.value),
                })
              }
              className="input w-20 text-center"
            />
            <span>%</span>
          </div>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Tax Amount</span>
          <span>₹{totals.tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between border-t pt-3 text-lg font-semibold">
          <span>Total</span>
          <span className="text-indigo-600">
            ₹{totals.total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}