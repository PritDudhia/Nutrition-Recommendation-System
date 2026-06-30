import { Link, useLocation } from "react-router-dom";
import { Dumbbell, Search, Home } from "lucide-react";
import logo from "@/assets/logo.png";

const navItems = [
  { to: "/",       label: "Home",   icon: Home },
  { to: "/diet",   label: "Diet",   icon: Dumbbell },
  { to: "/custom", label: "Search", icon: Search },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <>
      {/* ── Top bar ── */}
      <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-xl safe-top">
        <div className="container flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5 group min-w-0">
            <img
              src={logo}
              alt="Nutrition Recommendation System"
              className="h-8 w-8 shrink-0 rounded-xl object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight min-w-0 hidden xs:flex">
              <span className="font-display font-bold text-xs text-muted-foreground truncate">Nutrition</span>
              <span className="font-display font-bold text-sm gradient-text truncate">Recommendation System</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={`nav-link ${pathname === to ? "active" : ""}`}>
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Mobile bottom nav ── */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-card/90 backdrop-blur-xl safe-bottom">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all"
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-200 ${
                  active ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground"
                }`} style={active ? { boxShadow: "0 2px 10px hsl(248 76% 58% / 0.4)" } : {}}>
                  <Icon className="h-4 w-4" />
                </div>
                <span className={`text-[10px] font-semibold transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Spacer so content doesn't hide behind bottom nav on mobile */}
      <div className="sm:hidden h-16" aria-hidden="true" />
    </>
  );
}
