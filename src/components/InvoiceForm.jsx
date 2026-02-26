import useInvoice from "../hooks/useInvoice";
import ClientDetails from "./ClientDetails";
import InvoiceMeta from "./InvoiceMeta";
import ItemsTable from "./ItemsTable";
import TotalsSection from "./TotalsSection";
import InvoicePreview from "./InvoicePreview";
import ActionButtons from "./ActionButtons";

export default function InvoiceForm() {
  const invoice = useInvoice();

  return (
    <>
      <ClientDetails {...invoice} />
      <InvoiceMeta {...invoice} />
      <ItemsTable {...invoice} />
      <TotalsSection {...invoice} />
      <ActionButtons {...invoice} />
      <InvoicePreview {...invoice} />
    </>
  );
}