import { useId, useRef, useState } from 'react';
import ikonPlus from '../../assets/admin/ikon-plus.svg';
import ikonUpload from '../../assets/admin/ikon-upload.svg';
import { formDefaults, initialPhotos } from '../../data/adminPortofolio';
import { formatRupiah, parseRupiah } from '../../utils/formatRupiah';

const inputClass =
  'w-full rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[44px] lg:rounded-full lg:bg-surface lg:px-3.5 lg:py-0 lg:leading-[1.45]';

function Field({ label, children }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]">
        {label}
      </label>
      {children(id)}
    </div>
  );
}

const textFields = [
  { name: 'title', label: 'Judul karya', required: true },
  { name: 'category', label: 'Kategori / tema' },
  { name: 'baseCake', label: 'Base Cake' },
  { name: 'flavor', label: 'Rasa' },
  { name: 'finishedDate', label: 'Tanggal pesanan selesai' },
];

function buildInitialValues(initialData) {
  if (!initialData) return formDefaults;
  const [parsedBase = '', parsedDate = ''] = String(initialData.detail || '').split(' · ');
  return {
    ...formDefaults,
    title: initialData.title || '',
    category: initialData.category || '',
    baseCake: initialData.baseCake || parsedBase,
    flavor: initialData.flavor || '',
    finishedDate: initialData.finishedDate || parsedDate,
    price: initialData.price ?? formDefaults.price,
  };
}

function buildInitialPhotos(initialData) {
  if (!initialData?.image) return initialPhotos;
  return [
    {
      id: `existing-${initialData.id || 'photo'}`,
      name: `${initialData.title || 'foto-karya'}.jpg`,
      size: 'Tersimpan',
      src: initialData.image,
    },
  ];
}

export default function WorkUploadForm({ initialData = null, onSubmit, onCancel, onDelete }) {
  const isEditing = Boolean(initialData);

  const [values, setValues] = useState(() => buildInitialValues(initialData));
  const [photos, setPhotos] = useState(() => buildInitialPhotos(initialData));
  const fileInputRef = useRef(null);
  const replaceTargetRef = useRef(null);

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  const openFilePicker = (id) => {
    replaceTargetRef.current = id;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const target = replaceTargetRef.current;
    const photo = {
      id: `${Date.now()}-${file.name}`,
      name: file.name,
      size: `${(file.size / 1048576).toFixed(1).replace('.', ',')} MB`,
      src: URL.createObjectURL(file),
      file,
    };

    setPhotos((current) =>
      target ? current.map((item) => (item.id === target ? photo : item)) : [...current, photo],
    );
  };

  const handleRemovePhoto = (id) => {
    setPhotos((current) => current.filter((item) => item.id !== id));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ ...values, photo: photos[0], photos });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col rounded-2xl border border-primary bg-white px-[15px] py-4 lg:max-h-[calc(100dvh-10.5rem)] lg:overflow-hidden lg:p-4"
    >
      {/* Header tetap di atas card */}
      <div className="flex shrink-0 items-start justify-between gap-2 pb-3 leading-[normal] text-primary lg:border-b lg:border-blush/70 lg:leading-[1.45]">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl lg:text-[30px]">
            {isEditing ? 'Edit karya' : 'Unggah karya baru'}
          </h2>
          <p className="mt-0.5 text-xs lg:text-[13px]">
            {isEditing
              ? 'Perbarui detail kue, foto, atau harga realisasi pada portofolio.'
              : 'Foto & informasi tampil di portofolio pelanggan.'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {isEditing && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(initialData)}
              title="Hapus karya"
              aria-label={`Hapus karya ${initialData?.title || ''}`}
              className="grid size-8 cursor-pointer place-items-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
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
              onClick={onCancel}
              aria-label="Tutup form"
              className="grid size-8 cursor-pointer place-items-center rounded-full bg-surface text-base font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Area isi form yang bisa di-scroll DI DALAM card putih */}
      <div className="flex flex-col gap-3 py-3 lg:min-h-0 lg:flex-1 lg:gap-3.5 lg:overflow-y-auto lg:pr-1.5">
        <div className="admin-stagger flex flex-col gap-2.5 lg:gap-2">
          {photos.map((photo) => (
            <div key={photo.id} className="rounded-xl border border-primary bg-surface p-2.5 lg:p-3">
              <div className="flex items-center gap-2.5 lg:gap-3">
                <div className="size-14 shrink-0 overflow-hidden rounded-xl lg:size-14 lg:rounded-xl">
                  <img src={photo.src} alt={`Pratinjau ${photo.name}`} className="size-full object-cover" />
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
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:w-auto lg:gap-2 lg:border-accent lg:px-3.5 lg:py-2 lg:leading-5 lg:text-accent"
            >
              <span aria-hidden="true" className="lg:hidden">
                +
              </span>
              <img alt="" src={ikonPlus} className="hidden size-4 shrink-0 lg:block" />
              <span className="whitespace-nowrap">Tambah foto lain</span>
            </button>
          </div>

          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </div>

        {textFields.map(({ name, label, required }) => (
          <Field key={name} label={label}>
            {(id) => (
              <input
                id={id}
                type="text"
                required={required}
                value={values[name]}
                onChange={(event) => setField(name, event.target.value)}
                className={inputClass}
              />
            )}
          </Field>
        ))}

        <Field label="Harga realisasi pesanan">
          {(id) => (
            <input
              id={id}
              type="text"
              inputMode="numeric"
              value={formatRupiah(values.price)}
              onChange={(event) => setField('price', parseRupiah(event.target.value))}
              className={inputClass}
            />
          )}
        </Field>
      </div>

      {/* Footer tombol simpan tetap di bawah card */}
      <div className="shrink-0 pt-3 lg:border-t lg:border-blush/70">
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5 py-3 text-sm font-bold leading-[normal] text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img alt="" src={ikonUpload} className="size-4 shrink-0" />
          <span className="whitespace-nowrap">
            {isEditing ? 'Simpan perubahan' : 'Unggah & terbitkan karya'}
          </span>
        </button>
      </div>
    </form>
  );
}