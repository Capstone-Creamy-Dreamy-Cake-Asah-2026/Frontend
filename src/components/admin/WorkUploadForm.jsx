import { useEffect, useId, useMemo, useRef, useState } from "react";
import ikonPlus from "../../assets/admin/ikon-plus.svg";
import ikonUpload from "../../assets/admin/ikon-upload.svg";
import { formatRupiah, parseRupiah } from "../../utils/formatRupiah";
import { X } from "lucide-react";

const inputClass =
  "min-w-0 max-w-full w-full rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[44px] lg:rounded-full lg:bg-surface lg:px-3.5 lg:py-0 lg:leading-[1.45]";

const MAX_PHOTOS = 5;

const FALLBACK_BASE_OPTIONS = [
  "Chocolate",
  "Vanilla",
  "Red Velvet",
  "Matcha",
  "Mocca",
  "Cheese",
];

const FALLBACK_FLAVOR_OPTIONS = [
  "Cookies n Cream",
  "Strawberry Cream",
  "Chocolate Ganache",
  "Tiramisu",
  "Lotus Biscoff",
  "Blueberry Cream",
];

function withCurrentOption(options, currentValue) {
  if (!currentValue || options.includes(currentValue)) return options;
  return [currentValue, ...options];
}

function Field({ label, children }) {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]"
      >
        {label}
      </label>
      {children(id)}
    </div>
  );
}

