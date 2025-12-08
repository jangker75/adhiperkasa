import React from "react";

interface Advantage {
  icon: string;
  title: string;
  description: string;
}

interface ProductItem {
  name: string;
  description: string;
  image: string;
}

interface ProductGroup {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  items: ProductItem[];
}

export function AboutSection({
  title,
  body,
  bullets,
}: {
  title: string;
  body: string;
  bullets: string[];
}) {
  return (
    <section className="bg-white py-12" id="tentang">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          {title}
        </h2>
        <p className="mt-4 text-center text-sm leading-relaxed text-slate-700 md:text-base">
          {body}
        </p>
        <ul className="mt-6 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brandBlue/10 text-xs font-semibold text-brandBlue">
                •
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AdvantagesSection({ advantages }: { advantages: Advantage[] }) {
  return (
    <section className="bg-sky-50 py-10">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <div className="grid gap-8 md:grid-cols-3">
          {advantages.map((adv) => (
            <div
              key={adv.title}
              className="flex flex-col items-center rounded-2xl bg-white px-6 py-6 shadow-sm shadow-sky-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brandBlue/10 text-xl">
                <span>{adv.icon}</span>
              </div>
              <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-slate-900">
                {adv.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 md:text-sm">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductGroupsSection({
  title,
  intro,
  groups,
}: {
  title: string;
  intro: string;
  groups: ProductGroup[];
}) {
  return (
    <section className="bg-white py-12" id="produk">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm text-slate-700 md:text-base">{intro}</p>
        </div>

        <div className="mt-10 space-y-10">
          {groups.map((group, index) => (
            <div
              key={group.id}
              className={`overflow-hidden rounded-3xl border border-sky-50 bg-sky-50/60 shadow-sm md:grid md:grid-cols-2 ${index % 2 === 1 ? "md:direction-rtl" : ""
                }`}
            >
              <div className="relative h-56 w-full bg-slate-200 md:h-full">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${group.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-br" />
                <div className="relative flex h-full w-full items-center justify-center px-6 text-center text-white">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm text-sky-50/90 md:text-base">{group.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-white px-6 py-6 text-sm text-slate-700 md:text-base">
                {group.items.map((item) => (
                  <div key={item.name} className="rounded-2xl bg-slate-50 px-4 py-4">
                    <h4 className="text-sm font-semibold text-slate-900 md:text-base">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 md:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: { name: string; quote: string }[];
}) {
  return (
    <section className="bg-brandOrange/10 py-12" id="testimoni">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Testimonial
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl bg-white p-6 text-sm shadow-sm shadow-orange-100 md:text-base"
            >
              <p className="text-slate-700">“{t.quote}”</p>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  title,
  company,
  address,
  phone,
  email,
  locationNote,
  year,
}: {
  title: string;
  company: string;
  address: string;
  phone: string;
  email: string;
  locationNote: string;
  year: number;
}) {
  return (
    <section className="bg-slate-900 py-10 text-slate-100" id="kontak">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid gap-8 md:grid-cols-[2fr,1.5fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
            <p className="mt-4 text-sm text-slate-200 md:text-base">{locationNote}</p>
            <dl className="mt-6 space-y-2 text-sm md:text-base">
              <div>
                <dt className="text-slate-400">Perusahaan</dt>
                <dd className="font-semibold">{company}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Alamat</dt>
                <dd>{address}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Telepon / WhatsApp</dt>
                <dd>{phone}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Email</dt>
                <dd>{email}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl bg-slate-800 p-4 text-xs text-slate-300 md:text-sm">
            <p className="font-semibold text-slate-100">Area Layanan</p>
            <p className="mt-2">
              Indramayu • Cirebon • Subang • Sekitarnya
            </p>
            <p className="mt-4">
              Map dan detail lokasi dapat ditambahkan di sini
              menggunakan embed Google Maps ketika sudah tersedia.
            </p>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          © {year} {company}. All rights reserved.
        </p>
      </div>
    </section>
  );
}
