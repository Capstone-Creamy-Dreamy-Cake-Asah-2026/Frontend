import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import OrderSteps from "../components/OrderSteps.jsx";
import PageShell from "../components/PageShell.jsx";
import { PriceRowContent } from "../components/PriceCard.jsx";
import { Skeleton, SkeletonProductGrid } from "../components/LoadingSkeleton.jsx";
import { useOrder } from "../context/order.js";
import { rupiah } from "../data/format.js";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow =
  "grid size-8 cursor-pointer place-items-center rounded-full border border-accent text-accent disabled:cursor-default disabled:opacity-40";

function findProductSelection(products, productId, cakeType) {
  const normalize = (value) =>
    String(value || "")
      .trim()
      .toLowerCase();
  const normalizedType = normalize(cakeType);

  if (normalizedType) {
    for (
      let productIndex = 0;
      productIndex < products.length;
      productIndex += 1
    ) {
      const sizeIndex = (products[productIndex].sizes || []).findIndex(
        (size) => normalize(size.label) === normalizedType,
      );
      if (sizeIndex !== -1) return { productIndex, sizeIndex };
    }
  }

  const productIndex = products.findIndex(
    (product) =>
      String(product.id) === String(productId) ||
      normalize(product.name) === normalize(productId),
  );
  return productIndex === -1 ? null : { productIndex, sizeIndex: 0 };
}

export default function ChooseCake() {
  const { order, update, product, size, products, loadingCatalog } = useOrder();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const jenis = params.get("jenis");
  const cakeType = params.get("tipe");
  const ref = params.get("ref");
  const referenceImage = params.get("foto");
  const referenceSource = params.get("source");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const perPage = isMobile ? 5 : 8;
  const pageCount = Math.ceil(products.length / perPage);
  const [page, setPage] = useState(null);
  const selection = findProductSelection(
    products,
    jenis || order.productId,
    cakeType,
  );
  const initialPage = Math.floor((selection?.productIndex ?? 0) / perPage);
  const safePage = Math.min(page ?? initialPage, pageCount - 1);

  useEffect(() => {
    if (loadingCatalog) return;

    const selection = findProductSelection(
      products,
      jenis || order.productId,
      cakeType,
    );
    if (selection) {
      const selectedProduct = products[selection.productIndex];
      update({
        productId: selectedProduct.id,
        sizeIndex: selection.sizeIndex,
        ...(ref ? { reference: ref } : {}),
        ...(referenceImage ? { referenceImage } : {}),
        ...(ref || referenceImage
          ? { referenceSource: referenceSource === "ai" ? "ai" : "external" }
          : {}),
      });
    } else if (ref) {
      update({
        reference: ref,
        ...(referenceImage ? { referenceImage } : {}),
        referenceSource: referenceSource === "ai" ? "ai" : "external",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jenis, cakeType, ref, referenceImage, referenceSource, loadingCatalog, products, perPage]);

  return (
    <PageShell crumbs={[["Custom Kue"]]} title="Pilih Jenis Cake dan Ukuran">
      <div
        data-pop
        style={{ "--pop-delay": "70ms" }}
        className="mb-4 lg:hidden"
      >
        <OrderSteps current={1} variant="mobile" />
      </div>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <section className="panel">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="title-panel">Pilih jenis cake favoritmu</h2>
              <div className="flex items-center gap-2 font-semibold">
                <button
                  type="button"
                  className={arrow}
                  disabled={safePage === 0}
                  onClick={() => setPage(safePage - 1)}
                  aria-label="Halaman sebelumnya"
                >
                  <ChevronLeft />
                </button>
                {safePage + 1} / {pageCount}
                <button
                  type="button"
                  className={arrow}
                  disabled={safePage === pageCount - 1}
                  onClick={() => setPage(safePage + 1)}
                  aria-label="Halaman berikutnya"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            {loadingCatalog ? (
              <SkeletonProductGrid />
            ) : (
            <ul className="grid gap-3 md:grid-cols-2">
              {products
                .slice(safePage * perPage, (safePage + 1) * perPage)
                .map((p, i) => (
                  <li
                    key={`${safePage}-${p.id}`}
                    data-pop
                    style={{ "--pop-delay": `${i * 55}ms` }}
                  >
                    <button
                      type="button"
                      aria-pressed={p.id === product?.id}
                      onClick={() => update({ productId: p.id, sizeIndex: 0 })}
                      className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left ${p.id === product.id ? "border-2 border-accent bg-surface" : "border-accent bg-white"}`}
                    >
                      <PriceRowContent product={p} />
                    </button>
                  </li>
                ))}
            </ul>
            )}
          </section>
          <fieldset className="panel" data-reveal>
            <legend className="sr-only">Pilih ukuran</legend>
            <h2 className="title-panel mb-4">Pilih ukuran</h2>
            {loadingCatalog ? (
              <div role="status" aria-label="Memuat ukuran kue" className="grid gap-3 md:grid-cols-2">
                {Array.from({ length: 4 }, (_, index) => (
                  <Skeleton key={index} className="h-[88px] w-full" />
                ))}
              </div>
            ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {(product?.sizes ?? []).map((s, i) => (
                <label
                  key={`${product?.id}-${s.label}-${i}`}
                  data-pop
                  style={{ "--pop-delay": `${i * 60}ms` }}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border border-accent p-4 ${s.label === size?.label ? "bg-surface" : "bg-white"}`}
                >
                  <input
                    type="radio"
                    name="size"
                    className="size-5 accent-accent"
                    checked={s.label === size?.label}
                    onChange={() => update({ sizeIndex: i })}
                  />
                  <span className="flex-1">
                    <span className="block text-base">{s.label}</span>
                    <span className="block text-xs text-accent">
                      {s.detail}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-xs text-accent">
                      Mulai dari
                    </span>
                    <span className="text-base font-extrabold">
                      {rupiah(s.price)}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            )}
          </fieldset>
          <div
            data-pop
            style={{ "--pop-delay": "140ms" }}
            className="flex justify-end"
          >
            <button
              type="button"
              className="btn-primary w-full md:w-auto"
              onClick={() =>
                navigate("/pesan/form", {
                  state: { preserveAiReference: referenceSource === "ai" },
                })
              }
            >
              Lanjut ke Form Pemesanan
            </button>
          </div>
        </div>
        <aside className="hidden lg:block lg:sticky lg:top-28">
          <div data-pop style={{ "--pop-delay": "120ms" }}>
            <OrderSteps current={1} />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
