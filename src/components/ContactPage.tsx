import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONTACT } from '../data/catalog';

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    showToast('Message saved locally — preview inquiry received', 'success');
  };

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-14 md:py-20">
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            We&apos;re Here to Help
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-tight text-[#292929]">
            Contact Us
          </h1>
          <p className="mt-3 text-[15px] text-[#4B453F] max-w-xl leading-relaxed">
            Questions about styling a corner, checking an order, or placing bulk festive gifting requests? Reach out directly to our Hyderabad team.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Dedicated Business Information Section */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif text-3xl text-[#292929] mb-2">
                Business Information
              </h2>
              <p className="text-sm text-[#6E655B] leading-relaxed">
                Connect with Casa Aura directly by phone or WhatsApp for quick assistance.
              </p>
            </div>

            <div className="bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-8 space-y-6">
              {/* Business Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFEAE0] text-[#8B735B] flex items-center justify-center shrink-0">
                  <MapPin className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#8B735B] font-medium mb-1">
                    Business Address
                  </p>
                  <p className="text-[15px] text-[#292929] leading-relaxed">
                    {STORE_CONTACT.fullAddress}
                  </p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex items-start gap-4 pt-5 border-t border-[#EFEAE0]">
                <div className="w-10 h-10 rounded-full bg-[#EFEAE0] text-[#8B735B] flex items-center justify-center shrink-0">
                  <Phone className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#8B735B] font-medium mb-1">
                    Phone Number
                  </p>
                  <a
                    href={STORE_CONTACT.phoneHref}
                    className="text-[16px] font-medium text-[#292929] hover:text-[#8B735B] underline-offset-4 hover:underline transition-colors tabular-nums"
                  >
                    {STORE_CONTACT.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#6E655B] mt-0.5">Tap to call directly</p>
                </div>
              </div>

              {/* WhatsApp Contact */}
              <div className="flex items-start gap-4 pt-5 border-t border-[#EFEAE0]">
                <div className="w-10 h-10 rounded-full bg-[#EEF0E8] text-[#6B7056] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B7056] font-medium mb-1">
                    WhatsApp
                  </p>
                  <a
                    href={STORE_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[16px] font-medium text-[#292929] hover:text-[#6B7056] underline-offset-4 hover:underline transition-colors tabular-nums"
                  >
                    {STORE_CONTACT.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#6E655B] mt-0.5">
                    Message us for product photos or styling help
                  </p>
                </div>
              </div>

              {/* Hours & Email */}
              <div className="pt-5 border-t border-[#EFEAE0] space-y-3 text-sm text-[#4B453F]">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#8B735B] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>{STORE_CONTACT.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#8B735B] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>{STORE_CONTACT.email}</span>
                </div>
              </div>

              {/* Touch-friendly quick action buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={STORE_CONTACT.phoneHref}
                  className="min-h-[46px] px-4 py-3 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.6} />
                  Call {STORE_CONTACT.phoneDisplay}
                </a>
                <a
                  href={STORE_CONTACT.whatsappMessageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-3 bg-[#6B7056] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#575C45] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-[#292929] mb-2">Send a Message</h2>
            <p className="text-sm text-[#6E655B] mb-7">
              Share your query below. For fastest replies, call or message us on WhatsApp.
            </p>

            {submitted ? (
              <div className="p-8 bg-[#F1F2EC] border border-[#C9CEB9] rounded-md space-y-3">
                <CheckCircle2 className="w-7 h-7 text-[#6B7056]" />
                <h3 className="font-serif text-2xl text-[#292929]">Thank you for writing to us</h3>
                <p className="text-sm text-[#4B453F] leading-relaxed">
                  Your message has been captured in this preview form. To reach our team directly right now, please call{' '}
                  <a href={STORE_CONTACT.phoneHref} className="underline font-medium tabular-nums">
                    {STORE_CONTACT.phoneDisplay}
                  </a>{' '}
                  or start a WhatsApp chat.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-medium text-[#292929] underline underline-offset-4 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#4B453F] mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#4B453F] mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91"
                      className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm text-[#292929] tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#4B453F] mb-1.5">How can we help? *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the room you are styling, product question, or order inquiry..."
                    className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm text-[#292929]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
