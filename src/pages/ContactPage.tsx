import { FormEvent, useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { BRAND_INFO, MEDIA } from '../data/mocTrinhData';
import { ConsultationRecord } from '../types';

interface ContactPageProps {
  prefillNotes: string;
  prefillInterests: string[];
  onClearPrefill: () => void;
  recentRequests: ConsultationRecord[];
  onSubmitRequest: (record: Omit<ConsultationRecord, 'id' | 'submittedAt'>) => void;
}

const INTEREST_OPTIONS = [
  'Giường ngủ gỗ',
  'Tủ quần áo may đo',
  'Tab & bàn trang điểm',
];

export function ContactPage({
  prefillNotes,
  prefillInterests,
  onClearPrefill,
  recentRequests,
  onSubmitRequest,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [apartmentInfo, setApartmentInfo] = useState('');
  const [interests, setInterests] = useState<string[]>([
    'Giường ngủ gỗ',
    'Tủ quần áo may đo',
  ]);
  const [visitType, setVisitType] = useState<'home' | 'showroom'>('home');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillNotes) {
      setNotes(prefillNotes);
      setSubmitted(false);
    }
    if (prefillInterests.length > 0) {
      setInterests(prefillInterests);
    }
    if (prefillNotes || prefillInterests.length > 0) {
      onClearPrefill();
    }
  }, [prefillNotes, prefillInterests, onClearPrefill]);

  const toggleInterest = (label: string) => {
    setInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitRequest({
      fullName: fullName.trim(),
      phone: phone.trim(),
      apartmentInfo: apartmentInfo.trim(),
      interests,
      visitType,
      notes: notes.trim(),
    });
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setApartmentInfo('');
    setNotes('');
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Showroom & Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              Liên hệ &amp; Đặt lịch
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Đặt lịch tư vấn &amp; báo giá căn hộ
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Chuyên viên kỹ thuật của Mộc Trinh sẽ liên hệ xác nhận trong vòng 2 giờ làm việc để hẹn lịch đo đạc hoặc đón tiếp bạn tại showroom.
            </p>
          </div>

          <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-low">
            <ResilientImage
              src={MEDIA.showroomPhoto}
              alt="Showroom Mộc Trinh tại Hà Nội"
              fallbackIcon="storefront"
              fallbackLabel="Showroom Mộc Trinh — Số 2, thôn Hà Lâm 1, xã Thư Lâm, TP. Hà Nội"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-on-surface">{BRAND_INFO.showroomLabel}</span>
                <span className="font-body text-body-md text-on-surface-variant">{BRAND_INFO.address}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary mt-0.5" aria-hidden="true">
                call
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-on-surface">Hotline tư vấn &amp; Zalo</span>
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="font-body text-body-md text-on-surface-variant tabular-nums hover:text-primary transition-colors w-fit"
                >
                  {BRAND_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary mt-0.5" aria-hidden="true">
                schedule
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-on-surface">Giờ mở cửa</span>
                <span className="font-body text-body-md text-on-surface-variant">{BRAND_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Zalo QR Contact Card */}
          <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 shrink-0 rounded overflow-hidden border border-outline-variant bg-surface-container-low">
              <ResilientImage
                src={MEDIA.zaloQrCard}
                alt="Danh thiếp Zalo Hữu Hải — Mộc Trinh"
                fallbackIcon="qr_code_2"
                fallbackLabel={`Zalo: ${BRAND_INFO.phone}`}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                Kết nối Zalo trực tiếp
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">Quét mã QR Danh thiếp Zalo</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Mở ứng dụng Zalo và quét mã bên cạnh để gửi mặt bằng căn hộ và trao đổi trực tiếp với {BRAND_INFO.contactPerson} (
                <span className="tabular-nums">{BRAND_INFO.phone}</span>).
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Consultation & Quote Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 md:p-10">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">
              Thông tin yêu cầu tư vấn
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-8">
              Điền thông tin căn hộ và dòng sản phẩm quan tâm để nhận báo giá sơ bộ kèm lịch hẹn khảo sát.
            </p>

            <form id="consultation-form" onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Họ và tên</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">Số điện thoại / Zalo</span>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-on-surface-variant pointer-events-none" aria-hidden="true">
                      <span className="material-symbols-outlined text-title-lg">call</span>
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0399702005"
                      inputMode="numeric"
                      className="w-full pl-11 pr-4 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md tabular-nums"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  Tên chung cư &amp; diện tích phòng ngủ (nếu có)
                </span>
                <input
                  type="text"
                  value={apartmentInfo}
                  onChange={(e) => setApartmentInfo(e.target.value)}
                  placeholder="Ví dụ: Vinhomes Ocean Park, phòng ngủ chính 14m²"
                  className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md"
                />
              </label>

              <fieldset className="flex flex-col gap-3">
                <legend className="font-label text-label-md text-on-surface">
                  Sản phẩm bạn đang quan tâm
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1">
                  {INTEREST_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-2.5 p-3 rounded border border-outline-variant bg-surface-container-low cursor-pointer hover:border-outline transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={interests.includes(option)}
                        onChange={() => toggleInterest(option)}
                        className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 shrink-0"
                      />
                      <span className="font-body text-body-md text-on-surface">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-3">
                <legend className="font-label text-label-md text-on-surface">
                  Hình thức tư vấn mong muốn
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                  <label className="flex items-center gap-2.5 p-3 rounded border border-outline-variant bg-surface-container-lowest cursor-pointer hover:border-outline transition-colors">
                    <input
                      type="radio"
                      name="visitType"
                      value="home"
                      checked={visitType === 'home'}
                      onChange={() => setVisitType('home')}
                      className="border-outline-variant text-primary focus:ring-primary w-4 h-4 shrink-0"
                    />
                    <span className="font-body text-body-md text-on-surface">
                      Khảo sát đo đạc tận căn hộ
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 p-3 rounded border border-outline-variant bg-surface-container-lowest cursor-pointer hover:border-outline transition-colors">
                    <input
                      type="radio"
                      name="visitType"
                      value="showroom"
                      checked={visitType === 'showroom'}
                      onChange={() => setVisitType('showroom')}
                      className="border-outline-variant text-primary focus:ring-primary w-4 h-4 shrink-0"
                    />
                    <span className="font-body text-body-md text-on-surface">
                      Gặp trực tiếp tại Showroom Hà Lâm 1
                    </span>
                  </label>
                </div>
              </fieldset>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  Ghi chú kích thước hoặc yêu cầu thêm
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Cần giường 1m6 x 2m có hộc kéo và tủ kịch trần cao 2m6..."
                  className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span>Gửi yêu cầu đặt lịch tư vấn</span>
                </button>
                <span className="font-body text-body-md text-on-surface-variant">
                  Khảo sát &amp; báo giá hoàn toàn miễn phí.
                </span>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded border border-tertiary bg-tertiary-container text-on-tertiary-container font-body text-body-md flex items-start gap-3"
                >
                  <span className="material-symbols-outlined text-title-lg shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    Đã tiếp nhận yêu cầu! Chuyên viên Mộc Trinh sẽ gọi xác nhận lịch hẹn với bạn trong 2 giờ làm việc.
                  </span>
                </div>
              )}
            </form>
          </div>

          {recentRequests.length > 0 && (
            <div className="rounded-md border border-outline-variant bg-surface-container-low p-6">
              <h3 className="font-label text-label-lg text-on-surface mb-3">
                Lịch hẹn bạn đã gửi gần đây
              </h3>
              <div className="flex flex-col gap-3">
                {recentRequests.slice(0, 2).map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded border border-outline-variant bg-surface-container-lowest flex flex-col gap-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-title text-title-md text-on-surface">
                        {req.fullName} · <span className="tabular-nums font-normal">{req.phone}</span>
                      </span>
                      <span className="font-body text-label-md text-on-surface-variant tabular-nums">
                        {req.submittedAt}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {req.visitType === 'home' ? 'Khảo sát tận căn hộ' : 'Tại Showroom Hà Lâm 1'}
                      {req.apartmentInfo ? ` · ${req.apartmentInfo}` : ''}
                    </p>
                    {req.interests.length > 0 && (
                      <p className="font-body text-body-md text-on-surface-variant">
                        Quan tâm: {req.interests.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
