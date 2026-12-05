import Link from "next/link";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 border-b border-white/[0.06] bg-[#07070C]">
      <div className="container flex h-10 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-wide text-muted">
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-1.5 sm:flex">
            <Truck className="size-3.5 text-accent" />
            Бесплатная доставка от 100 000 ₽
          </span>
          <span className="flex items-center gap-1.5 sm:hidden">
            <Truck className="size-3.5 text-accent" />
            Доставка от 100 000 ₽ — бесплатно
          </span>
          <span className="hidden items-center gap-1.5 lg:flex">
            <Clock className="size-3.5 text-accent" />
            {siteConfig.workingHours}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/#delivery"
            className="hidden items-center gap-1.5 transition-colors hover:text-white md:flex"
          >
            <MapPin className="size-3.5 text-accent" />
            {siteConfig.address.split(",").slice(0, 2).join(",")}
          </Link>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-accent"
          >
            <Phone className="size-3.5 text-accent" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
