import { createPortal } from "react-dom";

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Batal",
  busy = false,
  error = "",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return createPortal(
    <div
      role="presentation"
      onClick={() => {
        if (!busy) onCancel();
      }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <h2 id="confirm-dialog-title" className="font-display text-2xl text-primary">
          {title}
        </h2>
        <p id="confirm-dialog-description" className="mt-2 text-sm text-primary">
          {description}
        </p>
        {error && (
          <p role="alert" className="mt-3 rounded-lg border border-red-300 bg-red-50 p-2.5 text-xs font-semibold text-red-800">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            disabled={busy}
            onClick={onCancel}
            className="cursor-pointer rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
          >
            {busy ? "Memproses..." : confirmLabel}
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
