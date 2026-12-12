export default function CancellationReasonCard({ reason }) {
  return (
    <section className="w-full rounded-2xl border-2 border-red-500 bg-white p-4 shadow-[0_6px_18px_rgba(220,38,38,0.10)]">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold leading-[normal] text-red-900">
            Alasan pembatalan
          </h2>
          <p className="mt-2 w-full rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium leading-6 text-red-800">
            {reason}
          </p>
        </div>
      </div>
    </section>
  );
}
