import { useEffect, useState } from 'react';
import { formatVND } from '../data/mocTrinhData';
import { ProductItem, QuoteCartItem, WoodType } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem;
  onClose: () => void;
  onAddToQuote: (item: QuoteCartItem) => void;
  onConsultProduct: (product: ProductItem, woodName: string, sizeLabel: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToQuote,
  onConsultProduct,
}: ProductDetailModalProps) {
  const [selectedWoodId, setSelectedWoodId] = useState<WoodType>(product.woods[0].id);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);

  const selectedWood = product.woods.find((w) => w.id === selectedWoodId) || product.woods[0];
  const selectedSize = product.sizes[selectedSizeIndex] || product.sizes[0];
  const unitPrice = Math.round((product.basePrice + selectedSize.priceDelta) * selectedWood.priceMultiplier / 100000) * 100000;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleAdd = () => {
    onAddToQuote({
      productId: product.id,
      code: product.code,
      name: product.name,
      image: product.image,
      woodId: selectedWood.id,
      woodName: selectedWood.name,
      sizeLabel: selectedSize.label,
      dimensions: selectedSize.dimensions,
      unitPrice,
      quantity: 1,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-surface/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-md bg-surface-container-lowest border border-outline-variant animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-surface-container-lowest border-b border-outline-variant">
          <div className="flex items-center gap-2 font-body text-body-md text-on-surface-variant">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-label-md tabular-nums">{product.code}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết sản phẩm"
            className="inline-flex items-center justify-center w-9 h-9 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-surface-container-low p-6 flex flex-col gap-4">
            <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-body-md">
              <div className="p-3 rounded border border-outline-variant bg-surface-container-lowest">
                <div className="font-label text-label-md text-on-surface-variant">Thời gian giao lắp</div>
                <div className="font-title text-title-md text-on-surface tabular-nums mt-0.5">{product.leadTime}</div>
              </div>
              <div className="p-3 rounded border border-outline-variant bg-surface-container-lowest">
                <div className="font-label text-label-md text-on-surface-variant">Bảo hành kết cấu</div>
                <div className="font-title text-title-md text-on-surface tabular-nums mt-0.5">{product.warranty}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="product-modal-title" className="font-headline text-headline-md text-on-surface text-balance">
                {product.name}
              </h2>
              <div className="font-headline text-headline-sm text-primary tabular-nums">
                {formatVND(unitPrice)}
              </div>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-on-surface">
                Chất liệu gỗ: <span className="font-normal text-on-surface-variant">{selectedWood.name}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.woods.map((wood) => {
                  const active = wood.id === selectedWood.id;
                  return (
                    <button
                      key={wood.id}
                      type="button"
                      onClick={() => setSelectedWoodId(wood.id)}
                      className={
                        active
                          ? 'inline-flex items-center gap-2 px-3.5 py-2 rounded border border-primary bg-surface-container-low text-on-surface font-label text-label-md cursor-pointer'
                          : 'inline-flex items-center gap-2 px-3.5 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-outline font-body text-body-md cursor-pointer'
                      }
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-outline-variant shrink-0"
                        style={{ backgroundColor: wood.swatch }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{wood.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-on-surface">
                Kích thước may đo:{' '}
                <span className="font-normal text-on-surface-variant tabular-nums">{selectedSize.dimensions}</span>
              </span>
              <div className="flex flex-col gap-2">
                {product.sizes.map((size, idx) => {
                  const active = idx === selectedSizeIndex;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={
                        active
                          ? 'flex items-center justify-between gap-3 px-4 py-2.5 rounded border border-primary bg-surface-container-low text-left cursor-pointer'
                          : 'flex items-center justify-between gap-3 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-left hover:border-outline cursor-pointer'
                      }
                    >
                      <span className="font-label text-label-md text-on-surface">{size.label}</span>
                      <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                        {size.dimensions}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Điểm hoàn thiện tại xưởng</span>
              <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-title-md text-tertiary mt-0.5 shrink-0" aria-hidden="true">
                      check
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span>Thêm vào báo giá</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onConsultProduct(product, selectedWood.name, selectedSize.label);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span>Đặt lịch mẫu này</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
