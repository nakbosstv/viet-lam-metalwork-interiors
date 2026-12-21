import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig, type ShowcaseItem } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { EmberCanvas } from './three/EmberCanvas';
import { MaskedText } from './ui/MaskedText';
import { MagneticButton } from './ui/MagneticButton';
import { BrandMark } from './ui/BrandMark';

interface ContactFooterProps {
  selectedPiece: ShowcaseItem | null;
  onClearSelectedPiece: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  selectedPiece,
  onClearSelectedPiece,
}) => {
  const { lang, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Automatically sync selection when visitor clicks "Inquire About This Piece" in modal
  useEffect(() => {
    if (selectedPiece) {
      setSelectedCategory(selectedPiece.category);
      setSubmitted(false);
      setErrorMsg(null);
    }
  }, [selectedPiece]);

  const handleCopyHotline = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.hotlineDisplay.replace(/\s+/g, ''));
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;

    // Silent honeypot check against spam bots
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    // Basic Vietnamese / international phone digit sanity check
    const cleanCustomerPhone = phone.replace(/[^0-9]/g, '');
    if (cleanCustomerPhone.length < 9 || cleanCustomerPhone.length > 13) {
      setErrorMsg(
        lang === 'vi'
          ? 'Số điện thoại chưa hợp lệ (cần từ 9 đến 13 chữ số). Vui lòng kiểm tra lại.'
          : 'Please enter a valid phone number (9–13 digits).'
      );
      return;
    }

    // 60-second anti-flood cooldown to protect Web3Forms quota
    const COOLDOWN_KEY = 'vietlam_last_consult_ts';
    const COOLDOWN_MS = 60_000;
    try {
      const lastSent = Number(window.localStorage.getItem(COOLDOWN_KEY) || '0');
      const remaining = Math.ceil((COOLDOWN_MS - (Date.now() - lastSent)) / 1000);
      if (lastSent > 0 && remaining > 0) {
        setErrorMsg(
          lang === 'vi'
            ? `Bạn vừa gửi yêu cầu xong. Vui lòng đợi ${remaining} giây trước khi gửi tiếp hoặc nhắn trực tiếp qua Zalo 0986 038 108.`
            : `Please wait ${remaining}s before sending another inquiry, or reach us directly on Zalo.`
        );
        return;
      }
    } catch {
      // Ignore storage errors in private browsing modes
    }

    setSubmitting(true);
    setErrorMsg(null);

    const matchedCategory = siteConfig.capabilities.items.find(
      (cap) => cap.id === selectedCategory
    );
    const categoryText = matchedCategory
      ? `${matchedCategory.index} — ${matchedCategory.title.vi}`
      : 'Chưa chọn cụ thể';

    const referencePieceText = selectedPiece
      ? `${selectedPiece.code} — ${selectedPiece.title.vi}`
      : 'Không chọn mẫu cụ thể';

    let vnTimestamp = new Date().toLocaleString('vi-VN');
    try {
      vnTimestamp = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        dateStyle: 'short',
        timeStyle: 'medium',
      }).format(new Date());
    } catch {
      // Keep default local string
    }

    try {
      const accessKey = siteConfig.contact.web3formsAccessKey.trim();
      if (!accessKey) {
        setErrorMsg(
          lang === 'vi'
            ? 'Chưa dán Web3Forms Access Key vào src/data/siteConfig.ts (lấy miễn phí 15 giây tại web3forms.com bằng Gmail Nakbosstv@gmail.com).'
            : 'Web3Forms Access Key is not configured yet in src/data/siteConfig.ts (get a free key at web3forms.com).'
        );
        return;
      }

      const payload: Record<string, string> = {
        access_key: accessKey,
        subject: `Tư vấn khách hàng mới: ${name.trim().slice(0, 80)} (${phone.trim().slice(0, 24)})`,
        from_name: 'Cơ Khí Nội Thất Viết Lâm',
        'Họ và tên khách hàng': name.trim().slice(0, 80),
        'Số điện thoại / Zalo': cleanCustomerPhone || phone.trim().slice(0, 24),
        'Hạng mục gia công': categoryText,
        'Mẫu khách quan tâm': referencePieceText,
        'Ghi chú của khách': note.trim().slice(0, 1000) || 'Không có ghi chú thêm',
        'Thời gian gửi': vnTimestamp,
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      try {
        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(t(siteConfig.contactSection.form.errorMessage));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setName('');
    setPhone('');
    setNote('');
  };

  const contactCards = [
    {
      key: 'hotline',
      label: t(siteConfig.contactSection.labels.hotline),
      value: siteConfig.contact.hotlineDisplay,
      href: siteConfig.contact.hotlineHref,
      external: false,
      icon: Phone,
      accent: true,
    },
    {
      key: 'zalo',
      label: t(siteConfig.contactSection.labels.zalo),
      value: siteConfig.contact.zaloDisplay,
      href: siteConfig.contact.zaloHref,
      external: true,
      icon: MessageCircle,
      accent: true,
    },
    {
      key: 'facebook',
      label: t(siteConfig.contactSection.labels.facebook),
      value: siteConfig.contact.facebookHandle,
      href: siteConfig.contact.facebookHref,
      external: true,
      icon: ArrowUpRight,
      accent: false,
    },
    {
      key: 'tiktok',
      label: t(siteConfig.contactSection.labels.tiktok),
      value: siteConfig.contact.tiktokHandle,
      href: siteConfig.contact.tiktokHref,
      external: true,
      icon: ArrowUpRight,
      accent: false,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#0A0A0C] text-[#F8F8F7]"
    >
      {/* Subtle Slow-Drifting Three.js Ambient Ember Field */}
      <EmberCanvas className="absolute inset-0 z-0 opacity-85" />

      {/* Warm Obsidian Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,106,40,0.14)_0%,transparent_68%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-24 pb-12 sm:px-8 sm:pt-32 lg:px-12">
        {/* Bold Masked Contact Headline */}
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#E86A28]" />
            <span className="font-mono-tabular text-[11px] font-medium tracking-[0.18em] uppercase text-white/60">
              {t(siteConfig.contactSection.eyebrow)}
            </span>
          </div>

          <MaskedText
            key={`contact-headline-${lang}`}
            as="h2"
            lines={siteConfig.contactSection.headlineLines[lang]}
            className="text-[clamp(2.1rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-editorial text-[#F8F8F7]"
          />

          <p className="mt-5 max-w-2xl text-sm sm:text-[15.5px] leading-relaxed text-white/60">
            {t(siteConfig.contactSection.subtitle)}
          </p>
        </div>

        {/* 2-Column Direct Contact Channels & Consultation Form */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sleek Hairline Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="block mb-4 font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-white/45">
                {t(siteConfig.contactSection.channelsTitle)}
              </span>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {contactCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.key}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <a
                        href={card.href}
                        target={card.external ? '_blank' : undefined}
                        rel={card.external ? 'noopener noreferrer' : undefined}
                        className="flex flex-1 items-center gap-4 min-w-0"
                      >
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            card.accent
                              ? 'border-[#E86A28]/40 bg-[#E86A28]/10 text-[#F28C48] group-hover:bg-[#E86A28] group-hover:text-white'
                              : 'border-white/15 bg-white/[0.04] text-white/75 group-hover:border-white/40 group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>

                        <div className="min-w-0">
                          <span className="block font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-white/45">
                            {card.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[15px] font-medium text-white group-hover:text-[#F28C48] transition-colors">
                            {card.value}
                          </span>
                        </div>
                      </a>

                      {card.key === 'hotline' ? (
                        <button
                          type="button"
                          onClick={handleCopyHotline}
                          aria-label="Copy hotline number"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white/65 hover:border-white/35 hover:text-white transition-colors"
                        >
                          {copiedPhone ? (
                            <>
                              <Check className="h-3 w-3 text-[#E86A28]" />
                              <span>{lang === 'vi' ? 'Đã chép' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{lang === 'vi' ? 'Chép số' : 'Copy'}</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <a
                          href={card.href}
                          target={card.external ? '_blank' : undefined}
                          rel={card.external ? 'noopener noreferrer' : undefined}
                          aria-label={card.label}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/45 group-hover:border-[#E86A28] group-hover:text-[#F28C48] transition-colors"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Workshop Address Card */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-md">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#E86A28]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-white/45">
                      {t(siteConfig.contactSection.labels.address)}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-white/90">
                      {t(siteConfig.contact.address)}
                    </p>
                    <p className="mt-2 font-mono-tabular text-[11px] text-white/45">
                      {t(siteConfig.contact.workingHours)} · {siteConfig.contact.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Minimalist Direct Consultation Form (Strictly No E-commerce / No Ordering) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-[#111114]/90 p-6 sm:p-8 lg:p-10 backdrop-blur-xl">
              <div className="border-b border-white/10 pb-5">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-editorial text-white">
                  {t(siteConfig.contactSection.form.title)}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/55">
                  {t(siteConfig.contactSection.form.subtitle)}
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-left"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E86A28]/50 bg-[#E86A28]/15 text-[#F28C48]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="mt-5 text-xl sm:text-2xl font-semibold tracking-editorial text-white">
                    {t(siteConfig.contactSection.form.successTitle)}
                  </h4>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/65">
                    {t(siteConfig.contactSection.form.successBody)}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.contact.zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E86A28] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#F28C48]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t(siteConfig.contactSection.form.successZaloBtn)}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/15 px-5 py-3 text-[13px] font-medium text-white/80 hover:border-white/40 hover:text-white transition-colors"
                    >
                      {t(siteConfig.contactSection.form.resetBtn)}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Anti-spam hidden honeypot field */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Pre-selected Lookbook Piece Banner if navigated from Modal */}
                  {selectedPiece && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E86A28]/45 bg-[#E86A28]/10 px-4 py-3">
                      <div className="min-w-0">
                        <span className="block font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-[#F28C48]">
                          {t(siteConfig.contactSection.form.selectedPiecePrefix)} ·{' '}
                          {selectedPiece.code}
                        </span>
                        <span className="block truncate text-sm font-medium text-white">
                          {t(selectedPiece.title)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearSelectedPiece}
                        aria-label={t(siteConfig.contactSection.form.clearSelection)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/75 hover:border-white/40 hover:text-white transition-colors shrink-0"
                      >
                        <X className="h-3 w-3" />
                        <span>{t(siteConfig.contactSection.form.clearSelection)}</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="mb-2 block font-mono-tabular text-[11px] tracking-[0.12em] uppercase text-white/60"
                      >
                        {t(siteConfig.contactSection.form.nameLabel)} *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t(siteConfig.contactSection.form.namePlaceholder)}
                        className="w-full rounded-xl border border-white/12 bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="mb-2 block font-mono-tabular text-[11px] tracking-[0.12em] uppercase text-white/60"
                      >
                        {t(siteConfig.contactSection.form.phoneLabel)} *
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        maxLength={24}
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t(siteConfig.contactSection.form.phonePlaceholder)}
                        className="w-full rounded-xl border border-white/12 bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-category"
                      className="mb-2 block font-mono-tabular text-[11px] tracking-[0.12em] uppercase text-white/60"
                    >
                      {t(siteConfig.contactSection.form.selectionLabel)}
                    </label>
                    <select
                      id="consult-category"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#0A0A0C] px-4 py-3 text-sm text-white focus:border-[#E86A28] focus:outline-none transition-colors"
                    >
                      <option value="">
                        {t(siteConfig.contactSection.form.selectionPlaceholder)}
                      </option>
                      {siteConfig.capabilities.items.map((cap) => (
                        <option key={cap.id} value={cap.id}>
                          {cap.index} — {t(cap.title)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-note"
                      className="mb-2 block font-mono-tabular text-[11px] tracking-[0.12em] uppercase text-white/60"
                    >
                      {t(siteConfig.contactSection.form.noteLabel)}
                    </label>
                    <textarea
                      id="consult-note"
                      rows={4}
                      maxLength={1000}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t(siteConfig.contactSection.form.notePlaceholder)}
                      className="w-full resize-none rounded-xl border border-white/12 bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none transition-colors"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11.5px] leading-relaxed text-white/45 max-w-xs">
                      {t(siteConfig.contactSection.form.privacyNote)}
                    </p>

                    <MagneticButton
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F8F8F7] px-7 py-3.5 text-[13px] font-semibold text-[#0A0A0C] transition-colors duration-300 hover:bg-[#E86A28] hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>{t(siteConfig.contactSection.form.submittingBtn)}</span>
                        </>
                      ) : (
                        <>
                          <span>{t(siteConfig.contactSection.form.submitBtn)}</span>
                          <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Structured Minimal Editorial Footer Bottom Bar */}
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <BrandMark tone="light" compact />
            <span className="text-xs text-white/45">{t(siteConfig.brand.copyright)}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {siteConfig.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'hero' ? scrollTo(0, 0) : scrollTo(`#${item.id}`, -64)
                }
                className="text-xs text-white/55 hover:text-white transition-colors"
              >
                {t(item.label)}
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollTo(0, 0)}
              aria-label={t(siteConfig.ui.backToTop)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/75 hover:border-[#E86A28] hover:text-[#F28C48] transition-colors"
            >
              <span>{t(siteConfig.ui.backToTop)}</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Subtle Hairline Web / App Developer Credit Strip */}
        <div className="mt-6 border-t border-white/[0.08] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-white/45">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/65">
              <Code2 className="h-3.5 w-3.5 text-[#E86A28]" />
              <span>{t(siteConfig.developerCredit.badge)}</span>
            </span>
            <span className="text-white/20">·</span>
            <span>{t(siteConfig.developerCredit.prompt)}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono-tabular text-[11px]">
            <a
              href={siteConfig.developerCredit.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-white/75 transition-colors hover:border-[#E86A28]/60 hover:text-[#F28C48]"
            >
              <Phone className="h-3 w-3 text-[#E86A28]" />
              <span>{siteConfig.developerCredit.phoneDisplay}</span>
            </a>

            <a
              href={siteConfig.developerCredit.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-white/70 transition-colors hover:border-[#E86A28]/60 hover:text-[#F28C48]"
            >
              <span>Zalo</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <a
              href={siteConfig.developerCredit.emailHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-white/75 transition-colors hover:border-[#E86A28]/60 hover:text-[#F28C48]"
            >
              <Mail className="h-3 w-3 text-[#E86A28]" />
              <span>{siteConfig.developerCredit.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
