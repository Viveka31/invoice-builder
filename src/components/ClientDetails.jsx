export default function ClientDetails({
  client,
  setClient,
  validate,
  errors,
}) {
  const handleChange = (field, value) => {
    const updated = { ...client, [field]: value };
    setClient(updated);
    validate(updated);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-indigo-50 p-6 rounded-2xl">
      <div>
        <label className="block text-sm font-semibold mb-1">
          Client Name
        </label>
        <input
          type="text"
          value={client.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
          className="input"
        />
        {errors.clientName && (
          <p className="text-red-500 text-xs mt-1">
            {errors.clientName}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">
          Client Address
        </label>
        <textarea
          value={client.address}
          onChange={(e) =>
            handleChange("address", e.target.value)
          }
          className="input resize-none"
        />
        {errors.clientAddress && (
          <p className="text-red-500 text-xs mt-1">
            {errors.clientAddress}
          </p>
        )}
      </div>
    </div>
  );
}