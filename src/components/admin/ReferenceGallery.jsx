import eyeFilled from '../../assets/admin/eye-filled.svg';

export default function ReferenceGallery({ references }) {
  return (
    <section className="rounded-2xl border border-primary bg-white p-4">
      <h2 className="p-2.5 text-xl font-bold leading-[normal] text-primary">Referensi Desain</h2>

      <ul className="flex flex-wrap gap-4">
        {references.map(({ id, src, alt }) => (
          <li key={id} className="rounded-2xl border border-primary bg-accent p-2.5">
            <div className="relative size-[162px] overflow-hidden rounded-xl border border-primary">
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
                className="absolute right-[7px] top-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <img alt="" src={eyeFilled} className="size-[30px]" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
