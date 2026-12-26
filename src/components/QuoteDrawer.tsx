import { useEffect } from 'react';
import { formatVND } from '../data/mocTrinhData';
import { QuoteCartItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface QuoteDrawerProps {
  isOpen: boolean;
  items: QuoteCartItem[];
  onClose: () => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToConsult: () => void;
}

export function QuoteDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToConsult,
}: QuoteDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalEstimate = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Danh sách sản phẩm báo giá"
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/45"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-surface-container-lowest border-l border-outline-variant flex flex-col animate-drawer-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">Danh sách báo giá</h2>
            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              {totalCount} sản phẩm đã chọn
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách báo giá"
            className="inline-flex items-center justify-center w-9 h-9 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-display-md text-outline" aria-hidden="true">
                inventory_2
              </span>
              <p className="font-body text-body-md max-w-xs">
                Chưa có sản phẩm nào trong danh sách báo giá. Chọn mẫu tại Cửa hàng để nhận dự toán sơ bộ theo kích thước căn hộ.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.productId}-${item.woodId}-${item.sizeLabel}`}
                className="flex gap-4 pb-4 border-b border-outline-variant last:border-b-0"
              >
                <div className="w-20 h-20 rounded overflow-hidden border border-outline-variant bg-surface-container-low shrink-0">
                  <ResilientImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-title-md text-on-surface leading-snug line-clamp-2">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`Xoá ${item.name}`}
                      className="text-on-surface-variant hover:text-error transition-colors shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.woodName} · {item.sizeLabel}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-outline-variant rounded">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, -1)}
                        aria-label="Giảm số lượng"
                        className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-label text-label-md tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, 1)}
                        aria-label="Tăng số lượng"
                        className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-label text-label-lg text-primary tabular-nums">
                      {formatVND(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-outline-variant bg-surface-container-low flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-label text-label-lg text-on-surface">Tạm tính dự toán</span>
              <span className="font-headline text-headline-sm text-primary tabular-nums">
                {formatVND(totalEstimate)}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Đơn giá cuối cùng sẽ được xác nhận sau khi đo đạc thực tế và miễn phí vận chuyển nội thành Hà Nội.
            </p>
            <button
              type="button"
              onClick={onProceedToConsult}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
              <span>Chuyển vào đơn đặt lịch tư vấn</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
