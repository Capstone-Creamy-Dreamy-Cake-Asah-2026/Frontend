import OrderSteps from "../components/OrderSteps.jsx";
import { PaidPaymentCard } from "../components/OrderStatusPanels.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import PageShell from "../components/PageShell.jsx";
import { useOrder } from "../context/order.js";

const EXTRA = 25000;

export default function OrderReady() {
  const { order, estimate } = useOrder();
  const received = order.status === "completed";

  const isCourier = order.method === "Kurir";
  const finalTotal = estimate + EXTRA;
  const pickupDate = order.date
    ? new Date(`${order.date}T00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  const pickupTime = order.time ? `${order.time.replace(":", ".")} WIB` : "";

  return (
    <PageShell
      crumbs={[["Pesan Kue", "/pesan"], ["Pesanan Siap"]]}
      title={
        received
          ? "Terima kasih sudah memesan!"
          : "Kue manismu sudah siap diterima!"
      }
    >
      <div
        data-pop
        style={{ "--pop-delay": "70ms" }}
        className="mb-4 lg:hidden"
      >
        <OrderSteps current={6} variant="mobile" />
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* Kolom Kiri: Banner Status + Rincian Pesanan */}
        <div className="space-y-4">
          <div
            data-pop
            style={{ "--pop-delay": "90ms" }}
            className="rounded-2xl border border-primary bg-blush p-4 md:p-5"
          >
            {received ? (
              <>
                <h2 className="text-lg font-bold">Pesanan telah diterima</h2>
                <p className="mt-1 text-sm md:text-base">
                  Semoga kuenya bikin momen spesialmu makin berkesan. Jangan
                  lupa simpan di suhu ruang sejuk atau kulkas sebelum disajikan,
                  ya!
                </p>
              </>
            ) : isCourier ? (
              <>
                <h2 className="text-lg font-bold">
                  Kue siap diantar ke alamatmu
                </h2>
                <p className="mt-1 text-sm md:text-base">
                  Pesananmu sudah selesai dibuat dan dikemas rapi. Kurir akan
                  mengantar ke alamat tujuan
                  {pickupDate ? (
                    <>
                      {" "}
                      pada <b>{pickupDate}</b>
                      {pickupTime ? ` pukul ${pickupTime}` : ""}
                    </>
                  ) : null}
                  .
                </p>
                {order.address && (
                  <p className="mt-2 rounded-xl bg-white/80 px-3 py-2 text-xs text-primary md:text-sm">
                    <b>Alamat tujuan:</b> {order.address}
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 className="text-lg font-bold">Kue sudah siap diambil</h2>
                <p className="mt-1 text-sm md:text-base">
                  Pesananmu sudah selesai dibuat dan dikemas rapi. Silakan ambil
                  pesananmu
                  {pickupDate ? (
                    <>
                      {" "}
                      pada <b>{pickupDate}</b>
                      {pickupTime ? ` pukul ${pickupTime}` : ""}
                    </>
                  ) : null}{" "}
                  dengan menunjukkan ID Pesanan kepada admin.
                </p>
              </>
            )}
          </div>

          <OrderSummary
            totalLabel="TOTAL PEMBAYARAN"
            total={finalTotal}
            showOrderId={false}
          />
        </div>

        {/* Kolom Kanan: Stepper + Konfirmasi Penerimaan + Bantuan */}
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div
            data-pop
            style={{ "--pop-delay": "120ms" }}
            className="hidden lg:block"
          >
            <OrderSteps current={6} />
          </div>

          <PaidPaymentCard total={finalTotal} />

          <section
            data-pop
            style={{ "--pop-delay": "260ms" }}
            className="panel space-y-3"
          >
            <h2 className="title-panel">Butuh bantuan dengan pesananmu?</h2>
            <p className="text-xs text-accent md:text-sm">
              Sampaikan ID Pesanan agar admin mudah membantu.
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-chat"))}
              className="btn-primary w-full"
            >
              Hubungi admin
            </button>
          </section>
        </aside>
      </div>
    </PageShell>
  );
}
