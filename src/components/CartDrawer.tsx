import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { catalogConfig, formatVnd } from '../data/catalogConfig';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { lang, t } = useLanguage();
  const { stop, start } = useSmoothScroll();
  const {
    items,
    totalQuantity,
    knownSubtotal,
    hasQuoteOnlyItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    buildOrderSummaryText,
  } = useCart();

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedZalo, setCopiedZalo] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    stop();
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      start();
    };
  }, [isDrawerOpen, closeDrawer, start, stop]);

  const copySummaryAndOpenZalo = async (summaryText: string) => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedZalo(true);
      window.setTimeout(() => setCopiedZalo(false), 2600);
    } catch {
      // Clipboard might be blocked; still open Zalo
    }
    window.open(siteConfig.contact.zaloHref, '_blank', 'noopener,noreferrer');
  };

  const handleDirectZalo = () => {
    if (items.length === 0) return;
    const summary = buildOrderSummaryText({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
    });
    void copySummaryAndOpenZalo(summary);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;
    if (!name.trim() || !phone.trim() || !address.trim()) return;

    if (honeypot.trim().length > 0) {
      setSubmittedSummary('OK');
      return;
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 9 || cleanPhone.length > 13) {
      setErrorMsg(
        lang === 'vi'
          ? 'Số điện thoại chưa hợp lệ (cần 9–13 chữ số). Vui lòng kiểm tra lại.'
          : 'Please enter a valid phone number (9–13 digits).'
      );
      return;
    }

    const COOLDOWN_KEY = 'vietlam_last_order_ts';
    const COOLDOWN_MS = 60_000;
    try {
      const last = Number(window.localStorage.getItem(COOLDOWN_KEY) || '0');
      const rem = Math.ceil((COOLDOWN_MS - (Date.now() - last)) / 1000);
      if (last > 0 && rem > 0) {
        setErrorMsg(
          lang === 'vi'
            ? `Bạn vừa gửi đơn xong. Đợi ${rem} giây hoặc bấm nút "Sao chép gửi Zalo ngay" bên dưới.`
            : `Please wait ${rem}s or use the direct Zalo copy button below.`
        );
        return;
      }
    } catch {
      // Ignore storage access issues
    }

    setSubmitting(true);
    setErrorMsg(null);

    const summaryText = buildOrderSummaryText({
      name: name.trim().slice(0, 80),
      phone: cleanPhone,
      address: address.trim().slice(0, 220),
      note: note.trim().slice(0, 600),
    });

    let vnTimestamp = new Date().toLocaleString('vi-VN');
    try {
      vnTimestamp = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        dateStyle: 'short',
        timeStyle: 'medium',
      }).format(new Date());
    } catch {
      // Default local string
    }

    const itemLines = items
      .map((item, i) => {
        const linePrice =
          item.variant.price !== null
            ? `${formatVnd(item.variant.price)}/${item.variant.unit.vi} x ${item.quantity} = ${formatVnd(item.lineTotal ?? 0)}`
            : `SL ${item.quantity} ${item.variant.unit.vi} (Báo giá thực tế)`;
        return `${i + 1}. [${item.sku}] ${item.product.name.vi} (${item.variant.label.vi}) — ${linePrice}`;
      })
      .join('\n');

    try {
      const accessKey = siteConfig.contact.web3formsAccessKey.trim();
      if (!accessKey) throw new Error('Missing Web3Forms access key');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Đơn đặt phụ kiện & cửa mới: ${name.trim().slice(0, 60)} (${cleanPhone})`,
          from_name: 'Cơ Khí Nội Thất Viết Lâm',
          'Họ và tên khách hàng': name.trim().slice(0, 80),
          'Số điện thoại / Zalo': cleanPhone,
          'Địa chỉ nhận hàng / công trình': address.trim().slice(0, 220),
          'Danh sách sản phẩm': itemLines,
          'Tổng tạm tính tham khảo':
            knownSubtotal > 0
              ? `${formatVnd(knownSubtotal)}${hasQuoteOnlyItems ? ' (+ mục cần báo giá thực tế)' : ''}`
              : 'Báo giá theo kích thước thực tế',
          'Ghi chú đơn hàng': note.trim().slice(0, 600) || 'Không có ghi chú thêm',
          'Thời gian đặt': vnTimestamp,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (!response.ok || !data.success) {
        throw new Error('Order submission failed');
      }

      try {
        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage error
      }

      setSubmittedSummary(summaryText);
      clearCart();
    } catch {
      setErrorMsg(
        lang === 'vi'
          ? 'Chưa gửi được về Gmail do lỗi kết nối. Bạn bấm nút "Sao chép đơn gửi Zalo ngay" bên dưới để gửi trực tiếp cho Viết Lâm (0986 038 108) nhé.'
          : 'Network error sending email. Please click "Copy & Send via Zalo" below to reach Viet Lam directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedSummary(null);
    setErrorMsg(null);
    closeDrawer();
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          key="cart-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'vi' ? 'Đơn hàng và báo giá' : 'Order & quote drawer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-[110] flex justify-end bg-[#0A0A0C]/75 backdrop-blur-sm"
        >
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-white/12 bg-[#0E0E11] text-[#F8F8F7] shadow-[-24px_0_70px_rgba(0,0,0,0.55)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E86A28]/15 text-[#F28C48] border border-[#E86A28]/35">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-semibold tracking-editorial text-white">
                    {lang === 'vi' ? 'Đơn hàng & Báo giá' : 'Order & Quote List'}
                  </h2>
                  <span className="font-mono-tabular text-[11px] text-white/50">
                    {totalQuantity}{' '}
                    {lang === 'vi' ? 'sản phẩm đã chọn' : 'items selected'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && !submittedSummary && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full border border-white/12 px-3 py-1.5 text-[11px] text-white/55 hover:border-red-400/50 hover:text-red-300 transition-colors"
                  >
                    {lang === 'vi' ? 'Xóa hết' : 'Clear'}
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close order drawer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 hover:border-[#E86A28] hover:bg-[#E86A28] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto modal-scroll px-5 py-5 sm:px-6"
            >
              {submittedSummary ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E86A28]/50 bg-[#E86A28]/15 text-[#F28C48]">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-editorial text-white">
                      {lang === 'vi'
                        ? 'Đã gửi đơn đặt hàng tới Xưởng Viết Lâm!'
                        : 'Your order has been sent to Viet Lam Workshop!'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {lang === 'vi'
                        ? 'Thông tin chi tiết đơn hàng đã được gửi thẳng về Gmail của xưởng. Để được phản hồi nhanh nhất trong vài phút, bạn có thể bấm nút dưới để sao chép đơn và dán gửi ngay qua Zalo 0986 038 108.'
                        : 'Your itemized order has been sent directly to our workshop inbox. For the fastest reply, copy and send the summary via Zalo below.'}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0A0A0C] p-4 font-mono-tabular text-[11.5px] leading-relaxed text-white/80">
                    {submittedSummary}
                  </pre>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => void copySummaryAndOpenZalo(submittedSummary)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E86A28] px-5 py-3 text-[13px] font-semibold text-white hover:bg-[#F28C48] transition-colors"
                    >
                      {copiedZalo ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>
                            {lang === 'vi' ? 'Đã chép đơn & mở Zalo!' : 'Copied & opening Zalo!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="h-4 w-4" />
                          <span>
                            {lang === 'vi'
                              ? 'Sao chép đơn & Mở Zalo'
                              : 'Copy Order & Open Zalo'}
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-full border border-white/15 px-5 py-3 text-[13px] font-medium text-white/80 hover:border-white/40 hover:text-white transition-colors"
                    >
                      {lang === 'vi' ? 'Tiếp tục xem mẫu' : 'Continue browsing'}
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-white/40">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {lang === 'vi' ? 'Chưa có sản phẩm nào trong đơn' : 'Your order list is empty'}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/55">
                    {lang === 'vi'
                      ? 'Chọn phụ kiện sắt rèn, hoa văn CNC, cửa cổng hoặc khung lắp ghép trong danh mục để tạo bảng báo giá nhanh.'
                      : 'Select forged ironwork, CNC motifs, gates, or modular frames from the catalog to build an itemized order.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Selected Items List */}
                  <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#141418]">
                    {items.map((item) => (
                      <div key={item.key} className="flex gap-3.5 p-3.5">
                        <img
                          src={item.product.image}
                          alt={t(item.product.name)}
                          className="h-16 w-16 shrink-0 rounded-lg object-cover border border-white/10 bg-[#0A0A0C]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#F28C48]">
                                {item.sku}
                              </span>
                              <h4 className="truncate text-[13.5px] font-semibold text-white">
                                {t(item.product.name)}
                              </h4>
                              <p className="truncate text-[11.5px] text-white/55">
                                {t(item.variant.label)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label="Remove item"
                              className="p-1 text-white/40 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-white/15 bg-[#0A0A0C]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                aria-label="Decrease"
                                className="inline-flex h-7 w-7 items-center justify-center text-white/75 hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[28px] text-center font-mono-tabular text-xs font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                aria-label="Increase"
                                className="inline-flex h-7 w-7 items-center justify-center text-white/75 hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <div className="text-right font-mono-tabular text-xs">
                              {item.lineTotal !== null ? (
                                <span className="font-semibold text-[#F28C48]">
                                  {formatVnd(item.lineTotal)}
                                </span>
                              ) : (
                                <span className="text-white/65">
                                  {t(catalogConfig.contactForPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Subtotal Summary */}
                  <div className="rounded-xl border border-[#E86A28]/30 bg-[#E86A28]/[0.07] p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-medium text-white/75">
                        {lang === 'vi' ? 'Tạm tính tham khảo' : 'Estimated Reference Total'}
                      </span>
                      <span className="font-mono-tabular text-xl font-semibold text-[#F28C48]">
                        {knownSubtotal > 0
                          ? formatVnd(knownSubtotal)
                          : t(catalogConfig.contactForPrice)}
                      </span>
                    </div>
                    {hasQuoteOnlyItems && knownSubtotal > 0 && (
                      <p className="mt-1 text-[11px] text-[#F28C48]/90">
                        {lang === 'vi'
                          ? '* Chưa gồm các mục đo thực tế cần báo giá riêng.'
                          : '* Excludes site-measured quote-only items.'}
                      </p>
                    )}
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/55">
                      {lang === 'vi'
                        ? 'Không cần thanh toán online — Xưởng Viết Lâm sẽ gọi xác nhận quy cách, phí vận chuyển & thời gian giao trước khi làm.'
                        : 'No online payment required — Viet Lam Workshop confirms dimensions, shipping & lead time before fabrication.'}
                    </p>
                  </div>

                  {/* Delivery & Contact Form */}
                  <form id="catalog-order-form" onSubmit={handleSubmitOrder} className="space-y-4">
                    <input
                      type="text"
                      name="_honey_order"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="mb-1.5 block font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/60"
                        >
                          {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          maxLength={80}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={lang === 'vi' ? 'VD: Anh Tuấn' : 'Your name'}
                          className="w-full rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="order-phone"
                          className="mb-1.5 block font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/60"
                        >
                          {lang === 'vi' ? 'Số điện thoại / Zalo *' : 'Phone / Zalo *'}
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          maxLength={24}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0986 xxx xxx"
                          className="w-full rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-address"
                        className="mb-1.5 block font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/60"
                      >
                        {lang === 'vi'
                          ? 'Địa chỉ giao hàng / công trình *'
                          : 'Delivery / Site Address *'}
                      </label>
                      <input
                        id="order-address"
                        type="text"
                        required
                        maxLength={220}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={
                          lang === 'vi'
                            ? 'VD: Xã Quảng Thọ, TP. Huế (hoặc tỉnh thành nhận hàng)'
                            : 'Street, ward, city / province'
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-note"
                        className="mb-1.5 block font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/60"
                      >
                        {lang === 'vi'
                          ? 'Ghi chú kích thước / màu sơn (nếu có)'
                          : 'Dimension / Finish Notes (optional)'}
                      </label>
                      <textarea
                        id="order-note"
                        rows={2}
                        maxLength={600}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={
                          lang === 'vi'
                            ? 'VD: Cổng rộng 3.2m cao 2.4m, sơn đen mờ...'
                            : 'e.g. Gate width 3.2m x height 2.4m, matte black...'
                        }
                        className="w-full resize-none rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#E86A28] focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Pinned Bottom Actions when Cart has Items */}
            {items.length > 0 && !submittedSummary && (
              <div className="shrink-0 border-t border-white/10 bg-[#0A0A0C] px-5 py-4 sm:px-6 space-y-2.5">
                <button
                  type="submit"
                  form="catalog-order-form"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E86A28] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#F28C48] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{lang === 'vi' ? 'Đang gửi đơn về xưởng...' : 'Sending order...'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>
                        {lang === 'vi'
                          ? 'Gửi đơn đặt hàng về Gmail xưởng'
                          : 'Submit Order to Workshop Email'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDirectZalo}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/90 hover:border-[#E86A28] hover:text-[#F28C48] transition-colors"
                >
                  {copiedZalo ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E86A28]" />
                      <span>
                        {lang === 'vi'
                          ? 'Đã sao chép đơn — Dán gửi trên Zalo!'
                          : 'Order copied — Paste in Zalo!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'vi'
                          ? 'Hoặc sao chép đơn & gửi thẳng Zalo (0986 038 108)'
                          : 'Or copy itemized list & send on Zalo'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
