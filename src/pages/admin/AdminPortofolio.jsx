import { useCallback, useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import FilterSelect from "../../components/admin/FilterSelect";
import Notice from "../../components/admin/Notice";
import Pagination from "../../components/admin/Pagination";
import SearchInput from "../../components/admin/SearchInput";
import WorkCard from "../../components/admin/WorkCard";
import WorkUploadForm from "../../components/admin/WorkUploadForm";
import { cakeTypeOptions } from "../../data/adminDashboard";
import { PAGE_SIZE, sortOptions } from "../../data/adminPortofolio";
import {
  createPortfolioApi,
  deletePortfolioApi,
  fetchPortfolioOptions,
  fetchPortfolios,
  updatePortfolioApi,
} from "../../services/portfolioApi";

const FOOTER_TEXT =
  "Creamy Dreamy Cake\u00A0\u00A0•\u00A0\u00A0Admin workspace";

export default function AdminPortofolio({ onNavigate, onLogout }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(sortOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [page, setPage] = useState(1);

  const [workList, setWorkList] = useState([]);
  const [formOptions, setFormOptions] = useState({
    categories: [],
    products: [],
    variants: [],
    customizationOptions: [],
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingWork, setEditingWork] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [announcement, setAnnouncement] = useState("");

  const categories = formOptions.categories || [];

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const [portfolioResult, optionsResult] = await Promise.allSettled([
        fetchPortfolios(),
        fetchPortfolioOptions(),
      ]);

      if (portfolioResult.status === "fulfilled") {
        setWorkList(portfolioResult.value);
      } else {
        setErrorMsg(
          portfolioResult.reason?.message || "Gagal memuat data portofolio."
        );
      }

      if (optionsResult.status === "fulfilled" && optionsResult.value) {
        setFormOptions({
          categories: optionsResult.value.categories || [],
          products: optionsResult.value.products || [],
          variants: optionsResult.value.variants || [],
          customizationOptions: optionsResult.value.customizationOptions || [],
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const closeDrawer = () => {
    if (submitting) return;
    setDrawerOpen(false);
    setEditingWork(null);
    setErrorMsg("");
  };

  useEffect(() => {
    if (!drawerOpen && !pendingDelete) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (pendingDelete && !submitting) {
          setPendingDelete(null);
        } else if (!pendingDelete) {
          closeDrawer();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, pendingDelete, submitting]);

  const openCreateDrawer = () => {
    setErrorMsg("");
    setEditingWork(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (work) => {
    setErrorMsg("");
    setEditingWork(work);
    setDrawerOpen(true);
  };

  const filterCakeOptions = useMemo(() => {
    if (categories.length === 0) return cakeTypeOptions;
    const names = categories
      .map((c) => c.name || c.title)
      .filter(Boolean);
    return [cakeTypeOptions[0], ...Array.from(new Set(names))];
  }, [categories]);

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const isAllTypes = cakeType === filterCakeOptions[0];

    const filtered = workList.filter((item) => {
      const matchQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.detail?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);

      const matchedCatObj = categories.find(
        (c) => (c.name || c.title)?.toLowerCase() === cakeType.toLowerCase()
      );

      const matchType =
        isAllTypes ||
        (matchedCatObj && String(item.categoryId) === String(matchedCatObj.id)) ||
        item.category?.toLowerCase().includes(cakeType.toLowerCase()) ||
        item.detail?.toLowerCase().includes(cakeType.toLowerCase());

      return matchQuery && matchType;
    });

    if (sort === "Terlama") return [...filtered].reverse();
    if (sort === "A - Z") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    return filtered;
  }, [workList, query, cakeType, sort, filterCakeOptions, categories]);

  const pageCount = Math.max(1, Math.ceil(filteredWorks.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleWorks = filteredWorks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSaveWork = async (formData) => {
    try {
      setSubmitting(true);
      setErrorMsg("");

      if (editingWork) {
        await updatePortfolioApi(editingWork.id, formData);
        setAnnouncement(`Perubahan pada karya "${formData.title}" disimpan.`);
      } else {
        await createPortfolioApi(formData);
        setPage(1);
        setAnnouncement(`Karya "${formData.title}" ditambahkan ke portofolio.`);
      }

      await loadData();
      setDrawerOpen(false);
      setEditingWork(null);
    } catch (err) {
      setErrorMsg(err.message || "Gagal menyimpan karya.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteWork = (work) => {
    setPendingDelete(work);
  };

  const confirmDeleteWork = async () => {
    if (!pendingDelete || submitting) return;
    const work = pendingDelete;

    try {
      setSubmitting(true);
      setErrorMsg("");
      await deletePortfolioApi(work.id);
      await loadData();
      if (editingWork?.id === work.id) {
        setDrawerOpen(false);
        setEditingWork(null);
      }
      setAnnouncement(`Karya "${work.title}" dihapus dari portofolio.`);
      setPendingDelete(null);
    } catch (err) {
      setErrorMsg(err.message || "Gagal menghapus karya.");
      setPendingDelete(null);
    } finally {
      setSubmitting(false);
    }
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
                options={filterCakeOptions}
                onChange={(val) => {
                  setCakeType(val);
                  setPage(1);
                }}
                className="w-full min-w-0"
              />
            </div>

            {errorMsg && !drawerOpen && (
              <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                {errorMsg}
              </div>
            )}

            {loading ? (
              <div className="rounded-2xl bg-white/95 px-6 py-12 text-center">
                <p className="text-sm font-bold text-primary">
                  Memuat portofolio karya...
                </p>
              </div>
            ) : visibleWorks.length > 0 ? (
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
                <p className="text-lg font-bold text-primary">
                  {workList.length === 0
                    ? "Belum ada karya"
                    : "Karya tidak ditemukan"}
                </p>
                <p className="mt-1 text-xs text-accent">
                  {workList.length === 0
                    ? 'Klik tombol "+ Tambah Karya" untuk mengunggah karya pertama.'
                    : "Coba ubah kata kunci pencarian atau pilih jenis kue lain."}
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
                  formOptions={formOptions}
                  submitting={submitting}
                  errorMessage={errorMsg}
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

      {pendingDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget && !submitting) {
              setPendingDelete(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-work-title"
            aria-describedby="delete-work-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <h2 id="delete-work-title" className="font-display text-2xl text-primary">
              Hapus karya?
            </h2>
            <p id="delete-work-description" className="mt-2 text-sm text-primary">
              Yakin ingin menghapus “{pendingDelete.title}” dari portofolio? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                autoFocus
                disabled={submitting}
                onClick={() => setPendingDelete(null)}
                className="cursor-pointer rounded-full border border-primary px-5 py-2.5 text-sm font-bold text-primary transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={confirmDeleteWork}
                className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                {submitting ? "Menghapus..." : "Ya, hapus"}
              </button>
            </div>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}