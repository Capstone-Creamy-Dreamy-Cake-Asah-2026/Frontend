import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import FilterSelect from '../../components/admin/FilterSelect';
import Notice from '../../components/admin/Notice';
import Pagination from '../../components/admin/Pagination';
import SearchInput from '../../components/admin/SearchInput';
import WorkCard from '../../components/admin/WorkCard';
import WorkUploadForm from '../../components/admin/WorkUploadForm';
import { cakeTypeOptions } from '../../data/adminDashboard';
import { PAGE_COUNT, PAGE_SIZE, sortOptions, TOTAL_WORKS, works } from '../../data/adminPortofolio';

const FOOTER_TEXT = 'Creamy Dreamy Cake\u00A0\u00A0•\u00A0\u00A0Admin workspace\u00A0\u00A0•\u00A0\u00A0Data simulasi';

export default function AdminPortofolio({ onNavigate, onLogout, animateSidebar }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(sortOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [page, setPage] = useState(1);
  const [addedWorks, setAddedWorks] = useState([]);
  const [announcement, setAnnouncement] = useState('');

  const visibleWorks = [...addedWorks, ...works].slice(0, PAGE_SIZE);

  const handleUpload = ({ title, baseCake, finishedDate, photo }) => {
    const work = {
      id: `karya-baru-${Date.now()}`,
      title,
      detail: [baseCake, finishedDate].filter(Boolean).join(' · '),
      image: photo.src,
    };
    setAddedWorks((current) => [work, ...current]);
    setPage(1);
    setAnnouncement(`Karya "${title}" ditambahkan ke portofolio.`);
  };

  return (
    <AdminLayout activeKey="galeri" onNavigate={onNavigate} onLogout={onLogout} animateSidebar={animateSidebar} footerText={FOOTER_TEXT}>
      <div className="min-w-0 max-w-[1063px]">
        <h1 className="font-display text-[32px] leading-tight text-primary sm:text-4xl lg:text-5xl lg:leading-[1.45]">
          Portofolio karya studio
        </h1>
        <p className="mt-2 text-sm leading-[1.45] text-primary sm:text-[15px] lg:mt-0">
          Dokumentasikan pesanan custom yang sudah selesai beserta harga realisasinya untuk inspirasi pelanggan.
        </p>

        <div className="mt-5 grid min-w-0 grid-cols-1 items-start gap-x-[23px] gap-y-5 sm:mt-[27px] lg:grid-cols-[minmax(0,1fr)_minmax(340px,416px)]">
          <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-accent p-4">
            <SearchInput
              label="Cari karya"
              placeholder="Cari nomor pesanan, nama, atau tema..."
              value={query}
              onChange={setQuery}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FilterSelect label="Urutkan karya" value={sort} options={sortOptions} onChange={setSort} className="w-full" />
              <FilterSelect
                label="Jenis kue"
                value={cakeType}
                options={cakeTypeOptions}
                onChange={setCakeType}
                className="w-full"
              />
            </div>

            <ul className="admin-stagger grid min-w-0 gap-4 sm:grid-cols-2">
              {visibleWorks.map(({ id, ...work }) => (
                <WorkCard key={id} {...work} />
              ))}
            </ul>

            <Pagination
              page={page}
              pageSize={PAGE_SIZE}
              total={TOTAL_WORKS + addedWorks.length}
              pageCount={PAGE_COUNT}
              itemLabel="karya"
              onPageChange={setPage}
            />
          </section>

          <div className="flex min-w-0 flex-col gap-5">
            <WorkUploadForm onSubmit={handleUpload} />
            <Notice>Publikasikan hanya foto yang sudah mendapat izin pelanggan. Harga ini adalah riwayat pesanan.</Notice>
          </div>
        </div>

        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
    </AdminLayout>
  );
}
