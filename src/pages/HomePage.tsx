import { ResilientImage } from '../components/ResilientImage';
import { formatVND, MEDIA, PRODUCTS, SERVICES } from '../data/mocTrinhData';
import { PageId, ProductItem } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function HomePage({ onNavigate, onSelectProduct }: HomePageProps) {
  const featuredProducts = [PRODUCTS[0], PRODUCTS[2], PRODUCTS[3]];

  return (
    <div className="flex flex-col">
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-8 pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center gap-6">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Xưởng nội thất Hà Lâm 1 · Hà Nội
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Nội thất gỗ tự nhiên may đo cho căn hộ
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-lg text-pretty">
              Mộc Trinh đóng trực tiếp giường ngủ, tủ quần áo kịch trần và bàn trang điểm từ gỗ sồi, tần bì và óc chó tẩm sấy — vừa khít từng hốc tường chung cư và bền đẹp qua nhiều năm sử dụng.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span>Đặt lịch tư vấn miễn phí</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Xem cửa hàng</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-low h-full min-h-[300px]">
              <ResilientImage
                src={MEDIA.heroBedroom}
                alt="Phòng ngủ căn hộ hoàn thiện bằng gỗ sồi tự nhiên của Mộc Trinh"
                className="w-full h-full aspect-[16/9] lg:aspect-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-column Service Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-outline-variant rounded-md bg-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
          {SERVICES.map((service) => (
            <div key={service.title} className="p-5 flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5 text-primary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {service.icon}
                </span>
                <span className="font-title text-title-md text-on-surface">{service.title}</span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{service.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-8 py-14 border-t border-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Sản phẩm chủ lực
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Bộ sưu tập phòng ngủ căn hộ
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-primary-container transition-colors cursor-pointer whitespace-nowrap w-fit"
          >
            <span>Xem toàn bộ mẫu</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col cursor-pointer transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-container-low border-b border-outline-variant">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2">
                <div className="font-label text-label-md text-secondary">
                  {product.categoryLabel} · {product.leadTime}
                </div>
                <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant flex-1">
                  {product.shortDesc}
                </p>
                <div className="pt-3 mt-1 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-title text-title-md text-primary tabular-nums">
                    Từ {formatVND(product.basePrice)}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant group-hover:text-primary transition-colors">
                    Chi tiết →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Craftsmanship Story Band */}
      <section className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <ResilientImage
                src={MEDIA.workshopCraft}
                alt="Thợ mộc Mộc Trinh kiểm tra vân gỗ tự nhiên tại xưởng Hà Lâm 1"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                Xưởng sản xuất trực tiếp
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Làm kỹ từ khâu chọn phôi gỗ đến từng mối mộng
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Không qua trung gian thương mại, mỗi đơn hàng đều được anh em thợ mộc tại thôn Hà Lâm 1 trực tiếp pha gỗ, ghép mộng và lau dầu thực vật an toàn — giữ trọn mùi gỗ tự nhiên dịu nhẹ cho phòng ngủ của gia đình bạn.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  <span>Tìm hiểu về Mộc Trinh</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Đọc kinh nghiệm chọn gỗ →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
