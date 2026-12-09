
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaSnapchatGhost,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

import logo from "../assets/images/logo.png";

const navigationLinks = [
  { label: "الرئيسية", to: "/" },
  { label: "من نحن", to: "/about" },
  { label: "أهدافنا", to: "/goals" },
  { label: "خدماتنا", to: "/services" },
  { label: "مدوناتنا", to: "/blog" },
  { label: "تواصل معنا", to: "/contact" },
];

const serviceLinks = [
  "خدمات السوشيال ميديا",
  "خدمات تصميم وتطوير المواقع",
  "خدمات الجرافيك",
  "خدمات التصوير",
];

const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    url: "https://www.facebook.com/ruaadalraqamia.sa/",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/ruaad_alraqamia/",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/ruaadalraqamia/",
  },
  {
    name: "X",
    icon: FaTwitter,
    url: "https://x.com/ruaad_alraqamia",
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    url: "https://www.tiktok.com/@ruaad_alraqamia",
  },
  {
    name: "Snapchat",
    icon: FaSnapchatGhost,
    url: null,
  },
  {
    name: "Pinterest",
    icon: FaPinterestP,
    url: null,
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    url: "https://www.youtube.com/channel/UCAhJH0F7Llw1FElkY6SS",
  },
];

export default function Footer() {
  return (
    <footer className="bg-soft-lavender text-primary">
      <div className="container mx-auto py-14">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-[90px] w-[110px] shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
                <img
                  src={logo}
                  alt="مؤسسة رواد الرقمية"
                  className="max-h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xl font-bold text-primary">
                  رواد الرقمية
                </span>

                <span className="text-xs leading-6 text-primary/80">
                  للدعاية والإعلان
                  <br />
                  المملكة العربية السعودية
                </span>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-8 text-primary/80">
              مؤسسة رواد الرقمية للدعاية والإعلان، نقدم حلولاً
              إبداعية في مجال التصميم والتسويق الرقمي والإعلان.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return social.url ? (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-300 hover:-translate-y-1 hover:border-green hover:bg-green hover:text-black"
                  >
                    <Icon size={17} />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    aria-label={`${social.name} - الرابط غير متوفر`}
                    title={`${social.name} - الرابط غير متوفر`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary/40"
                  >
                    <Icon size={17} />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-primary">
              روابط الموقع
            </h3>

            <ul className="flex flex-col gap-4">
              {navigationLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-2 text-sm text-primary/80 transition-colors duration-300 hover:text-green"
                  >
                    <FaArrowLeft size={11} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-primary">
              خدماتنا
            </h3>

            <ul className="flex flex-col gap-4">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm text-primary/80 transition-colors duration-300 hover:text-green"
                  >
                    <FaArrowLeft size={11} />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-primary">
              تواصل معنا
            </h3>

            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-green" />

                <span className="text-sm leading-7 text-primary/80">
                  ابن قدامه المقدسي، حي نبلاء،
                  المدينة المنورة، السعودية
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-green" />

                <a
                  href="tel:00966541430116"
                  dir="ltr"
                  className="text-sm text-primary/80 transition-colors hover:text-green"
                >
                  00966541430116
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-green" />

                <a
                  href="mailto:sales@ruaadalraqamia.com"
                  className="break-all text-sm text-primary/80 transition-colors hover:text-green"
                >
                  sales@ruaadalraqamia.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-primary/20 pt-7 text-center md:flex-row">
          <p className="text-sm text-primary/80">
            جميع الحقوق محفوظة لدى مؤسسة رواد الرقمية 2026
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              to="/pages/privacy-policy"
              className="text-sm text-primary/80 transition-colors hover:text-green"
            >
              Privacy Policy
            </Link>

            <Link
              to="/pages/terms-and-conditions"
              className="text-sm text-primary/80 transition-colors hover:text-green"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
