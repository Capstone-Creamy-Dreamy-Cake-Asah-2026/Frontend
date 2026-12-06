import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import Notice from '../../components/admin/Notice';
import OrderInvoice from '../../components/admin/OrderInvoice';
import PriceConfirmationCard from '../../components/admin/PriceConfirmationCard';
import ProductionStatusCard from '../../components/admin/ProductionStatusCard';
import ReferenceGallery from '../../components/admin/ReferenceGallery';
import StatusChip from '../../components/admin/StatusChip';
import { invoiceRows, orderDetail } from '../../data/adminDetailPesanan';

export default function AdminDetailPesanan({ onNavigate }) {
  const [status, setStatus] = useState(orderDetail.status);
  const [basePrice, setBasePrice] = useState(orderDetail.basePrice);
  const [extraFee, setExtraFee] = useState(orderDetail.extraFee);
  const [priceSent, setPriceSent] = useState(false);

  const statusLocked = !orderDetail.paymentConfirmed;

  const handleConfirmPrice = () => {
    setPriceSent(true);
    setStatus('bayar');
  };

  return (
    <AdminLayout activeKey="pesanan" onNavigate={onNavigate}>
      <div className="max-w-[1103px]">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <h1 className="font-display text-5xl leading-[1.45] text-primary">Detail pesanan</h1>
          <div className="pb-1">
            <StatusChip status={status} size="lg" />
          </div>
        </div>

        <div className="mt-[54px] flex items-center justify-between gap-4 rounded-2xl bg-primary p-4 text-xl font-bold leading-[1.45] text-white">
          <p>ID Pesanan</p>
          <p>{orderDetail.id}</p>
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="flex min-w-0 flex-col gap-4">
            <OrderInvoice
              rows={invoiceRows}
              estimate={orderDetail.estimate}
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
            {statusLocked && <Notice>Perubahan status aktif setelah pembayaran terkonfirmasi</Notice>}
          </div>
        </div>

        <p role="status" className="sr-only">
          {priceSent ? 'Harga dikonfirmasi dan dikirim ke pelanggan.' : ''}
        </p>
      </div>
    </AdminLayout>
  );
}
