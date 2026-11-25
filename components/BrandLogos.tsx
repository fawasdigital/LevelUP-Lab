import Image from "next/image";

const brands = [
  { name: "Apple", src: "/brands/apple.svg", width: 32, mark: "h-10" },
  { name: "Dell", src: "/brands/dell-logo.svg", width: 32, mark: "h-10" },
  { name: "HP", src: "/brands/hp.svg", width: 40, mark: "h-9" },
  { name: "Lenovo", src: "/brands/lenovo-logo.svg", width: 92, mark: "h-7" },
  { name: "ASUS", src: "/brands/asus-logo.svg", width: 120, mark: "h-6" },
  { name: "Acer", src: "/brands/acer-logo.svg", width: 110, mark: "h-6" },
  { name: "Microsoft", src: "/brands/microsoft.svg", width: 32, mark: "h-9" },
  { name: "MSI", src: "/brands/msi-logo.svg", width: 32, mark: "h-10" },
  { name: "Samsung", src: "/brands/samsung-logo.svg", width: 156, mark: "h-6" },
  { name: "Toshiba", src: "/brands/toshiba-logo.svg", width: 156, mark: "h-6" },
  { name: "Razer", src: "/brands/razer.svg", width: 32, mark: "h-12" },
  { name: "Huawei", src: "/brands/huawei.svg", width: 32, mark: "h-10" },
  { name: "Alienware", src: "/brands/alienware.svg", width: 32, mark: "h-11" },
  { name: "Xiaomi", src: "/brands/xiaomi.svg", width: 32, mark: "h-9" },
  { name: "Infinix", src: "/brands/infinix.svg", width: 50, mark: "h-8" },
] as const;

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <h2
          id="brands-title"
          className="text-center text-xs font-semibold tracking-[0.16em] text-muted uppercase"
        >
          Machines we repair
        </h2>
      </div>
      <div className="mx-auto mt-6 max-w-6xl px-6 pb-8 sm:px-10 sm:pb-10">
        <div className="logo-marquee">
          <div className="logo-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex items-center" aria-hidden={copy === 1 ? true : undefined}>
                {[0, 1, 2].map((repeat) =>
                  brands.map((brand) => (
                    <li
                      key={`${copy}-${repeat}-${brand.name}`}
                      aria-hidden={copy === 0 && repeat > 0 ? true : undefined}
                      className="flex h-12 shrink-0 items-center px-8"
                    >
                      <Image
                        src={brand.src}
                        alt=""
                        width={brand.width}
                        height={28}
                        unoptimized
                        className={`${brand.mark} w-auto`}
                      />
                      <span className="sr-only">{brand.name}</span>
                    </li>
                  )),
                )}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
