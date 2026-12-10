import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaArrowLeft } from "react-icons/fa";

import logo from "../assets/images/logo.png";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "أهدافنا", href: "/goals" },
  { label: "خدماتنا", href: "/services" },
  { label: "مدوناتنا", href: "/blog" },
  { label: "اتصل بنا", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-soft-lavender/95 backdrop-blur-md">
      <nav className="container mx-auto flex min-h-[96px] min-w-0 items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          <img
            src={logo}
            alt="مؤسسة رواد الرقمية للدعاية والإعلان"
            className="h-14 w-auto shrink-0 object-contain sm:h-[76px]"
          />

          <div className="flex flex-col gap-1">
            <span className="text-xl font-bold text-primary">رواد الرقمية</span>

            <span className="text-sm font-medium text-primary">
              للدعاية والإعلان — المملكة العربية السعودية
            </span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-3 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === "/"}
                className={({ isActive }) =>
                  `group relative flex items-center px-3 py-3 text-[16px] font-bold transition-colors duration-300 ${
                    isActive ? "text-green" : "text-primary hover:text-black"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute bottom-1 right-3 h-[2px] rounded-full bg-green transition-all duration-300 ${
                        isActive
                          ? "w-[calc(100%-24px)]"
                          : "w-0 group-hover:w-[calc(100%-24px)]"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Contact Button */}
        <NavLink
          to="/contact"
          className="hidden items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-green hover:text-black lg:inline-flex"
        >
          اطلب استشاراتك الآن
          <FaArrowLeft size={13} />
        </NavLink>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-green text-primary transition-colors hover:bg-green lg:hidden"
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`absolute right-0 top-full w-full overflow-hidden bg-soft-lavender shadow-lg transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible max-h-[550px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <ul className="container mx-auto flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-4 text-base font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-soft-green text-green"
                      : "text-primary hover:bg-soft-green hover:text-black"
                  }`
                }
              >
                {link.label}
                <span className="h-2 w-2 rounded-full bg-green opacity-0 transition-opacity duration-300" />
              </NavLink>
            </li>
          ))}

          <li className="pt-3">
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-green hover:text-black"
            >
              اطلب استشاراتك الآن
              <FaArrowLeft size={13} />
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
