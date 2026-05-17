import { useEffect, useRef, useState } from "react";
import { FiBriefcase, FiGrid, FiHome, FiLogIn, FiUsers } from "react-icons/fi";

import NavItem from "../ui/NavItem";
import FingerprintLoginButton from "../ui/FingerprintLoginButton";

type NavId = "home" | "about" | "career" | "company";

type NavItemData = {
  id: NavId;
  icon: typeof FiHome;
  label: string;
  href: string;
  gradient1: string;
  gradient2: string;
};

const navItems: NavItemData[] = [
  {
    id: "home",
    icon: FiHome,
    label: "Home",
    href: "#home",
    gradient1: "#D6A55A",
    gradient2: "#F4D28C",
  },
  {
    id: "about",
    icon: FiUsers,
    label: "About",
    href: "#about",
    gradient1: "#B67B3F",
    gradient2: "#D9B382",
  },
  {
    id: "career",
    icon: FiBriefcase,
    label: "Career",
    href: "#career",
    gradient1: "#8A5A2B",
    gradient2: "#C18B52",
  },
  {
    id: "company",
    icon: FiGrid,
    label: "Company",
    href: "#company",
    gradient1: "#6B4423",
    gradient2: "#B98A5E",
  },
];

const mobileMenuItems = [
  ...navItems,
  {
    id: "login",
    icon: FiLogIn,
    label: "Login",
    href: "#login",
    gradient1: "#D6A55A",
    gradient2: "#F4D28C",
  },
];

const mobilePositions = [
  "-translate-x-[76px] translate-y-0",
  "-translate-x-[70px] translate-y-[58px]",
  "-translate-x-[32px] translate-y-[106px]",
  "-translate-x-[106px] translate-y-[106px]",
  "-translate-x-[142px] translate-y-[52px]",
];

function Navbar() {
  const activePage: NavId = "home";

  const [hoveredItem, setHoveredItem] = useState<NavId | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;

      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollDifference = currentScrollY - lastScrollY.current;

        if (currentScrollY <= 24) {
          setIsVisible(true);
        } else if (scrollDifference > 8 && currentScrollY > 90) {
          setIsVisible(false);
          setIsMobileMenuOpen(false);
        } else if (scrollDifference < -8) {
          setIsVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });
    };

    lastScrollY.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        pointer-events-none
        fixed
        left-0
        top-3
        z-50
        w-full
        transition-all
        duration-500
        ease-out

        sm:top-4

        ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-[130%] opacity-0"
        }
      `}
    >
      {/* SVG Gooey Filter */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="shadowed-goo">
            <feGaussianBlur
              in="SourceGraphic"
              result="blur"
              stdDeviation="10"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feGaussianBlur in="goo" stdDeviation="3" result="shadow" />
            <feColorMatrix
              in="shadow"
              mode="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 -0.2"
              result="shadow"
            />
            <feOffset in="shadow" dx="1" dy="1" result="shadow" />
            <feBlend in2="shadow" in="goo" result="goo" />
            <feBlend in2="goo" in="SourceGraphic" result="mix" />
          </filter>
        </defs>
      </svg>

      {/* Mobile + Tablet Gooey Menu */}
      <div
        className="
          pointer-events-auto
          absolute
          right-4
          top-0
          h-[170px]
          w-[190px]

          lg:hidden
        "
        style={{ filter: "url(#shadowed-goo)" }}
      >
        {mobileMenuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`
                absolute
                right-0
                top-0
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                border
                border-white/10
                bg-black/25
                text-white
                backdrop-blur-xl
                transition-all
                duration-500
                ease-[cubic-bezier(0.935,0,0.34,1.33)]

                ${
                  isMobileMenuOpen
                    ? `${mobilePositions[index]} scale-100 opacity-100`
                    : "translate-x-0 translate-y-0 scale-50 opacity-0"
                }
                `}
              style={{
                transitionDelay: isMobileMenuOpen ? `${index * 45}ms` : "0ms",
              }}
            >
              <Icon className="text-[1.1rem]" />
            </a>
          );
        })}

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className={`
            absolute
            right-0
            top-0
            z-20
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            bg-black/25
            text-white
            backdrop-blur-xl
            transition-all
            duration-300

            ${
              isMobileMenuOpen
                ? "scale-90 bg-amber-700"
                : "scale-100 hover:scale-110"
            }
          `}
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span
              className={`
                absolute
                h-[2px]
                w-6
                rounded-full
                bg-white
                transition-all
                duration-300

                ${
                  isMobileMenuOpen
                    ? "translate-y-0 rotate-45"
                    : "-translate-y-2 rotate-0"
                }
              `}
            />

            <span
              className={`
                absolute
                h-[2px]
                w-6
                rounded-full
                bg-white
                transition-all
                duration-300

                ${isMobileMenuOpen ? "scale-x-0 opacity-0" : "scale-x-100"}
              `}
            />

            <span
              className={`
                absolute
                h-[2px]
                w-6
                rounded-full
                bg-white
                transition-all
                duration-300

                ${
                  isMobileMenuOpen
                    ? "translate-y-0 -rotate-45"
                    : "translate-y-2 rotate-0"
                }
              `}
            />
          </span>
        </button>
      </div>

      {/* Desktop Navbar */}
      <nav
        aria-label="Primary navigation"
        onMouseLeave={() => setHoveredItem(null)}
        className="
          pointer-events-auto
          mx-auto
          hidden
          w-fit
          items-center
          justify-center
          rounded-full
          border
          border-white/10
          bg-black/20
          px-4
          py-2.5
          shadow-[0_8px_28px_rgba(0,0,0,0.24)]
          backdrop-blur-xl

          lg:flex
        "
      >
        <ul className="flex items-center justify-center gap-2.5">
          {navItems.map((item) => {
            const isExpanded = hoveredItem
              ? hoveredItem === item.id
              : activePage === item.id;

            return (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                href={item.href}
                gradient1={item.gradient1}
                gradient2={item.gradient2}
                isExpanded={isExpanded}
                onMouseEnter={() => setHoveredItem(item.id)}
              />
            );
          })}
        </ul>
      </nav>

      {/* Desktop Login */}
      <div
        className="
          pointer-events-auto
          absolute
          right-5
          top-0
          hidden

          lg:block
        "
      >
        <FingerprintLoginButton />
      </div>
    </header>
  );
}

export default Navbar;
