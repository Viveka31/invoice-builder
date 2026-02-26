import { exportPDF } from "../utils/pdfExport";

export default function ActionButtons({
  validate,
}) {
  const handleDownload = async () => {
    const isValid = validate();
    if (!isValid) return;
    await exportPDF("invoice-preview");
  };

  return (
    <div className="mt-6">
      <button
        onClick={handleDownload}
        className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white rounded-xl shadow-lg hover:scale-105 transition"
      >
        Download PDF
      </button>
    </div>
  );
}