import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import FilterSelect from "../../components/admin/FilterSelect";
import Notice from "../../components/admin/Notice";
import Pagination from "../../components/admin/Pagination";
import SearchInput from "../../components/admin/SearchInput";
import WorkCard from "../../components/admin/WorkCard";
import WorkUploadForm from "../../components/admin/WorkUploadForm";
import { cakeTypeOptions } from "../../data/adminDashboard";
import {
  PAGE_SIZE,
  sortOptions,
  works as initialWorks,
} from "../../data/adminPortofolio";

const FOOTER_TEXT =
  "Creamy Dreamy Cake\u00A0\u00A0•\u00A0\u00A0Admin workspace\u00A0\u00A0•\u00A0\u00A0Data simulasi";

export default function AdminPortofolio({ onNavigate, onLogout }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(sortOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [page, setPage] = useState(1);

  const [workList, setWorkList] = useState(initialWorks);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingWork, setEditingWork] = useState(null);
  const [announcement, setAnnouncement] = useState("");

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingWork(null);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const openCreateDrawer = () => {
    setEditingWork(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (work) => {
    setEditingWork(work);
    setDrawerOpen(true);
  };

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const isAllTypes = cakeType === cakeTypeOptions[0];

    const filtered = workList.filter((item) => {
      const matchQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.detail?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);

      const matchType =
        isAllTypes ||
        item.category?.toLowerCase() === cakeType.toLowerCase() ||
        item.detail?.toLowerCase().includes(cakeType.toLowerCase());

      return matchQuery && matchType;
    });

    if (sort === "Terlama") return [...filtered].reverse();
    if (sort === "A - Z") return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    return filtered;
  }, [workList, query, cakeType, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredWorks.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleWorks = filteredWorks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleSaveWork = (formData) => {
    const { title, baseCake, flavor, finishedDate, photo, category, price, visibility } = formData;
    const detailText = [baseCake, finishedDate].filter(Boolean).join(" · ");

    if (editingWork) {
      setWorkList((current) =>
        current.map((item) =>
          item.id === editingWork.id
            ? {
                ...item,
                title: title || item.title,
                detail: detailText || item.detail,
                category: category || item.category,
                baseCake: baseCake ?? item.baseCake,
                flavor: flavor ?? item.flavor,
                finishedDate: finishedDate ?? item.finishedDate,
                price: price ?? item.price,
                visibility: visibility || item.visibility,
                image: photo?.src || item.image,
              }
            : item,
        ),
      );
      setAnnouncement(`Perubahan pada karya "${title}" disimpan.`);
    } else {
      const newWork = {
        id: `karya-baru-${Date.now()}`,
        title,
        detail: detailText,
        category: category || (cakeType !== cakeTypeOptions[0] ? cakeType : "Custom Cake"),
        baseCake,
        flavor,
        finishedDate,
        price: price ?? null,
        visibility: visibility || "terbit",
        image: photo?.src || "/img/harga-cake.webp",
      };
      setWorkList((current) => [newWork, ...current]);
      setPage(1);
      setAnnouncement(`Karya "${title}" ditambahkan ke portofolio.`);
    }

    closeDrawer();
  };

  const handleDeleteWork = (work) => {
    const ok = window.confirm(`Hapus karya "${work.title}" dari portofolio?`);
    if (!ok) return;
    setWorkList((current) => current.filter((item) => item.id !== work.id));
    if (editingWork?.id === work.id) closeDrawer();
    setAnnouncement(`Karya "${work.title}" dihapus dari portofolio.`);
  };

  return (
    <AdminLayout
      activeKey="galeri"
      onNavigate={onNavigate}
      onLogout={onLogout}
      footerText={FOOTER_TEXT}
    >
      <div className="flex flex-col gap-5">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
              Portofolio Karya Studio
            </h1>
            <p className="mt-1 text-xs leading-[normal] text-primary lg:text-base lg:leading-[1.45]">
              Dokumentasikan pesanan custom yang sudah selesai beserta harga
              realisasinya untuk inspirasi pelanggan.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateDrawer}
            disabled={drawerOpen && !editingWork}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-75"
          >
            <span aria-hidden="true" className="text-base leading-none">+</span>
            <span>Tambah Karya</span>
          </button>
        </div>

        {/* Layout Utama + Panel Aside Geser */}
        <div className="flex flex-col items-start gap-5 lg:flex-row">
          {/* Kolom Galeri */}
          <section
            data-reveal
            className="flex w-full min-w-0 flex-1 flex-col gap-4 rounded-2xl bg-accent p-4 transition-all duration-300 lg:p-5"
          >
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[minmax(0,1fr)_200px_200px] md:gap-3">
              <div className="col-span-2 md:col-span-1">
                <SearchInput
                  label="Cari karya"
                  placeholder="Cari nomor pesanan, nama, atau tema..."
                  value={query}
                  onChange={(val) => {
                    setQuery(val);
                    setPage(1);
                  }}
                />
              </div>
              <FilterSelect
                label="Urutkan karya"
                value={sort}
                options={sortOptions}
                onChange={(val) => {
                  setSort(val);
                  setPage(1);
                }}
                className="w-full min-w-0"
              />
              <FilterSelect
                label="Jenis kue"
                value={cakeType}
                options={cakeTypeOptions}
                onChange={(val) => {
                  setCakeType(val);
                  setPage(1);
                }}
                className="w-full min-w-0"
              />
            </div>

            {visibleWorks.length > 0 ? (
              <ul
                className={`admin-stagger grid min-w-0 grid-cols-2 gap-3 lg:gap-4 ${
                  drawerOpen
                    ? "sm:grid-cols-2 xl:grid-cols-3"
                    : "sm:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {visibleWorks.map((work) => (
                  <WorkCard
                    key={work.id}
                    {...work}
                    onEdit={() => openEditDrawer(work)}
                    onDelete={() => handleDeleteWork(work)}
                  />
                ))}
              </ul>
            ) : (
              <div className="rounded-2xl bg-white/95 px-6 py-12 text-center">
                <p className="text-lg font-bold text-primary">Karya tidak ditemukan</p>
                <p className="mt-1 text-xs text-accent">
                  Coba ubah kata kunci pencarian atau pilih jenis kue lain.
                </p>
              </div>
            )}

            <Pagination
              page={safePage}
              pageSize={PAGE_SIZE}
              total={filteredWorks.length}
              pageCount={pageCount}
              itemLabel="karya"
              onPageChange={setPage}
            />
          </section>

          {/* Panel Aside Geser di Kanan */}
          <aside
            aria-label={editingWork ? "Edit karya portofolio" : "Unggah karya baru"}
            aria-hidden={!drawerOpen}
            className={`transition-all duration-300 ease-out ${
              drawerOpen
                ? "fixed inset-0 z-50 flex flex-col gap-4 overflow-y-auto bg-surface p-4 lg:sticky lg:top-6 lg:z-10 lg:w-[400px] lg:shrink-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:opacity-100"
                : "hidden lg:block lg:w-0 lg:overflow-hidden lg:opacity-0"
            }`}
          >
            {drawerOpen && (
              <>
                <WorkUploadForm
                  key={editingWork ? editingWork.id : "new-work"}
                  initialData={editingWork}
                  onSubmit={handleSaveWork}
                  onCancel={closeDrawer}
                  onDelete={handleDeleteWork}
                />

                <Notice>
                  Publikasikan hanya foto yang sudah mendapat izin pelanggan. Harga
                  ini adalah riwayat pesanan.
                </Notice>
              </>
            )}
          </aside>
        </div>

        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
    </AdminLayout>
  );
}