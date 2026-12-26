import { BRAND_INFO } from '../data/mocTrinhData';
import { PageId } from '../types';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'shop', label: 'Cửa hàng' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Liên hệ' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-outline-variant">
          <div className="md:col-span-2 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 w-fit cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                carpenter
              </span>
              <span className="font-headline text-headline-md text-on-surface">{BRAND_INFO.name}</span>
            </button>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              {BRAND_INFO.subtitle}
            </p>
            <p className="font-body text-body-md text-on-surface">
              Showroom: {BRAND_INFO.address} · Hotline:{' '}
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="tabular-nums font-medium hover:text-primary transition-colors"
              >
                {BRAND_INFO.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-on-surface">Điều hướng</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-lg text-on-surface">Dịch vụ căn hộ</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
              <li>Đo đạc tận nơi miễn phí</li>
              <li>Phác thảo 3D theo mặt bằng</li>
              <li>Giao lắp hoàn thiện 14 ngày</li>
              <li>Bảo hành kết cấu gỗ 5 năm</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-md text-on-surface-variant">
          <span>{BRAND_INFO.copyright}</span>
          <span>{BRAND_INFO.hoursShort}</span>
        </div>
      </div>
    </footer>
  );
}
