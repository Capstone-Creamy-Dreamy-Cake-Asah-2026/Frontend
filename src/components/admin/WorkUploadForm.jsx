import { useId, useRef, useState } from 'react';
import ikonPlus from '../../assets/admin/ikon-plus.svg';
import ikonUpload from '../../assets/admin/ikon-upload.svg';
import { formDefaults, initialPhotos } from '../../data/adminPortofolio';
import { formatRupiah, parseRupiah } from '../../utils/formatRupiah';

// Mobile: kotak putih bersudut 12. Desktop: pil abu muda.
const inputClass =
  'w-full rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[46px] lg:rounded-full lg:bg-surface lg:px-[13px] lg:py-0 lg:leading-[1.45]';

function Field({ label, desktopOnly = false, children }) {
  const id = useId();

  return (
    <div className={`flex-col gap-1.5 lg:flex lg:gap-2 ${desktopOnly ? 'hidden' : 'flex'}`}>
      <label htmlFor={id} className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]">
        {label}
      </label>
      {children(id)}
    </div>
  );
}

// Base Cake dan Rasa hanya ada di desain desktop.
const textFields = [
  { name: 'title', label: 'Judul karya', required: true },
  { name: 'category', label: 'Kategori / tema' },
  { name: 'baseCake', label: 'Base Cake', desktopOnly: true },
  { name: 'flavor', label: 'Rasa', desktopOnly: true },
  { name: 'finishedDate', label: 'Tanggal pesanan selesai' },
];

const visibilityChoices = [
  { value: 'terbit', label: 'Terbit' },
  { value: 'draf', label: 'Draf' },
];

export default function WorkUploadForm({ onSubmit }) {
  const [values, setValues] = useState(formDefaults);
  const [photos, setPhotos] = useState(initialPhotos);
  const [visibility, setVisibility] = useState('terbit');
  const fileInputRef = useRef(null);
  const replaceTargetRef = useRef(null);
  const visibilityLabelId = useId();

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
    const photo = {
      id: `${Date.now()}-${file.name}`,
      name: file.name,
      size: `${(file.size / 1048576).toFixed(1).replace('.', ',')} MB`,
      src: URL.createObjectURL(file),
    };

    setPhotos((current) =>
      target ? current.map((item) => (item.id === target ? photo : item)) : [...current, photo],
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ ...values, visibility, photo: photos[0] });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:gap-4 lg:p-4"
    >
      <div className="flex flex-col gap-2.5 leading-[normal] text-primary lg:block lg:leading-[1.45]">
        <h2 className="font-display text-2xl lg:text-[34px]">Unggah karya baru</h2>
        <p className="text-xs lg:text-[13px]">Foto &amp; informasi tampil di portofolio pelanggan.</p>
      </div>

      <div className="admin-stagger flex flex-col gap-2.5 lg:gap-2">
        {photos.map((photo) => (
          <div key={photo.id} className="rounded-xl border border-primary bg-surface p-2.5 lg:p-4">
            <div className="flex items-center gap-2.5 lg:gap-4">
              <div className="size-14 shrink-0 overflow-hidden rounded-xl lg:size-20 lg:rounded-2xl">
                <img src={photo.src} alt={`Pratinjau ${photo.name}`} className="size-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 leading-[normal] text-primary">
                <p className="break-words text-sm font-bold lg:text-base lg:leading-6">{photo.name}</p>
                <p className="mt-1 text-xs lg:mt-0 lg:text-[13px] lg:leading-5">
                  <span className="lg:hidden">
                    {photo.size} ·{' '}
                    <button
                      type="button"
                      onClick={() => openFilePicker(photo.id)}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      Ganti foto
                    </button>
                  </span>
                  <span className="hidden lg:inline">Foto referensi tersimpan · {photo.size}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => openFilePicker(photo.id)}
                className="hidden cursor-pointer whitespace-nowrap p-2.5 text-center text-[13px] font-bold leading-5 text-accent focus-visible:outline-2 focus-visible:outline-primary lg:block"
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
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:w-auto lg:gap-2.5 lg:border-accent lg:px-3.5 lg:py-2.5 lg:leading-5 lg:text-accent"
          >
            <span aria-hidden="true" className="lg:hidden">
              +
            </span>
            <img alt="" src={ikonPlus} className="hidden size-5 shrink-0 lg:block" />
            <span className="whitespace-nowrap">Tambah foto lain</span>
          </button>
        </div>

        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      </div>

      {textFields.map(({ name, label, required, desktopOnly }) => (
        <Field key={name} label={label} desktopOnly={desktopOnly}>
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

      <div className="flex flex-col gap-2.5 lg:hidden">
        <p id={visibilityLabelId} className="text-sm font-bold leading-[normal] text-primary">
          Visibilitas portofolio
        </p>
        <div
          role="radiogroup"
          aria-labelledby={visibilityLabelId}
          className="flex rounded-full border border-primary p-1.5"
        >
          {visibilityChoices.map(({ value, label }) => (
            <label key={value} className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value={value}
                checked={visibility === value}
                onChange={() => setVisibility(value)}
                className="peer sr-only"
              />
              <span className="flex justify-center rounded-full py-2.5 text-sm font-bold leading-[normal] text-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-primary bg-primary px-6 py-[13px] text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[46px] lg:border-2 lg:px-5 lg:py-0"
      >
        <img alt="" src={ikonUpload} className="hidden size-5 shrink-0 lg:block" />
        <span className="whitespace-nowrap">Unggah &amp; terbitkan karya</span>
      </button>
    </form>
  );
}