import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b transition-all ${
        isHomePage
          ? "border-white/10 bg-transparent backdrop-blur-sm"
          : "border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      }`}
    >
      <div className="container flex h-16 items-center justify-between px-4">
        <Link
          to="/"
          className={`text-2xl font-light tracking-tight ${
            isHomePage ? "text-white" : "text-foreground"
          }`}
        >
          EEDU
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/apartments"
            className={`text-sm font-medium transition-colors ${
              isHomePage
                ? "text-white/90 hover:text-white"
                : "text-foreground/80 hover:text-primary"
            }`}
          >
            {t("home.apartments.viewAll")}
          </Link>
          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors ${
              isHomePage
                ? "text-white/90 hover:text-white"
                : "text-foreground/80 hover:text-primary"
            }`}
          >
            {t("home.cta.schedule")}
          </Link>
        </nav>
      </div>
    </header>
  );
};
