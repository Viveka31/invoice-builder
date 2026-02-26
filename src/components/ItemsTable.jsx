export default function ItemsTable({
  items,
  addItem,
  updateItem,
  deleteItem,
  errors,
}) {
  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Invoice Items</h2>
        <button
          onClick={addItem}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:scale-105 transition"
        >
          + Add Item
        </button>
      </div>

      {errors.items && (
        <p className="text-red-500 text-sm mb-3">
          {errors.items}
        </p>
      )}

      {/* Header */}
      <div className="grid grid-cols-12 gap-3 text-sm font-semibold text-gray-600 border-b pb-2">
        <div className="col-span-4">Description</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-center">Rate</div>
        <div className="col-span-2 text-center">Amount</div>
        <div className="col-span-2 text-center">Action</div>
      </div>

      {/* Items */}
      <div className="space-y-4 mt-4">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="grid grid-cols-12 gap-3 items-start"
          >
            {/* Description */}
            <div className="col-span-4">
              <input
                placeholder="Item description"
                value={item.description}
                onChange={(e) =>
                  updateItem(
                    item.id,
                    "description",
                    e.target.value
                  )
                }
                className="input"
              />
              {errors[`desc-${index}`] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[`desc-${index}`]}
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="col-span-2">
              <input
                type="number"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(
                    item.id,
                    "quantity",
                    Number(e.target.value)
                  )
                }
                className="input text-center"
              />
              {errors[`qty-${index}`] && (
                <p className="text-red-500 text-xs mt-1 text-center">
                  {errors[`qty-${index}`]}
                </p>
              )}
            </div>

            {/* Rate */}
            <div className="col-span-2">
              <input
                type="number"
                value={item.rate}
                onChange={(e) =>
                  updateItem(
                    item.id,
                    "rate",
                    Number(e.target.value)
                  )
                }
                className="input text-center"
              />
              {errors[`rate-${index}`] && (
                <p className="text-red-500 text-xs mt-1 text-center">
                  {errors[`rate-${index}`]}
                </p>
              )}
            </div>

            {/* Amount */}
            <div className="col-span-2 flex items-center justify-center font-medium">
              ₹{(item.quantity * item.rate).toFixed(2)}
            </div>

            {/* Delete */}
            <div className="col-span-2 flex items-center justify-center">
              <button
                onClick={() => deleteItem(item.id)}
                className="text-red-500 font-semibold hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}