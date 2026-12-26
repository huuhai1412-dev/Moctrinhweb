import { useCallback, useEffect, useMemo, useState } from 'react';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { formatVND } from './data/mocTrinhData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ConsultationRecord, PageId, ProductItem, QuoteCartItem } from './types';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Trang chủ — Mộc Trinh',
  about: 'Giới thiệu — Mộc Trinh',
  shop: 'Cửa hàng — Mộc Trinh',
  blog: 'Blog — Mộc Trinh',
  contact: 'Liên hệ — Mộc Trinh',
};

const PAGE_HASHES: Record<PageId, string> = {
  home: 'trang-chu',
  about: 'gioi-thieu',
  shop: 'cua-hang',
  blog: 'blog',
  contact: 'lien-he',
};

function resolvePageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  const entry = (Object.entries(PAGE_HASHES) as [PageId, string][]).find(
    ([, slug]) => slug === hash
  );
  return entry ? entry[0] : 'contact';
}

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => resolvePageFromHash());
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  const [quoteItems, setQuoteItems] = useState<QuoteCartItem[]>(() =>
    loadStorage<QuoteCartItem[]>('moc_trinh_quote_items', [])
  );
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>(() =>
    loadStorage<string[]>('moc_trinh_saved_articles', [])
  );
  const [consultations, setConsultations] = useState<ConsultationRecord[]>(() =>
    loadStorage<ConsultationRecord[]>('moc_trinh_consultations', [])
  );

  const [prefillNotes, setPrefillNotes] = useState('');
  const [prefillInterests, setPrefillInterests] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    const desiredHash = `#${PAGE_HASHES[currentPage]}`;
    if (window.location.hash !== desiredHash && !(currentPage === 'contact' && window.location.hash === '')) {
      window.history.pushState(null, '', desiredHash);
    }
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(resolvePageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('moc_trinh_quote_items', JSON.stringify(quoteItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [quoteItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem('moc_trinh_saved_articles', JSON.stringify(savedArticleIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedArticleIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('moc_trinh_consultations', JSON.stringify(consultations));
    } catch {
      // Ignore storage quota errors
    }
  }, [consultations]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToQuote = useCallback((newItem: QuoteCartItem) => {
    setQuoteItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.woodId === newItem.woodId &&
          item.sizeLabel === newItem.sizeLabel
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + newItem.quantity } : item
        );
      }
      return [...prev, newItem];
    });
    setToast(`Đã thêm "${newItem.name}" vào danh sách báo giá.`);
  }, []);

  const handleUpdateQuantity = useCallback((index: number, delta: number) => {
    setQuoteItems((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveQuoteItem = useCallback((index: number) => {
    setQuoteItems((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleConsultProduct = useCallback(
    (product: ProductItem, woodName: string, sizeLabel: string) => {
      setPrefillInterests([product.categoryLabel]);
      setPrefillNotes(
        `Quan tâm mẫu ${product.name} (${product.code}) — ${woodName}, kích thước ${sizeLabel}.`
      );
      navigate('contact');
    },
    [navigate]
  );

  const handleProceedQuoteToConsult = useCallback(() => {
    if (quoteItems.length === 0) return;
    const interestSet = new Set<string>();
    const summaryLines = quoteItems.map((item) => {
      if (item.code.startsWith('MT-G')) interestSet.add('Giường ngủ gỗ');
      if (item.code.startsWith('MT-T')) interestSet.add('Tủ quần áo may đo');
      if (item.code.startsWith('MT-P')) interestSet.add('Tab & bàn trang điểm');
      return `- ${item.name} (${item.woodName}, ${item.sizeLabel}) × ${item.quantity} — tạm tính ${formatVND(item.unitPrice * item.quantity)}`;
    });
    const total = quoteItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    setPrefillInterests(Array.from(interestSet));
    setPrefillNotes(
      `Danh sách dự toán từ Cửa hàng:\n${summaryLines.join('\n')}\nTổng tạm tính: ${formatVND(total)}`
    );
    setQuoteDrawerOpen(false);
    navigate('contact');
  }, [quoteItems, navigate]);

  const handleClearPrefill = useCallback(() => {
    setPrefillNotes('');
    setPrefillInterests([]);
  }, []);

  const handleToggleSaveArticle = useCallback((id: string) => {
    setSavedArticleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleSubmitConsultation = useCallback(
    (record: Omit<ConsultationRecord, 'id' | 'submittedAt'>) => {
      const now = new Date();
      const formattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(
        now.getMonth() + 1
      ).padStart(2, '0')}/${now.getFullYear()}`;
      setConsultations((prev) => [
        {
          ...record,
          id: `req-${Date.now()}`,
          submittedAt: formattedTime,
        },
        ...prev,
      ]);
    },
    []
  );

  const quoteCount = useMemo(
    () => quoteItems.reduce((sum, item) => sum + item.quantity, 0),
    [quoteItems]
  );

  const quoteTotal = useMemo(
    () => quoteItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [quoteItems]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <SiteHeader currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigate} onSelectProduct={setSelectedProduct} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'shop' && (
          <ShopPage
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleAddToQuote}
            quoteCount={quoteCount}
            quoteTotal={quoteTotal}
            onOpenQuoteDrawer={() => setQuoteDrawerOpen(true)}
          />
        )}
        {currentPage === 'blog' && (
          <BlogPage
            savedArticleIds={savedArticleIds}
            onToggleSaveArticle={handleToggleSaveArticle}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            prefillNotes={prefillNotes}
            prefillInterests={prefillInterests}
            onClearPrefill={handleClearPrefill}
            recentRequests={consultations}
            onSubmitRequest={handleSubmitConsultation}
          />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToQuote={handleAddToQuote}
          onConsultProduct={handleConsultProduct}
        />
      )}

      <QuoteDrawer
        isOpen={quoteDrawerOpen}
        items={quoteItems}
        onClose={() => setQuoteDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveQuoteItem}
        onProceedToConsult={handleProceedQuoteToConsult}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-50 flex items-center gap-3 px-4 py-3 rounded border border-outline-variant bg-inverse-surface text-inverse-on-surface font-body text-body-md"
        >
          <span className="material-symbols-outlined text-title-md text-secondary-container" aria-hidden="true">
            check_circle
          </span>
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setQuoteDrawerOpen(true);
            }}
            className="font-label text-label-md text-secondary-container underline underline-offset-2 whitespace-nowrap cursor-pointer"
          >
            Xem danh sách
          </button>
        </div>
      )}
    </div>
  );
}
