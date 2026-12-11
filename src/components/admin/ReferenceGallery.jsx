import eyeFilled from '../../assets/admin/eye-filled.svg';

export default function ReferenceGallery({ references }) {
  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:block lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:p-2.5 lg:text-xl">Referensi Desain</h2>

      {!references || references.length === 0 ? (
        <p className="text-xs text-primary lg:px-2.5 lg:text-sm">
          Belum ada foto referensi desain dari pelanggan.
        </p>
      ) : (
        <ul className="admin-stagger flex gap-2.5 lg:flex-wrap lg:gap-4">
          {references.map(({ id, src, alt }) => (
            <li
              key={id}
              className="aspect-square min-w-0 flex-1 overflow-hidden rounded-xl border-[3px] border-accent lg:aspect-auto lg:flex-none lg:overflow-visible lg:rounded-2xl lg:border lg:border-primary lg:bg-accent lg:p-2.5"
            >
              <div className="relative size-full overflow-hidden lg:size-[162px] lg:rounded-xl lg:border lg:border-primary">
                <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(225.7deg,rgba(67,41,31,0.2)_0%,rgba(67,41,31,0)_98.78%)]"
                />
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Lihat ${alt} ukuran penuh`}
                  className="absolute right-[7px] top-2 hidden rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:block"
                >
                  <img alt="" src={eyeFilled} className="size-[30px]" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}