import { FormEvent, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { OrderRecord } from '../types';
import { formatINR } from '../utils/format';

export function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    promoDiscount,
    shippingFee,
    cartTotal,
    user,
    getProductById,
    placeDemoOrder,
    navigate,
  } = useStore();

  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    address: '',
    city: user?.city ?? '',
    state: 'Telangana',
    pinCode: user?.pinCode ?? '',
  });
  const [paymentMethod, setPaymentMethod] = useState<OrderRecord['paymentMethod']>('upi');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 md:px-8 py-16 md:py-24 animate-fade-in">
        <div className="bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-8 md:p-10 text-center">
          <CheckCircle2 className="w-11 h-11 text-[#6B7056] mx-auto mb-4" strokeWidth={1.5} />
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            Demo Order Recorded
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-[#292929] mb-2">
            Thank you, {confirmedOrder.shippingAddress.name.split(' ')[0]}.
          </h1>
          <p className="text-sm text-[#6E655B] mb-6 leading-relaxed">
            Preview reference <span className="font-medium text-[#292929] tabular-nums">{confirmedOrder.id}</span> has been saved locally in your browser. No real payment was charged or shipment dispatched.
          </p>

          <div className="text-left border-t border-b border-[#E8DED0] py-5 my-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6E655B]">Delivery Address</span>
              <span className="text-right text-[#292929] max-w-[60%]">
                {confirmedOrder.shippingAddress.address}, {confirmedOrder.shippingAddress.city},{' '}
                {confirmedOrder.shippingAddress.state} – {confirmedOrder.shippingAddress.pinCode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E655B]">Selected Method</span>
              <span className="uppercase text-[#292929]">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between font-semibold tabular-nums pt-2 border-t border-[#EFEAE0]">
              <span>Order Total</span>
              <span>{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-7 py-3 bg-[#292929] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="px-7 py-3 border border-[#D8CEBF] text-[#292929] text-sm font-medium rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
            >
              Contact Studio
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center animate-fade-in">
        <h1 className="font-serif text-3xl text-[#292929] mb-2">Nothing to check out yet</h1>
        <p className="text-sm text-[#6E655B] mb-6">
          Add your favourite home decor pieces to the bag before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
        >
          Shop Collection
        </button>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setError('Please complete all required shipping details.');
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(form.pinCode.trim())) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setError('');
    const items = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          color: item.color,
          quantity: item.quantity,
          price: product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const order = placeDemoOrder({
      items,
      subtotal: cartSubtotal,
      discount: promoDiscount,
      shipping: shippingFee,
      total: cartTotal,
      paymentMethod,
      shippingAddress: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pinCode: form.pinCode.trim(),
      },
    });
    setConfirmedOrder(order);
  };

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-10 md:py-14">
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-tight text-[#292929]">
            Checkout
          </h1>
          <div className="mt-3 inline-flex items-start gap-2 text-xs text-[#4B453F] bg-[#FDFBF7] border border-[#D8CEBF] px-3.5 py-2 rounded-sm max-w-xl">
            <Info className="w-4 h-4 text-[#8B735B] shrink-0 mt-0.5" />
            <span>
              Preview storefront notice: Payment processing and live order placement are not connected. Submitting creates a sample local receipt in your browser.
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-10 md:py-14">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#292929]">Contact & Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ananya Reddy"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929] tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#4B453F] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#4B453F] mb-1.5">Street Address / Apartment *</label>
                  <textarea
                    rows={2}
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Flat no., building, street, landmark"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Hyderabad"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">State *</label>
                  <input
                    type="text"
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="Telangana"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">6-digit PIN Code *</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={form.pinCode}
                    onChange={(e) => setForm({ ...form, pinCode: e.target.value.replace(/\D/g, '') })}
                    placeholder="500030"
                    className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929] tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Payment Preference (Preview Only) */}
            <div className="pt-6 border-t border-[#E8DED0] space-y-4">
              <h2 className="font-serif text-2xl text-[#292929]">Payment Preference (Demo)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', note: 'Preferred preview option' },
                  { id: 'cod', label: 'Cash on Delivery (COD)', note: 'Pay upon delivery' },
                  { id: 'card', label: 'Credit / Debit Card', note: 'Visa, Mastercard, RuPay' },
                  { id: 'netbanking', label: 'NetBanking', note: 'Major Indian banks' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id as OrderRecord['paymentMethod'])}
                    className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === opt.id
                        ? 'border-[#292929] bg-[#F1ECE3]'
                        : 'border-[#D8CEBF] bg-[#FDFBF7] hover:border-[#8B735B]'
                    }`}
                  >
                    <p className="text-sm font-medium text-[#292929]">{opt.label}</p>
                    <p className="text-xs text-[#6E655B] mt-0.5">{opt.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#8E352B]" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5 bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-7 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl text-[#292929]">Summary</h2>
            <ul className="divide-y divide-[#EFEAE0] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.color}`}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="text-[#292929] truncate">{product.name}</p>
                      <p className="text-xs text-[#6E655B]">
                        {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="tabular-nums font-medium text-[#292929] shrink-0">
                      {formatINR(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="space-y-2.5 text-sm pt-4 border-t border-[#E8DED0] tabular-nums">
              <div className="flex justify-between text-[#6E655B]">
                <dt>Subtotal</dt>
                <dd>{formatINR(cartSubtotal)}</dd>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#6B7056]">
                  <dt>Festive Discount</dt>
                  <dd>− {formatINR(promoDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#6E655B]">
                <dt>Shipping</dt>
                <dd>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</dd>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#292929] pt-3 border-t border-[#E8DED0]">
                <dt>Total (INR)</dt>
                <dd>{formatINR(cartTotal)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
            >
              Complete Demo Order — {formatINR(cartTotal)}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
