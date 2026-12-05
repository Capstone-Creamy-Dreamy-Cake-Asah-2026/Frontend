import { useId, useRef, useState } from 'react';
import ikonPlus from '../../assets/admin/ikon-plus.svg';
import ikonUpload from '../../assets/admin/ikon-upload.svg';
import { formDefaults, initialPhotos } from '../../data/adminPortofolio';
import { formatRupiah, parseRupiah } from '../../utils/formatRupiah';

const inputClass =
  'h-[46px] w-full rounded-full border border-primary bg-surface px-[13px] text-sm leading-[1.45] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function Field({ label, children }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold leading-[1.45] text-primary">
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

export default function WorkUploadForm({ onSubmit }) {
  const [values, setValues] = useState(formDefaults);
  const [photos, setPhotos] = useState(initialPhotos);
  const fileInputRef = useRef(null);
  const replaceTargetRef = useRef(null);

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  // `id` = foto yang diganti; `null` = tambah foto baru.
  const openFilePicker = (id) => {
    replaceTargetRef.current = id;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const target = replaceTargetRef.current;
    const sizeLabel = `${(file.size / 1048576).toFixed(1).replace('.', ',')} MB`;
    const photo = {
      id: `${Date.now()}-${file.name}`,
      name: file.name,
      meta: `Foto referensi tersimpan · ${sizeLabel}`,
      src: URL.createObjectURL(file),
    };

    setPhotos((current) =>
      target ? current.map((item) => (item.id === target ? photo : item)) : [...current, photo],
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ ...values, photo: photos[0] });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-primary bg-white p-4"
    >
      <div className="leading-[1.45] text-primary">
        <h2 className="font-display text-[34px]">Unggah karya baru</h2>
        <p className="text-[13px]">Foto &amp; informasi tampil di portofolio pelanggan.</p>
      </div>

      <div className="flex flex-col gap-2">
        {photos.map((photo) => (
          <div key={photo.id} className="rounded-xl border border-primary bg-surface p-4">
            <div className="flex items-center gap-4">
              <div className="size-20 shrink-0 overflow-hidden rounded-2xl">
                <img src={photo.src} alt={`Pratinjau ${photo.name}`} className="size-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 text-primary">
                <p className="break-words text-base font-bold leading-6">{photo.name}</p>
                <p className="text-[13px] leading-5">{photo.meta}</p>
              </div>
              <button
                type="button"
                onClick={() => openFilePicker(photo.id)}
                className="cursor-pointer whitespace-nowrap p-2.5 text-center text-[13px] font-bold leading-5 text-accent focus-visible:outline-2 focus-visible:outline-primary"
              >
                Ganti foto
              </button>
            </div>
          </div>
        ))}

        <div>
          <button
            type="button"
            onClick={() => openFilePicker(null)}
            className="flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-accent bg-white px-3.5 py-2.5 text-sm font-bold leading-5 text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <img alt="" src={ikonPlus} className="size-5 shrink-0" />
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

      <button
        type="submit"
        className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5 text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img alt="" src={ikonUpload} className="size-5 shrink-0" />
        <span className="whitespace-nowrap">Unggah &amp; terbitkan karya</span>
      </button>
    </form>
  );
}
