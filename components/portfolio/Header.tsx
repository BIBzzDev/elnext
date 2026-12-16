
"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const links = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: [0, 0.2, 0.5],
      }
    );

    links.forEach(({ id }) => {
      const section = document.getElementById(id);

      if (section) observer.observe(section);
    });

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const navigate = (id: string) => {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] px-5 sm:px-10 lg:px-16">
        <nav
          className={`relative mx-auto flex max-w-[1440px] items-center justify-center transition-all duration-500 ${
            scrolled ? "h-20" : "h-24"
          }`}
        >
          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.055] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-2xl md:flex">
            {links.map((link) => {
              const isActive = active === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  className={`group relative rounded-full px-4 py-2.5 text-[12px] font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                      : "text-zinc-400 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute bottom-1 left-1/2 h-px -translate-x-1/2 bg-white transition-all duration-300 ${
                      isActive
                        ? "w-4 opacity-100"
                        : "w-0 opacity-0 group-hover:w-4 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-colors hover:bg-white/[0.14] md:hidden"
          >
            <FontAwesomeIcon
              icon={menuOpen ? faXmark : faBars}
              className="text-base"
            />
          </button>
        </nav>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[90] flex flex-col justify-center bg-[#08090D]/95 px-8 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <p className="mb-8 text-[10px] font-medium uppercase tracking-[4px] text-zinc-500">
          Navigation
        </p>

        <div className="flex flex-col">
          {links.map((link, index) => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`flex items-center gap-5 border-b border-white/[0.08] py-5 text-left text-3xl font-medium tracking-tight transition-colors ${
                active === link.id
                  ? "text-white"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              <span className="font-mono text-xs text-zinc-600">
                0{index + 1}
              </span>

              {link.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
