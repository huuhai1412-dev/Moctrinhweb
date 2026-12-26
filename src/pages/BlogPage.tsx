import { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { BLOG_ARTICLES } from '../data/mocTrinhData';
import { BlogArticle, PageId } from '../types';

interface BlogPageProps {
  savedArticleIds: string[];
  onToggleSaveArticle: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

const BLOG_CATEGORIES = ['Tất cả', 'Chọn gỗ', 'Bố trí căn hộ', 'Bảo quản'] as const;

export function BlogPage({ savedArticleIds, onToggleSaveArticle, onNavigate }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('Tất cả');
  const [readingArticle, setReadingArticle] = useState<BlogArticle | null>(null);

  const visibleArticles = useMemo(() => {
    if (activeCategory === 'Tất cả') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  if (readingArticle) {
    const isSaved = savedArticleIds.includes(readingArticle.id);
    return (
      <article className="max-w-3xl mx-auto w-full px-6 md:px-8 py-12 md:py-16">
        <button
          type="button"
          onClick={() => setReadingArticle(null)}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors mb-8 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Quay lại danh sách bài viết</span>
        </button>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 font-body text-body-md text-secondary">
            <span>{readingArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{readingArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{readingArticle.readTime}</span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            {readingArticle.title}
          </h1>
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-outline-variant">
            <span className="font-label text-label-md text-on-surface-variant">
              Biên soạn: {readingArticle.author}
            </span>
            <button
              type="button"
              onClick={() => onToggleSaveArticle(readingArticle.id)}
              className={
                isSaved
                  ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-primary bg-surface-container-low text-primary font-label text-label-md cursor-pointer'
                  : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary font-label text-label-md cursor-pointer'
              }
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isSaved ? 'bookmark' : 'bookmark_border'}
              </span>
              <span>{isSaved ? 'Đã lưu bài viết' : 'Lưu bài viết'}</span>
            </button>
          </div>
        </div>

        <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-low mb-8">
          <ResilientImage
            src={readingArticle.image}
            alt={readingArticle.imageAlt}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <div className="flex flex-col gap-5 font-body text-body-lg text-on-surface leading-relaxed">
          {readingArticle.content.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-md border border-outline-variant bg-surface-container-low flex flex-col gap-3">
          <h2 className="font-title text-title-lg text-on-surface">Ghi nhớ nhanh từ xưởng</h2>
          <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
            {readingArticle.keyTakeaways.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-title-md text-tertiary mt-0.5 shrink-0" aria-hidden="true">
                  check
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 pt-8 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-body-md text-on-surface-variant">
            Cần chuyên viên Mộc Trinh tư vấn trực tiếp theo mặt bằng căn hộ của bạn?
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Đặt lịch tư vấn</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <section className="max-w-7xl mx-auto w-full px-6 md:px-8 py-12 md:py-16">
      <div className="flex flex-col gap-3 max-w-2xl mb-8">
        <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
          Nhật ký gỗ &amp; căn hộ
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
          Kinh nghiệm chọn gỗ &amp; bố trí phòng ngủ
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Tổng hợp những chia sẻ thực tế từ quá trình đo đạc, gia công và lắp đặt hàng trăm căn hộ tại Hà Nội.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-outline-variant">
        {BLOG_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={
                active
                  ? 'px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md transition-colors cursor-pointer whitespace-nowrap'
                  : 'px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-outline font-label text-label-md transition-colors cursor-pointer whitespace-nowrap'
              }
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {visibleArticles.map((article) => {
          const isSaved = savedArticleIds.includes(article.id);
          return (
            <article
              key={article.id}
              className="group rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setReadingArticle(article)}
                className="aspect-[4/3] overflow-hidden bg-surface-container-low border-b border-outline-variant block w-full cursor-pointer"
              >
                <ResilientImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
              <div className="p-6 flex-1 flex flex-col gap-3">
                <div className="flex items-center gap-2 font-body text-label-md text-secondary">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setReadingArticle(article)}
                  className="text-left font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors cursor-pointer"
                >
                  {article.title}
                </button>
                <p className="font-body text-body-md text-on-surface-variant flex-1">
                  {article.excerpt}
                </p>
                <div className="pt-3 mt-1 border-t border-outline-variant flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setReadingArticle(article)}
                    className="font-label text-label-md text-primary hover:text-primary-container cursor-pointer"
                  >
                    Đọc bài viết →
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSaveArticle(article.id)}
                    aria-label={isSaved ? 'Bỏ lưu bài viết' : 'Lưu bài viết'}
                    className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {isSaved ? 'bookmark' : 'bookmark_border'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
