import { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { formatVND, PRODUCTS } from '../data/mocTrinhData';
import { ProductCategory, ProductItem, QuoteCartItem } from '../types';

interface ShopPageProps {
  onSelectProduct: (product: ProductItem) => void;
  onQuickAdd: (item: QuoteCartItem) => void;
  quoteCount: number;
  quoteTotal: number;
  onOpenQuoteDrawer: () => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'bed', label: 'Giường ngủ gỗ' },
  { id: 'wardrobe', label: 'Tủ quần áo may đo' },
  { id: 'nightstand', label: 'Tab & bàn trang điểm' },
];

export function ShopPage({
  onSelectProduct,
  onQuickAdd,
  quoteCount,
  quoteTotal,
  onOpenQuoteDrawer,
}: ShopPageProps) {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCat = category === 'all' || product.category === category;
      const matchQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, searchQuery]);

  const handleQuickAdd = (product: ProductItem) => {
    const wood = product.woods[0];
    const size = product.sizes[0];
    const unitPrice = Math.round(((product.basePrice + size.priceDelta) * wood.priceMultiplier) / 100000) * 100000;
    onQuickAdd({
      productId: product.id,
      code: product.code,
      name: product.name,
      image: product.image,
      woodId: wood.id,
      woodName: wood.name,
      sizeLabel: size.label,
      dimensions: size.dimensions,
      unitPrice,
      quantity: 1,
    });
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-6 md:px-8 py-12 md:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
            Cửa hàng Mộc Trinh
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Giường tủ gỗ tự nhiên may đo theo kích thước phòng
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Chọn mẫu để tuỳ chỉnh chất liệu gỗ, kích thước căn hộ và thêm vào danh sách nhận báo giá chi tiết.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenQuoteDrawer}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap w-fit"
        >
          <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
            receipt_long
          </span>
          <span className="font-label text-label-lg tabular-nums">
            Danh sách báo giá ({quoteCount})
          </span>
          {quoteTotal > 0 && (
            <span className="font-body text-body-md text-primary tabular-nums border-l border-outline-variant pl-2.5">
              {formatVND(quoteTotal)}
            </span>
          )}
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-outline-variant">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={
                  active
                    ? 'px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md transition-colors cursor-pointer whitespace-nowrap'
                    : 'px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-outline font-label text-label-md transition-colors cursor-pointer whitespace-nowrap'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <span
            className="material-symbols-outlined text-title-lg text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm mẫu giường, tủ, mã..."
            aria-label="Tìm kiếm sản phẩm"
            className="w-full pl-10 pr-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center rounded-md border border-outline-variant bg-surface-container-low flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-display-md text-outline" aria-hidden="true">
            search_off
          </span>
          <p className="font-body text-body-lg text-on-surface-variant">
            Không tìm thấy sản phẩm phù hợp với từ khoá vừa nhập.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded border border-primary text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            Xem lại toàn bộ sản phẩm
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] overflow-hidden bg-surface-container-low border-b border-outline-variant block w-full text-left cursor-pointer"
              >
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="p-5 flex-1 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 font-label text-label-md text-secondary">
                  <span>{product.categoryLabel}</span>
                  <span className="font-mono text-on-surface-variant tabular-nums">{product.code}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left font-title text-title-lg text-on-surface group-hover:text-primary transition-colors cursor-pointer"
                >
                  {product.name}
                </button>
                <p className="font-body text-body-md text-on-surface-variant flex-1">
                  {product.shortDesc}
                </p>

                <div className="flex items-center gap-1.5 pt-1">
                  {product.woods.map((w) => (
                    <span
                      key={w.id}
                      title={w.name}
                      className="w-3.5 h-3.5 rounded-full border border-outline-variant"
                      style={{ backgroundColor: w.swatch }}
                    />
                  ))}
                  <span className="font-body text-label-md text-on-surface-variant ml-1">
                    {product.woods.length} loại gỗ · {product.leadTime}
                  </span>
                </div>

                <div className="pt-3 mt-2 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-title text-title-md text-primary tabular-nums">
                    {formatVND(product.basePrice)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                      <span>Báo giá</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
