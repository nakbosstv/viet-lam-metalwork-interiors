import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  catalogConfig,
  formatVnd,
  type CatalogProduct,
  type ProductVariant,
} from '../data/catalogConfig';

const CART_STORAGE_KEY = 'vietlam_order_cart_v1';

export interface CartItem {
  key: string; // `${productId}__${variantId}`
  productId: string;
  sku: string;
  variantId: string;
  quantity: number;
}

export interface HydratedCartItem extends CartItem {
  product: CatalogProduct;
  variant: ProductVariant;
  lineTotal: number | null;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalQuantity: number;
  knownSubtotal: number;
  hasQuoteOnlyItems: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, variantId: string, quantity?: number) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string, variantId: string) => number;
  buildOrderSummaryText: (customer?: {
    name?: string;
    phone?: string;
    address?: string;
    note?: string;
  }) => string;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rawItems, setRawItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as CartItem[];
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (i) =>
            typeof i?.productId === 'string' &&
            typeof i?.variantId === 'string' &&
            typeof i?.quantity === 'number' &&
            i.quantity > 0
        );
      }
    } catch {
      // Ignore invalid localStorage
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage write errors
    }
  }, [rawItems]);

  const items = useMemo<HydratedCartItem[]>(() => {
    const productMap = new Map<string, CatalogProduct>();
    for (const p of catalogConfig.products) {
      productMap.set(p.id, p);
    }

    const hydrated: HydratedCartItem[] = [];
    for (const raw of rawItems) {
      const product = productMap.get(raw.productId);
      if (!product) continue;
      const variant =
        product.variants.find((v) => v.id === raw.variantId) ?? product.variants[0];
      if (!variant) continue;
      hydrated.push({
        ...raw,
        sku: product.sku,
        product,
        variant,
        lineTotal: variant.price !== null ? variant.price * raw.quantity : null,
      });
    }
    return hydrated;
  }, [rawItems]);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const knownSubtotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.lineTotal ?? 0), 0),
    [items]
  );

  const hasQuoteOnlyItems = useMemo(
    () => items.some((item) => item.variant.price === null),
    [items]
  );

  const addItem = useCallback((productId: string, variantId: string, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(999, Math.round(quantity)));
    const key = `${productId}__${variantId}`;
    const prod = catalogConfig.products.find((p) => p.id === productId);
    if (!prod) return;

    setRawItems((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(999, next[idx].quantity + safeQty),
        };
        return next;
      }
      return [...prev, { key, productId, sku: prod.sku, variantId, quantity: safeQty }];
    });
  }, []);

  const updateQuantity = useCallback((key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setRawItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    const clamped = Math.min(999, Math.round(nextQty));
    setRawItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: clamped } : i))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setRawItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setRawItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (productId: string, variantId: string) => {
      const key = `${productId}__${variantId}`;
      return rawItems.find((i) => i.key === key)?.quantity ?? 0;
    },
    [rawItems]
  );

  const buildOrderSummaryText = useCallback(
    (customer?: { name?: string; phone?: string; address?: string; note?: string }) => {
      const lines: string[] = [];
      lines.push('ĐƠN ĐẶT HÀNG / BÁO GIÁ — CƠ KHÍ NỘI THẤT VIẾT LÂM');
      lines.push('----------------------------------------');
      items.forEach((item, index) => {
        const pricePart =
          item.variant.price !== null
            ? `${formatVnd(item.variant.price)}/${item.variant.unit.vi} × ${item.quantity} = ${formatVnd(item.lineTotal ?? 0)}`
            : `SL: ${item.quantity} ${item.variant.unit.vi} (Liên hệ báo giá)`;
        lines.push(
          `${index + 1}. [${item.sku}] ${item.product.name.vi}\n   Quy cách: ${item.variant.label.vi}\n   ${pricePart}`
        );
      });
      lines.push('----------------------------------------');
      if (knownSubtotal > 0) {
        lines.push(
          `Tạm tính tham khảo: ${formatVnd(knownSubtotal)}${
            hasQuoteOnlyItems ? ' (+ mục cần báo giá thực tế)' : ''
          }`
        );
      } else {
        lines.push('Tạm tính: Cần báo giá theo kích thước thực tế');
      }

      if (customer?.name || customer?.phone || customer?.address || customer?.note) {
        lines.push('');
        if (customer.name) lines.push(`Khách hàng: ${customer.name}`);
        if (customer.phone) lines.push(`SĐT / Zalo: ${customer.phone}`);
        if (customer.address) lines.push(`Địa chỉ: ${customer.address}`);
        if (customer.note) lines.push(`Ghi chú: ${customer.note}`);
      }

      return lines.join('\n');
    },
    [hasQuoteOnlyItems, items, knownSubtotal]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQuantity,
      knownSubtotal,
      hasQuoteOnlyItems,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      buildOrderSummaryText,
    }),
    [
      items,
      totalQuantity,
      knownSubtotal,
      hasQuoteOnlyItems,
      isDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      buildOrderSummaryText,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
