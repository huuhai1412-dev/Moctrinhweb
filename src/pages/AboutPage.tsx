import { ResilientImage } from '../components/ResilientImage';
import { BRAND_INFO, MEDIA, PROCESS_STEPS } from '../data/mocTrinhData';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const WOOD_MATERIALS = [
  {
    name: 'Gỗ Sồi trắng Nga',
    swatch: '#C8A27A',
    note: 'Tông sáng ấm, vân thẳng thanh lịch, rất phù hợp phòng ngủ chung cư từ 11–16m².',
  },
  {
    name: 'Gỗ Tần bì tự nhiên',
    swatch: '#D6B892',
    note: 'Vân gỗ lớn rõ nét, chi phí hợp lý, đã tẩm sấy đạt chuẩn độ ẩm 10–12%.',
  },
  {
    name: 'Gỗ Óc chó Bắc Mỹ',
    swatch: '#5A3A29',
    note: 'Màu nâu trầm sang trọng, độ ổn định cao, tạo chiều sâu tĩnh tại cho phòng ngủ master.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex flex-col">
      {/* Intro Split */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Giới thiệu xưởng
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Gìn giữ sự bền bỉ của gỗ tự nhiên trong căn hộ hiện đại
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Bắt đầu từ một xưởng mộc gia đình tại thôn Hà Lâm 1, xã Thư Lâm, TP. Hà Nội, Mộc Trinh tập trung vào một bài toán duy nhất: đóng những bộ giường ngủ và tủ quần áo gỗ thịt vừa vặn, êm ái và dùng bền hàng chục năm cho gia đình trẻ.
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              Chúng tôi không chạy theo mẫu mã công nghiệp ngắn hạn. Mọi chi tiết từ góc bo an toàn, khe thở chống nồm ẩm tới lớp dầu lau thực vật không mùi đều được tính toán riêng cho khí hậu miền Bắc.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-low">
              <ResilientImage
                src={MEDIA.workshopCraft}
                alt="Không gian làm việc tại xưởng mộc Mộc Trinh ở Hà Lâm 1"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
          <div className="flex flex-col gap-2 mb-10 max-w-2xl">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Quy trình may đo
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              4 bước từ khảo sát đến lắp đặt hoàn thiện
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-md border border-outline-variant bg-surface-container-lowest flex flex-col gap-3"
              >
                <span className="font-mono text-title-lg text-primary tabular-nums">{step.num}.</span>
                <h3 className="font-title text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials + Showroom Invite */}
      <section className="max-w-7xl mx-auto w-full px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                Vật liệu minh bạch
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Ba dòng gỗ tự nhiên chủ đạo tại xưởng
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-md bg-surface-container-lowest">
              {WOOD_MATERIALS.map((wood) => (
                <div key={wood.name} className="p-5 flex items-start gap-4">
                  <span
                    className="w-10 h-10 rounded border border-outline-variant shrink-0 mt-0.5"
                    style={{ backgroundColor: wood.swatch }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-on-surface">{wood.name}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{wood.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <ResilientImage
              src={MEDIA.showroomPhoto}
              alt="Showroom Mộc Trinh tại Hà Nội"
              fallbackIcon="storefront"
              className="w-full aspect-[16/9] object-cover border-b border-outline-variant"
            />
            <div className="p-6 flex flex-col gap-4">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Ghé xem mẫu gỗ trực tiếp
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {BRAND_INFO.address}. Mở cửa {BRAND_INFO.hours}.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span>Hẹn lịch đón tiếp tại showroom</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
