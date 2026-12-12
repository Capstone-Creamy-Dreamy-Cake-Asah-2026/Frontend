import { useEffect, useMemo, useState } from "react";
import downArrow from "../assets/admin/down-arrow.svg";
import DropdownSelect from "../../src/components/DropdownSelect.jsx";
import { SkeletonGallery } from "../components/LoadingSkeleton.jsx";
import PageShell from "../../src/components/PageShell.jsx";
import WorkCard from "../../src/components/WorkCard.jsx";
import { fetchPortfolios } from "../services/portfolioService.js";
import { matchesCakeTypeFilter } from "../../src/utils/cakeType.js";

const sortOptions = [
  { value: "", label: "Urutkan berdasarkan" },
  { value: "newest", label: "Tanggal terbaru" },
  { value: "oldest", label: "Tanggal terlama" },
];

const cakeTypeOptions = [
  { label: "Semua jenis", value: "all" },
  { label: "Bento Cake", value: "bento" },
  { label: "Boucake", value: "boucake" },
  { label: "Cupcake", value: "cupcake" },
  { label: "Midi & Large", value: "midi_large" },
  { label: "Whole Cake", value: "whole" },
  { label: "2-Tier / Tingkat", value: "tier" },
  { label: "Custom Cake", value: "custom" },
  { label: "Jar & Cheese Cake", value: "dessert_cake" },
  { label: "Snack / Isi Pcs", value: "pcs" },
];

const selectWrap = "min-w-0 flex-1 lg:w-[172px] lg:flex-none xl:w-[228px]";
const selectButton =
  "flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-full bg-white py-3 pl-4 pr-3.5 text-xs text-accent outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm";

const ID_MONTH_MAP = {
  jan: 0,
  januari: 0,
  feb: 1,
  februari: 1,
  mar: 2,
  maret: 2,
  apr: 3,
  april: 3,
  mei: 4,
  jun: 5,
  juni: 5,
  jul: 6,
  juli: 6,
  agu: 7,
  agt: 7,
  agustus: 7,
  sep: 8,
  september: 8,
  okt: 9,
  oktober: 9,
  nov: 10,
  november: 10,
  des: 11,
  desember: 11,
};

function getWorkTimestamp(item) {
  const rawDate =
    item.completedAt ||
    item.completed_at ||
    item.orderDate ||
    item.order_date ||
    item.date ||
    item.createdAt ||
    item.created_at;

  if (rawDate) {
    const parsed = new Date(rawDate).getTime();
    if (!Number.isNaN(parsed)) return parsed;
  }

  const textSource = `${item.detail || ""} ${item.meta || ""}`;
  const match = textSource.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (match) {
    const day = Number(match[1]);
    const monthIndex = ID_MONTH_MAP[match[2].toLowerCase()];
    const year = Number(match[3]);
    if (monthIndex !== undefined) {
      return new Date(year, monthIndex, day).getTime();
    }
  }

  return 0;
}

export default function Gallery() {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("");
  const [type, setType] = useState("all");

  useEffect(() => {
    let isMounted = true;

    async function loadPortfolios() {
      try {
        setLoading(true);
        const data = await fetchPortfolios();
        if (isMounted) {
          setWorks(Array.isArray(data) ? data : []);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || "Gagal memuat galeri karya.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadPortfolios();
    return () => {
      isMounted = false;
    };
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sortVal = typeof sort === "object" ? sort?.value : sort;

    const filtered = works.filter((w) => {
      const searchableText = [
        w.name,
        w.title,
        w.type,
        w.category,
        w.meta,
        w.detail,
      ]
        .filter(Boolean)
        .join(" ");

      const matchQuery = !q || searchableText.toLowerCase().includes(q);
      const matchType = matchesCakeTypeFilter(searchableText, type);

      return matchQuery && matchType;
    });

    if (sortVal === "newest") {
      return [...filtered].sort(
        (a, b) => getWorkTimestamp(b) - getWorkTimestamp(a),
      );
    }

    if (sortVal === "oldest") {
      return [...filtered].sort(
        (a, b) => getWorkTimestamp(a) - getWorkTimestamp(b),
      );
    }

    return filtered;
  }, [works, query, sort, type]);

  return (
    <PageShell crumbs={[["Galeri Karya"]]}>
      <h1 className="title-page">Galeri Karya</h1>
      <p className="mb-5 text-accent md:text-xl">
        Setiap kue punya cerita. Temukan inspirasi untuk momen manismu di sini.
      </p>
      <div className="flex flex-col gap-3 rounded-3xl bg-primary p-3 lg:flex-row lg:rounded-full lg:p-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama, warna, atau tema favorit…"
          aria-label="Cari karya"
          className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 outline-none placeholder:text-accent focus:ring-2 focus:ring-accent"
        />
        <div className="flex min-w-0 flex-col gap-2.5 min-[380px]:flex-row sm:gap-3">
          <DropdownSelect
            label="Urutkan"
            value={sort}
            options={sortOptions}
            onChange={setSort}
            wrapperClassName={selectWrap}
            buttonClassName={selectButton}
            menuClassName="border-accent/40"
            renderIcon={(open) => (
              <img
                alt=""
                src={downArrow}
                className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
              />
            )}
          />
          <DropdownSelect
            label="Filter jenis kue"
            value={type}
            options={cakeTypeOptions}
            onChange={setType}
            wrapperClassName={selectWrap}
            buttonClassName={selectButton}
            menuClassName="border-accent/40"
            renderIcon={(open) => (
              <img
                alt=""
                src={downArrow}
                className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
              />
            )}
          />
        </div>
      </div>

      {loading ? (
        <div className="mt-6">
          <SkeletonGallery />
        </div>
      ) : error ? (
        <p className="panel mt-6 text-center text-red-600">{error}</p>
      ) : (
        <>
          <p className="my-3 text-right text-xs text-accent md:text-sm">
            {shown.length} dari {works.length} kue ditampilkan
          </p>
          {shown.length ? (
            <ul
              data-reveal
              className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4"
            >
              {shown.map((w, i) => (
                <li
                  key={w.id}
                  data-pop
                  style={{ "--pop-delay": `${(i % 8) * 65}ms` }}
                >
                  <WorkCard work={w} className="h-full" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="panel text-center">
              Belum ada kue yang cocok. Coba kata kunci lain.
            </p>
          )}
        </>
      )}
    </PageShell>
  );
}
