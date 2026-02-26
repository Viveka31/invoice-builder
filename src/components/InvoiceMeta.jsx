export default function InvoiceMeta({
  meta,
  setMeta,
  validate,
  errors,
  client,
  items,
}) {
  const handleChange = (field, value) => {
    const updatedMeta = { ...meta, [field]: value };
    setMeta(updatedMeta);
    validate(client, updatedMeta, items);
  };

  return (
    <div className="flex gap-8 mt-6 bg-white p-6 rounded-2xl shadow flex-wrap">
      
      {/* Invoice Number */}
      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">
          Invoice Number
        </label>
        <input
          type="text"
          value={meta.invoiceNumber}
          onChange={(e) =>
            handleChange("invoiceNumber", e.target.value)
          }
          className="input w-48"
        />
        {errors.invoiceNumber && (
          <p className="text-red-500 text-xs mt-1">
            {errors.invoiceNumber}
          </p>
        )}
      </div>

      {/* Date */}
      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">
          Invoice Date
        </label>
        <input
          type="date"
          value={meta.date}
          onChange={(e) =>
            handleChange("date", e.target.value)
          }
          className="input w-48"
        />
        {errors.date && (
          <p className="text-red-500 text-xs mt-1">
            {errors.date}
          </p>
        )}
      </div>

      {/* Tax */}
      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">
          Tax %
        </label>
        <input
          type="number"
          value={meta.taxRate}
          onChange={(e) =>
            handleChange(
              "taxRate",
              Number(e.target.value)
            )
          }
          className="input w-24 text-center"
        />
        {errors.taxRate && (
          <p className="text-red-500 text-xs mt-1">
            {errors.taxRate}
          </p>
        )}
      </div>

    </div>
  );
}