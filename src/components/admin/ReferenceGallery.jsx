import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import eyeFilled from "../../assets/admin/eye-filled.svg";

export default function ReferenceGallery({ cakeGroups }) {
  const [previewItem, setPreviewItem] = useState(null);

  const allReferences = (cakeGroups || []).flatMap((group) =>
    (group.references || []).map((ref) => ({
      ...ref,
      cakeTitle: group.title,
      cakeName: group.cakeName,
    })),
  );

  const activeIndex = previewItem
    ? allReferences.findIndex((item) => item.id === previewItem.id)
    : -1;

  useEffect(() => {
    if (!previewItem) return;

    // Kunci scroll halaman di belakang modal saat pop-up terbuka
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPreviewItem(null);
      } else if (event.key === "ArrowRight" && allReferences.length > 1) {
        const nextIdx = (activeIndex + 1) % allReferences.length;
        setPreviewItem(allReferences[nextIdx]);
      } else if (event.key === "ArrowLeft" && allReferences.length > 1) {
        const prevIdx =
          (activeIndex - 1 + allReferences.length) % allReferences.length;
        setPreviewItem(allReferences[prevIdx]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewItem, activeIndex, allReferences]);

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl">
          Referensi Desain
        </h2>
        {allReferences.length > 0 && (
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-primary">
            {allReferences.length} foto
          </span>
        )}
      </div>

      {!cakeGroups || cakeGroups.length === 0 ? (
        <p className="text-xs text-primary lg:text-sm">
          Belum ada rincian kue.
        </p>
      ) : (
        <div className="admin-stagger grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {cakeGroups.map((group) => (
            <div
              key={group.id}
              className="flex min-w-0 flex-col gap-2.5 rounded-xl border border-blush bg-surface/40 p-3"
            >
              <div className="min-w-0 border-b border-blush/80 pb-2">
                <h3 className="text-sm font-bold text-primary">
                  {group.title}
                </h3>
                <p
                  className="truncate text-xs text-primary/80"
                  title={group.cakeName}
                >
                  {group.cakeName}
                </p>
              </div>

              {!group.references.length ? (
                <div className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-primary/30 bg-white/60 p-4 text-center">
                  <p className="text-xs text-primary/70">
                    Belum ada foto referensi untuk kue ini.
                  </p>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-2.5">
                  {group.references.map((ref) => {
                    const enrichedRef = {
                      ...ref,
                      cakeTitle: group.title,
                      cakeName: group.cakeName,
                    };

                    return (
                      <li
                        key={ref.id}
                        className="group overflow-hidden rounded-xl border border-primary bg-white p-1.5 transition hover:shadow-md"
                      >
                        <button
                          type="button"
                          onClick={() => setPreviewItem(enrichedRef)}
                          aria-label={`Perbesar ${ref.alt}`}
                          className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <img
                            src={ref.src}
                            alt={ref.alt}
                            className="size-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[linear-gradient(225.7deg,rgba(67,41,31,0.28)_0%,rgba(67,41,31,0)_65%)] transition group-hover:bg-primary/15"
                          />
                          <span className="absolute right-2 top-2 rounded-full bg-white/85 p-1 shadow-sm backdrop-blur-xs transition group-hover:scale-110">
                            <img alt="" src={eyeFilled} className="size-5" />
                          </span>
                          <span className="absolute inset-x-2 bottom-2 truncate rounded-full bg-primary/85 px-2.5 py-1 text-center text-[11px] font-bold text-white opacity-0 transition group-hover:opacity-100">
                            Klik untuk perbesar
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Render pop-up lewat Portal ke document.body agar menutupi seluruh layar */}
      {previewItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau ${previewItem.cakeTitle}`}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-primary bg-white shadow-2xl"
            >
              {/* Header Pop-up */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-blush px-4 py-3 text-primary">
                <div className="min-w-0">
                  <p className="text-sm font-bold">{previewItem.cakeTitle}</p>
                  <p className="truncate text-xs text-primary/80">
                    {previewItem.cakeName} &bull; {previewItem.fileName}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={previewItem.src}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-primary px-3 py-1 text-xs font-bold text-primary transition hover:bg-surface"
                  >
                    Buka di tab baru
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="Tutup pratinjau"
                    className="grid size-8 cursor-pointer place-items-center rounded-full bg-surface text-base font-bold text-primary transition hover:bg-primary hover:text-white"
                  >
                    <X />
                  </button>
                </div>
              </div>

              {/* Area Gambar Besar */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-surface/50 p-4">
                <img
                  src={previewItem.src}
                  alt={previewItem.alt}
                  className="max-h-[72dvh] w-auto max-w-full rounded-xl object-contain shadow-sm"
                />

                {allReferences.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Foto sebelumnya"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + allReferences.length) %
                          allReferences.length;
                        setPreviewItem(allReferences[prevIdx]);
                      }}
                      className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-primary bg-white/95 text-xl font-bold text-primary shadow transition hover:bg-primary hover:text-white"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() => {
                        const nextIdx =
                          (activeIndex + 1) % allReferences.length;
                        setPreviewItem(allReferences[nextIdx]);
                      }}
                      className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-primary bg-white/95 text-xl font-bold text-primary shadow transition hover:bg-primary hover:text-white"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {/* Footer Indikator Halaman Foto */}
              {allReferences.length > 1 && (
                <div className="shrink-0 border-t border-blush bg-white px-4 py-2 text-center text-xs font-bold text-primary">
                  {activeIndex + 1} dari {allReferences.length} referensi
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
