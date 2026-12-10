import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import Notice from "../../components/admin/Notice";
import OrderInvoice from "../../components/admin/OrderInvoice";
import PriceConfirmationCard from "../../components/admin/PriceConfirmationCard";
import ProductionStatusCard from "../../components/admin/ProductionStatusCard";
import ReferenceGallery from "../../components/admin/ReferenceGallery";
import StatusChip from "../../components/admin/StatusChip";
import { invoiceRows, orderDetail } from "../../data/adminDetailPesanan";
import { useIsDesktop } from "../../hooks/useMediaQuery";

export default function AdminDetailPesanan({
  onNavigate,
  onLogout,
  animateSidebar,
}) {
  const [status, setStatus] = useState(orderDetail.status);
  const [basePrice, setBasePrice] = useState(orderDetail.basePrice);
  const [extraFee, setExtraFee] = useState(orderDetail.extraFee);
  const [priceSent, setPriceSent] = useState(false);
  const isDesktop = useIsDesktop();

  const statusLocked = !orderDetail.paymentConfirmed;

  const handleConfirmPrice = () => {
    setPriceSent(true);
    setStatus("bayar");
  };

  return (
    <AdminLayout
      activeKey="pesanan"
      onNavigate={onNavigate}
      onLogout={onLogout}
      animateSidebar={animateSidebar}
    >
      <div className="flex flex-col gap-4 lg:block">
        <button
          type="button"
          onClick={() => onNavigate?.("pesanan")}
          className="cursor-pointer self-start text-left text-xs leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        >
          ‹&nbsp;&nbsp;Kembali ke pesanan
        </button>

        <div className="flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-4 lg:gap-y-3">
          <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
            Detail pesanan
          </h1>
          <div className="lg:pb-1">
            <StatusChip status={status} size="lg" />
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 rounded-2xl bg-primary p-4 text-lg font-bold leading-[normal] text-white lg:mt-[54px] lg:items-center lg:text-xl lg:leading-[1.45]">
          <p>ID Pesanan</p>
          <p>{orderDetail.id}</p>
        </div>

        <div className="admin-stagger grid min-w-0 items-start gap-4 lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
          <div className="flex min-w-0 flex-col gap-4">
            <OrderInvoice
              rows={invoiceRows}
              estimate={orderDetail.estimate}
              mobileEstimate={orderDetail.mobileEstimate}
              referenceHref={orderDetail.references[0].src}
            />
            <ReferenceGallery references={orderDetail.references} />
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <PriceConfirmationCard
              basePrice={basePrice}
              extraFee={extraFee}
              onBasePriceChange={setBasePrice}
              onExtraFeeChange={setExtraFee}
              onConfirm={handleConfirmPrice}
              confirmed={priceSent}
            />
            <ProductionStatusCard
              key={status}
              status={status}
              disabled={statusLocked}
              onUpdate={setStatus}
            />
            {statusLocked && (
              <Notice>
                {isDesktop
                  ? "Perubahan status aktif setelah pembayaran terkonfirmasi"
                  : "Perubahan status aktif setelah pembayaran terkonfirmasi."}
              </Notice>
            )}
          </div>
        </div>

        <p role="status" className="sr-only">
          {priceSent ? "Harga dikonfirmasi dan dikirim ke pelanggan." : ""}
        </p>
      </div>
    </AdminLayout>
  );
}
