import { useState } from 'react';
import { BRAND_INFO } from '../data/mocTrinhData';
import { PageId } from '../types';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'shop', label: 'Cửa hàng' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Liên hệ' },
];

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-20 flex items-center justify-between gap-6 md:gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
            carpenter
          </span>
          <span className="font-headline text-headline-md text-on-surface">{BRAND_INFO.name}</span>
        </button>

        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'font-label text-label-lg text-primary border-b-2 border-primary pb-1 whitespace-nowrap shrink-0 cursor-pointer'
                    : 'font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change pb-1 border-b-2 border-transparent whitespace-nowrap shrink-0 cursor-pointer'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span>Đặt lịch tư vấn</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant bg-surface px-6 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'text-left px-3 py-3 rounded font-label text-label-lg text-primary bg-surface-container-low cursor-pointer'
                      : 'text-left px-3 py-3 rounded font-label text-label-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary cursor-pointer'
                  }
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>Đặt lịch tư vấn</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
