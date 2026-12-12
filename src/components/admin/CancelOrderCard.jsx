import { useState } from "react";
import ConfirmDialog from "../ConfirmDialog";

export default function CancelOrderCard({ disabled, onCancel }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleCancel = () => {
    const cleanReason = reason.trim();
    if (cleanReason.length < 3) {
      setError("Alasan penolakan minimal 3 karakter.");
      return;
    }

    setError("");
    setConfirmOpen(true);
  };

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-red-300 bg-red-50 px-[15px] py-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-red-900 lg:text-xl">
        Tolak pesanan
      </h2>
      <p className="text-xs leading-5 text-red-800">
        Pesanan hanya dapat dibatalkan sebelum admin mengonfirmasi harga.
      </p>
      <label htmlFor="cancellation-reason" className="text-sm font-bold text-red-900">
        Alasan penolakan
      </label>
      <textarea
        id="cancellation-reason"
        rows={3}
        maxLength={500}
        value={reason}
        disabled={disabled}
        onChange={(event) => setReason(event.target.value)}
        placeholder="Contoh: Desain custom tidak dapat dikerjakan."
        className="w-full resize-y rounded-xl border border-red-300 bg-white px-3 py-2 text-sm text-primary outline-none focus:ring-2 focus:ring-red-400 disabled:cursor-not-allowed disabled:opacity-70"
      />
      {error && (
        <p role="alert" className="text-xs font-semibold text-red-800">
          {error}
        </p>
      )}
      <button
        type="button"
        disabled={disabled}
        onClick={handleCancel}
        className="w-full rounded-full border border-red-600 bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Batalkan pesanan
      </button>
      <ConfirmDialog
        open={confirmOpen}
        title="Batalkan pesanan?"
        description="Pesanan akan dibatalkan dan alasan penolakan ditampilkan kepada pelanggan."
        confirmLabel="Ya, batalkan"
        busy={disabled}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onCancel(reason.trim());
        }}
      />
    </section>
  );
}
