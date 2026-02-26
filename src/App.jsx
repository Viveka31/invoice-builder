import InvoiceForm from "./components/InvoiceForm";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl p-8">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
          Invoice Builder Pro
        </h1>
        <InvoiceForm />
      </div>
    </div>
  );
}