function SelectField({
  label,
  value,
  options = [],
  onChange,
  placeholder = "Pilih opsi",
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === "string" ? { value: opt, label: opt } : opt,
      ),
    [options],
  );

  const selectedOption = normalizedOptions.find(
    (opt) => String(opt.value) === String(value),
  );

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-primary bg-white px-4 py-[13px] text-left text-sm leading-[normal] text-primary transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[44px] lg:rounded-full lg:bg-surface lg:px-4 lg:py-0 lg:leading-[1.45] ${
          open ? "ring-2 ring-primary/25" : ""
        }`}
      >
        <span
          className={`truncate ${selectedOption ? "text-primary" : "text-primary/50"}`}
        >
          {selectedOption?.label || placeholder}
        </span>

        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 text-primary transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="M3.2 5.5L8 11.5L12.8 5.5H3.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-30 max-h-48 overflow-y-auto rounded-2xl border border-primary bg-white p-1.5 shadow-lg"
        >
          {normalizedOptions.map((opt) => {
            const isSelected = String(opt.value) === String(value);
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm transition ${
                    isSelected
                      ? "border border-primary/25 bg-surface font-medium text-primary"
                      : "text-primary hover:bg-surface/60"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="ml-2 text-xs text-primary"
                    >
                      ›
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function buildInitialValues(initialData, formOptions) {
  const categories = formOptions?.categories || [];
  const products = formOptions?.products || [];
  const variants = formOptions?.variants || [];
  const customOptions = formOptions?.customizationOptions || [];

  const defaultCategoryId = categories[0]?.id || "";

  // Saat mode Tambah Baru (!initialData), biarkan kosong agar placeholder tampil
  if (!initialData) {
    return {
      title: "",
      productId: "",
      categoryId: defaultCategoryId,
      category: "",
      baseCake: "",
      flavor: "",
      finishedDate: new Date().toISOString().slice(0, 10),
      price: 0,
    };
  }

  // Mode Edit: cocokan data lama dari database
  let initialProduct = null;
  if (initialData?.category && variants.length > 0 && products.length > 0) {
    const matchedVariant = variants.find(
      (v) =>
        v.variant_name?.toLowerCase() === initialData.category.toLowerCase(),
    );
    if (matchedVariant) {
      initialProduct =
        products.find(
          (p) => String(p.id) === String(matchedVariant.product_id),
        ) || null;
    }
  }

  const firstBase = customOptions.find((o) =>
    /base|sponge|cake/i.test(o.option_group || ""),
  );
  const firstFlavor = customOptions.find((o) =>
    /flavor|rasa|filling/i.test(o.option_group || ""),
  );

  return {
    title: initialData.title || "",
    productId: initialProduct?.id || "",
    categoryId:
      initialData.categoryId ||
      initialProduct?.category_id ||
      defaultCategoryId,
    category: initialData.category || "",
    baseCake: initialData.baseCake || firstBase?.name || "",
    flavor: initialData.flavor || firstFlavor?.name || "",
    finishedDate:
      initialData.finishedDate || new Date().toISOString().slice(0, 10),
    price: initialData.price ?? 0,
  };
}

function buildInitialPhotos(initialData) {
  if (!initialData) return [];
  const urls = initialData.images?.length
    ? initialData.images
    : initialData.image
      ? [initialData.image]
      : [];

  return urls.slice(0, MAX_PHOTOS).map((src, idx) => ({
    id: `existing-${initialData.id || "photo"}-${idx}`,
    name: `${initialData.title || "foto-karya"}-${idx + 1}.jpg`,
    size: "Tersimpan",
    src,
  }));
}

export default function WorkUploadForm({
  initialData = null,
  formOptions = {
    categories: [],
    products: [],
    variants: [],
    customizationOptions: [],
  },
  submitting = false,
  errorMessage = "",
  onSubmit,
  onCancel,
  onDelete,
}) {
  const isEditing = Boolean(initialData);
  const categories = formOptions?.categories || [];
  const products = formOptions?.products || [];
  const variants = formOptions?.variants || [];
  const customOptions = formOptions?.customizationOptions || [];

  const [values, setValues] = useState(() =>
    buildInitialValues(initialData, formOptions),
  );
  const [photos, setPhotos] = useState(() => buildInitialPhotos(initialData));
  const [localError, setLocalError] = useState("");
  const fileInputRef = useRef(null);
  const replaceTargetRef = useRef(null);

  const effectiveProductId = values.productId || "";
  const selectedProduct = products.find(
    (p) => String(p.id) === String(effectiveProductId),
  );
  const effectiveCategoryId =
    selectedProduct?.category_id ||
    values.categoryId ||
    categories[0]?.id ||
    "";

  const setField = (name, value) =>
    setValues((current) => ({ ...current, [name]: value }));

  const productOptions = useMemo(
    () => products.map((prod) => ({ value: prod.id, label: prod.name })),
    [products],
  );

  const productVariants = useMemo(() => {
    if (!effectiveProductId) return variants;
    const filtered = variants.filter(
      (v) => String(v.product_id) === String(effectiveProductId),
    );
    return filtered.length > 0 ? filtered : variants;
  }, [variants, effectiveProductId]);

  const sizeOptions = useMemo(() => {
    const names = Array.from(
      new Set(productVariants.map((v) => v.variant_name).filter(Boolean)),
    );
    return withCurrentOption(names, values.category);
  }, [productVariants, values.category]);

  const baseOptions = useMemo(() => {
    const dbList = Array.from(
      new Set(
        customOptions
          .filter((o) => /base|sponge|cake/i.test(o.option_group || ""))
          .map((o) => o.name)
          .filter(Boolean),
      ),
    );
    const baseList = dbList.length > 0 ? dbList : FALLBACK_BASE_OPTIONS;
    return withCurrentOption(baseList, values.baseCake);
  }, [customOptions, values.baseCake]);

  const flavorOptions = useMemo(() => {
    const dbList = Array.from(
      new Set(
        customOptions
          .filter((o) => /flavor|rasa|filling/i.test(o.option_group || ""))
          .map((o) => o.name)
          .filter(Boolean),
      ),
    );
    const baseList = dbList.length > 0 ? dbList : FALLBACK_FLAVOR_OPTIONS;
    return withCurrentOption(baseList, values.flavor);
  }, [customOptions, values.flavor]);

  const openFilePicker = (id) => {
    replaceTargetRef.current = id;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setLocalError("");
    const target = replaceTargetRef.current;
    if (!target && photos.length >= MAX_PHOTOS) {
      setLocalError(`Maksimal ${MAX_PHOTOS} foto portofolio.`);
      return;
    }

    const photo = {
      id: `${Date.now()}-${file.name}`,
      name: file.name,
      size: `${(file.size / 1048576).toFixed(1).replace(".", ",")} MB`,
      src: URL.createObjectURL(file),
      file,
    };

    setPhotos((current) =>
      target
        ? current.map((item) => (item.id === target ? photo : item))
        : [...current, photo],
    );
  };

  const handleRemovePhoto = (id) => {
    setPhotos((current) => current.filter((item) => item.id !== id));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLocalError("");

    if (
      !isEditing &&
      photos.filter((p) => p.file instanceof File).length === 0
    ) {
      setLocalError("Minimal 1 foto portofolio wajib diunggah.");
      return;
    }

    if (photos.length > MAX_PHOTOS) {
      setLocalError(`Maksimal ${MAX_PHOTOS} foto portofolio.`);
      return;
    }

    if (!values.category) {
      setLocalError("Silakan pilih jenis cake dan ukurannya terlebih dahulu.");
      return;
    }

    if (!values.baseCake || !values.flavor) {
      setLocalError("Silakan pilih base cake dan rasa terlebih dahulu.");
      return;
    }

    onSubmit?.({
      ...values,
      categoryId: effectiveCategoryId,
      photo: photos[0],
      photos,
    });
  };

  const activeError = localError || errorMessage;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col rounded-2xl border border-primary bg-white px-[15px] py-4 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-hidden lg:p-4"
    >
      {/* Header tetap di atas card */}
      <div className="flex shrink-0 items-start justify-between gap-2 pb-3 leading-[normal] text-primary lg:border-b lg:border-blush/70 lg:leading-[1.45]">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl lg:text-[30px]">
            {isEditing ? "Edit karya" : "Unggah karya baru"}
          </h2>
          <p className="mt-0.5 text-xs lg:text-[13px]">
            {isEditing
              ? "Perbarui detail kue, foto, atau harga realisasi pada portofolio."
              : "Foto & informasi tampil di portofolio pelanggan."}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {isEditing && onDelete && (
            <button
              type="button"
              disabled={submitting}
              onClick={() => onDelete(initialData)}
              title="Hapus karya"
              aria-label={`Hapus karya ${initialData?.title || ""}`}
              className="grid size-8 cursor-pointer place-items-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </button>
          )}

          {onCancel && (
            <button
              type="button"
              disabled={submitting}
              onClick={onCancel}
              aria-label="Tutup form"
              className="grid size-8 cursor-pointer place-items-center rounded-full bg-surface text-base font-bold text-primary transition hover:bg-primary hover:text-white disabled:opacity-50"
            >
              <X />
            </button>
          )}
        </div>
      </div>

      {/* Area isi form yang bisa di-scroll DI DALAM card putih */}
      <div className="flex flex-col gap-3 py-3 lg:min-h-0 lg:flex-1 lg:gap-3.5 lg:overflow-y-auto lg:pr-1.5">
        {activeError && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
            {activeError}
          </div>
        )}

        <div className="admin-stagger flex flex-col gap-2.5 lg:gap-2">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="rounded-xl border border-primary bg-surface p-2.5 lg:p-3"
            >
              <div className="flex items-center gap-2.5 lg:gap-3">
                <div className="size-14 shrink-0 overflow-hidden rounded-xl lg:size-14 lg:rounded-xl">
                  <img
                    src={photo.src}
                    alt={`Pratinjau ${photo.name}`}
                    className="size-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 leading-[normal] text-primary">
                  <p className="truncate text-sm font-bold">{photo.name}</p>
                  <p className="mt-0.5 text-xs">{photo.size}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openFilePicker(photo.id)}
                    className="cursor-pointer whitespace-nowrap px-2 py-1.5 text-center text-xs font-bold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Ganti foto
                  </button>
                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(photo.id)}
                      title="Hapus foto"
                      aria-label={`Hapus foto ${photo.name}`}
                      className="grid size-8 cursor-pointer place-items-center rounded-full text-red-600 transition hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          <div>
            <button
              type="button"
              onClick={() => openFilePicker(null)}
              disabled={photos.length >= MAX_PHOTOS}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto lg:gap-2 lg:border-accent lg:px-3.5 lg:py-2 lg:leading-5 lg:text-accent"
            >
              <span aria-hidden="true" className="lg:hidden">
                +
              </span>
              <img
                alt=""
                src={ikonPlus}
                className="hidden size-4 shrink-0 lg:block"
              />
              <span className="whitespace-nowrap">
                {photos.length === 0
                  ? "Pilih foto karya"
                  : photos.length >= MAX_PHOTOS
                    ? `Maksimal ${MAX_PHOTOS} foto`
                    : "Tambah foto lain"}
              </span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <Field label="Judul karya">
          {(id) => (
            <input
              id={id}
              type="text"
              required
              maxLength={100}
              placeholder="Contoh: Vintage Strawberry"
              value={values.title}
              onChange={(event) => setField("title", event.target.value)}
              className={inputClass}
            />
          )}
        </Field>

        <SelectField
          label="Tipe cake"
          placeholder="Pilih jenis cake"
          value={effectiveProductId}
          options={productOptions}
          onChange={(nextProdId) => {
            const nextProd = products.find(
              (p) => String(p.id) === String(nextProdId),
            );
            const nextVars = variants.filter(
              (v) => String(v.product_id) === String(nextProdId),
            );
            const firstVar = nextVars[0];

            setValues((curr) => ({
              ...curr,
              productId: nextProdId,
              categoryId: nextProd?.category_id || curr.categoryId,
              category: firstVar?.variant_name || nextProd?.name || "",
              price:
                !isEditing && firstVar?.base_price
                  ? Number(firstVar.base_price)
                  : curr.price,
            }));
          }}
        />

        <SelectField
          label="Jenis & ukuran"
          placeholder="Pilih jenis & ukuran"
          value={values.category}
          options={sizeOptions}
          onChange={(nextVariantName) => {
            const matchedVar = productVariants.find(
              (v) => v.variant_name === nextVariantName,
            );
            setValues((curr) => ({
              ...curr,
              category: nextVariantName,
              price:
                !isEditing && matchedVar?.base_price
                  ? Number(matchedVar.base_price)
                  : curr.price,
            }));
          }}
        />

        <SelectField
          label="Base Cake"
          placeholder="Pilih base cake"
          value={values.baseCake}
          options={baseOptions}
          onChange={(val) => setField("baseCake", val)}
        />

        <SelectField
          label="Rasa"
          placeholder="Pilih rasa"
          value={values.flavor}
          options={flavorOptions}
          onChange={(val) => setField("flavor", val)}
        />

        <Field label="Tanggal pesanan selesai">
          {(id) => (
            <div className="w-full min-w-0 max-w-full overflow-hidden">
              <input
                id={id}
                type="date"
                required
                value={values.finishedDate}
                onChange={(event) =>
                  setField("finishedDate", event.target.value)
                }
                className={`${inputClass} block`}
                style={{
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                  boxSizing: "border-box",
                }}
              />
            </div>
          )}
        </Field>

        <Field label="Harga realisasi pesanan">
          {(id) => (
            <input
              id={id}
              type="text"
              inputMode="numeric"
              required
              value={formatRupiah(values.price)}
              onChange={(event) =>
                setField("price", parseRupiah(event.target.value))
              }
              className={inputClass}
            />
          )}
        </Field>
      </div>

      {/* Footer tombol simpan tetap di bawah card */}
      <div className="shrink-0 pt-3 lg:border-t lg:border-blush/70">
        <button
          type="submit"
          disabled={submitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5 py-3 text-sm font-bold leading-[normal] text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <img alt="" src={ikonUpload} className="size-4 shrink-0" />
          <span className="whitespace-nowrap">
            {submitting
              ? "Menyimpan..."
              : isEditing
                ? "Simpan perubahan"
                : "Unggah & terbitkan karya"}
          </span>
        </button>
      </div>
    </form>
  );
}
