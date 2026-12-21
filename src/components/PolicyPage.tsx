import { useStore } from '../context/StoreContext';
import { POLICY_CONTENT, STORE_CONTACT } from '../data/catalog';

export function PolicyPage() {
  const { route, navigate } = useStore();
  const slug = route.policy ?? 'faqs';
  const doc = POLICY_CONTENT[slug];

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            Customer Care
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.3rem)] leading-tight text-[#292929]">
            {doc.title}
          </h1>
          <p className="mt-2.5 text-[15px] text-[#4B453F]">{doc.subtitle}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16 space-y-10">
        {doc.sections.map((sec) => (
          <section key={sec.heading} className="border-t border-[#E8DED0] pt-6 first:border-t-0 first:pt-0">
            <h2 className="font-serif text-2xl text-[#292929] mb-3">{sec.heading}</h2>
            <div className="space-y-3 text-[15px] leading-relaxed text-[#4B453F]">
              {sec.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="p-6 bg-[#FDFBF7] border border-[#E8DED0] rounded-md text-sm text-[#4B453F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-medium text-[#292929]">Need direct help?</p>
            <p className="text-xs text-[#6E655B] mt-0.5">
              {STORE_CONTACT.fullAddress} ·{' '}
              <a href={STORE_CONTACT.phoneHref} className="underline tabular-nums">
                {STORE_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'contact' })}
            className="px-5 py-2.5 bg-[#292929] text-[#F8F5EF] text-xs font-medium rounded-sm hover:bg-[#8B735B] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
