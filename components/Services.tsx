import Image from "next/image";
import { reviews, services } from "@/lib/content";
import { ServiceIcon } from "@/components/Icons";

export function Services() {
  return (
    <>
    <section id="services" aria-labelledby="services-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2
          id="services-title"
          className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl"
        >
          The repairs on this bench
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Board faults, liquid damage, data recovery, and the parts around them.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-3xl border border-line p-6 transition-colors hover:border-brand/40 sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mist text-brand">
                <ServiceIcon name={service.icon} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-muted">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section aria-labelledby="reviews-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2
          id="reviews-title"
          className="font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl"
        >
          What customers say
        </h2>
        <div className="mt-8 overflow-hidden">
          <div className="review-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
                {reviews.map((review) => (
                  <li
                    key={`${copy}-${review.name}`}
                    className="w-[min(22rem,78vw)] shrink-0 rounded-[2rem] bg-white p-6 shadow-[0_18px_40px_-32px_rgba(29,29,31,0.4)] ring-1 ring-black/5"
                  >
                    <span className="font-display text-5xl leading-none text-brand" aria-hidden="true">
                      “
                    </span>
                    <p className="mt-3 leading-relaxed text-pretty text-navy">{review.quote}</p>
                    <p className="mt-5 flex items-center gap-2.5 text-sm font-semibold text-brand">
                      <Image
                        src={review.photo}
                        alt=""
                        width={72}
                        height={72}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      {review.name}
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
