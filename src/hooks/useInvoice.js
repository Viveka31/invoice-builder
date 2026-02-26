import { useState, useMemo, useEffect } from "react";
import { calculateTotals } from "../utils/calculations";

export default function useInvoice() {
  const defaultData = {
    client: { name: "", address: "" },
    meta: {
      invoiceNumber: `INV-${Date.now().toString().slice(-5)}`,
      date: new Date().toISOString().slice(0, 10),
      taxRate: 18,
    },
    items: [],
  };

  let storedData = null;

  try {
    const raw = localStorage.getItem("invoice-data");
    if (raw) storedData = JSON.parse(raw);
  } catch {
    storedData = null;
  }

  const safeData = {
    client: storedData?.client ?? defaultData.client,
    meta: {
      invoiceNumber:
        storedData?.meta?.invoiceNumber ??
        defaultData.meta.invoiceNumber,
      date: storedData?.meta?.date ?? defaultData.meta.date,
      taxRate:
        storedData?.meta?.taxRate ?? defaultData.meta.taxRate,
    },
    items: storedData?.items ?? defaultData.items,
  };

  const [client, setClient] = useState(safeData.client);
  const [meta, setMeta] = useState(safeData.meta);
  const [items, setItems] = useState(safeData.items);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem(
      "invoice-data",
      JSON.stringify({ client, meta, items })
    );
  }, [client, meta, items]);

  const validate = (
    updatedClient = client,
    updatedMeta = meta,
    updatedItems = items
  ) => {
    const newErrors = {};

    // Client validation
    if (!updatedClient.name.trim())
      newErrors.clientName = "Client name required";

    if (!updatedClient.address.trim())
      newErrors.clientAddress = "Address required";

    // Invoice meta validation
    if (!updatedMeta.invoiceNumber.trim())
      newErrors.invoiceNumber = "Invoice number required";

    if (!updatedMeta.date)
      newErrors.date = "Date required";

    const today = new Date().toISOString().slice(0, 10);
    if (updatedMeta.date > today)
      newErrors.date = "Date cannot be in future";

    if (updatedMeta.taxRate < 0)
      newErrors.taxRate = "Tax cannot be negative";

    // Items validation
    if (updatedItems.length === 0)
      newErrors.items = "Add at least one item";

    updatedItems.forEach((item, index) => {
      if (!item.description.trim())
        newErrors[`desc-${index}`] = "Required";
      if (item.quantity <= 0)
        newErrors[`qty-${index}`] = "Must be > 0";
      if (item.rate <= 0)
        newErrors[`rate-${index}`] = "Must be > 0";
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addItem = () => {
    const updated = [
      ...items,
      { id: Date.now(), description: "", quantity: 1, rate: 0 },
    ];
    setItems(updated);
    validate(client, meta, updated);
  };

  const updateItem = (id, field, value) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setItems(updated);
    validate(client, meta, updated);
  };

  const deleteItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    validate(client, meta, updated);
  };

  const totals = useMemo(() => {
    return calculateTotals(items, meta.taxRate);
  }, [items, meta.taxRate]);

  return {
    client,
    setClient,
    meta,
    setMeta,
    items,
    addItem,
    updateItem,
    deleteItem,
    totals,
    validate,
    errors,
  };
}