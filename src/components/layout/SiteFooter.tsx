import { Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { Link } from "@/lib/router";
import { useI18n } from "@/lib/i18n";
import { LOGO_SRC } from "@/lib/images";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const socials = [
  { title: "X", icon: XIcon },
  { title: "LinkedIn", icon: Linkedin },
  { title: "YouTube", icon: Youtube },
  { title: "Facebook", icon: Facebook },
  { title: "Instagram", icon: Instagram },
];

export function SiteFooter() {
  const { t } = useI18n();

  const links = [
    { to: "/", label: t("nav.dashboard") },
    { to: "/academic-tasks", label: t("nav.tasks") },
    { to: "/career", label: t("nav.career") },
    { to: "/support", label: t("nav.support") },
  ];

  return (
    <footer className="relative mt-16 bg-navy-deep pb-6 pt-8 text-navy-foreground">
      <div className="absolute bottom-full left-0 -mb-px w-full overflow-hidden leading-[0]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block h-[50px] w-full md:h-[80px]">
          <path d="M0,120 L0,0 Q600,120 1200,0 L1200,120 Z" className="fill-navy-deep" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <img src={LOGO_SRC} alt="" className="h-16 w-16 shrink-0 rounded-full bg-white/10 object-cover" />
              <div className="font-sans text-2xl font-bold tracking-widest">{t("footer.orgName")}</div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-foreground/70">{t("footer.blurb")}</p>
          </div>

          <div>
            <h2 className="inline-block min-w-[120px] border-b border-navy-border pb-2 text-base font-semibold">
              {t("footer.quickLinks")}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-navy-foreground/80">
              {links.map((item) => (
                <li key={item.label} className="group flex items-center gap-2">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-navy-foreground/50" />
                  <Link
                    to={item.to}
                    className="block transition-all duration-200 hover:text-navy-foreground ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="inline-block min-w-[120px] border-b border-navy-border pb-2 text-base font-semibold">
              {t("footer.contactUs")}
            </h2>
            <div className="mt-5 flex flex-col gap-4 text-sm text-navy-foreground/80">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-navy-foreground/70" />
                <span className="text-navy-foreground/90" dir="ltr">00967777240900</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-navy-foreground/70" />
                <span className="text-navy-foreground/90" dir="ltr">beaconplatformpsu@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-5">
          {socials.map(({ title, icon: Icon }) => (
            <a
              key={title}
              href="#"
              title={title}
              className="rounded-full bg-white p-3 text-navy-deep shadow-md transition-all hover:scale-110 hover:bg-white hover:shadow-lg"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center border-t border-navy-border pt-6 text-center">
          <p className="text-xs text-navy-foreground/50">
            © {new Date().getFullYear()} {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}