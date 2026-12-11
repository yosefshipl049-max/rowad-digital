
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBullhorn,
  FaLaptopCode,
  FaPalette,
  FaChartLine,
  FaCamera,
  FaUtensils,
  FaMapMarkerAlt,
  FaArrowLeft,
} from "react-icons/fa";

import ServicesImage from "../assets/images/Digital Marketing Workspace with Growth Analytics.png";

const services = [
  {
    number: "01",
    title: "إدارة السوشيال ميديا",
    description:
      "نبني حضورًا رقميًا قويًا لعلامتك التجارية من خلال محتوى مدروس وإدارة احترافية لحسابات التواصل الاجتماعي.",
    icon: FaBullhorn,
    keyword: "SOCIAL MEDIA",
  },
  {
    number: "02",
    title: "تصميم وتطوير المواقع",
    description:
      "نصمم مواقع عصرية تجمع بين سهولة الاستخدام والهوية البصرية المميزة لتقديم تجربة رقمية تليق بنشاطك.",
    icon: FaLaptopCode,
    keyword: "WEB DEVELOPMENT",
  },
  {
    number: "03",
    title: "التصميم الجرافيكي",
    description:
      "نحوّل أفكارك إلى تصاميم إبداعية تعبّر عن شخصية علامتك التجارية وتترك انطباعًا واضحًا.",
    icon: FaPalette,
    keyword: "GRAPHIC DESIGN",
  },
  {
    number: "04",
    title: "الدعم وتكبير الحسابات",
    description:
      "نعمل على تطوير حساباتك وتحسين حضورك والوصول إلى الجمهور المناسب باستراتيجية واضحة.",
    icon: FaChartLine,
    keyword: "ACCOUNT GROWTH",
  },
  {
    number: "05",
    title: "التصوير الاحترافي",
    description:
      "نقدم محتوى بصريًا احترافيًا يبرز تفاصيل منتجاتك وخدماتك ويمنح علامتك صورة مميزة.",
    icon: FaCamera,
    keyword: "PHOTOGRAPHY",
  },
  {
    number: "06",
    title: "تسويق المطاعم والمقاهي",
    description:
      "نساعد المطاعم والمقاهي على إبراز هويتها والوصول إلى عملائها من خلال حلول تسويقية مناسبة.",
    icon: FaUtensils,
    keyword: "FOOD MARKETING",
  },
  {
    number: "07",
    title: "إدارة Google Maps",
    description:
      "نعزز ظهور نشاطك التجاري على خرائط جوجل ونسهّل على العملاء العثور عليك والوصول إليك.",
    icon: FaMapMarkerAlt,
    keyword: "GOOGLE MAPS",
  },
];

export default function HomeServices() {
  const [activeService, setActiveService] = useState(0);

  const currentService = services[activeService];
  const ActiveIcon = currentService.icon;

  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-[#430D6D] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-[clamp(16px,5vw,75px)]">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#C6A15B]" />
              <span className="text-sm font-semibold tracking-wide text-[#C6A15B]">
                ماذا نقدم لك؟
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-[1.5] text-white sm:text-4xl md:text-5xl">
              أفكار تصنع الفرق،
              <span className="text-[#C6A15B]"> وخدمات تصنع النجاح.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-white/65 md:text-base">
            نقدم حلولًا رقمية وتسويقية متكاملة تساعد علامتك التجارية على
            الوصول إلى جمهورها وصناعة حضور يستحق أن يُرى.
          </p>
        </div>

        {/* Interactive Services */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Services Navigation */}
          <div className="flex flex-col">
            <div className="mb-5 flex items-center justify-between border-b border-white/20 pb-4">
              <span className="text-xs font-semibold tracking-widest text-white/55">
                EXPLORE OUR SERVICES
              </span>

              <span className="text-sm text-[#C6A15B]">
                {String(activeService + 1).padStart(2, "0")} / 07
              </span>
            </div>

            <div className="flex flex-col">
              {services.map((service, index) => {
                const isActive = activeService === index;
                const Icon = service.icon;

                return (
                  <button
                    key={service.number}
                    type="button"
                    onClick={() => setActiveService(index)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center gap-4 border-b border-white/15 py-5 text-right transition-all duration-300 sm:py-6 ${
                      isActive
                        ? "text-[#C6A15B]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    <span
                      className={`w-8 shrink-0 text-sm transition-colors ${
                        isActive ? "text-[#C6A15B]" : "text-white/35"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span
                      className={`flex-1 text-base font-semibold transition-all duration-300 sm:text-lg ${
                        isActive ? "translate-x-[-4px]" : ""
                      }`}
                    >
                      {service.title}
                    </span>

                    <Icon
                      className={`shrink-0 text-lg transition-all duration-300 ${
                        isActive
                          ? "text-[#C6A15B]"
                          : "text-white/35 group-hover:text-white"
                      }`}
                    />

                    <FaArrowLeft
                      className={`shrink-0 text-xs transition-all duration-300 ${
                        isActive
                          ? "translate-x-[-3px] opacity-100"
                          : "translate-x-2 opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Service Presentation */}
          <div className="relative flex min-h-[450px] flex-col overflow-hidden bg-white sm:min-h-[520px]">
            <div className="relative min-h-[250px] flex-1 overflow-hidden sm:min-h-[320px]">
              <img
                src={ServicesImage}
                alt="خدمات التسويق الرقمي"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#24102F]/90 via-[#24102F]/10 to-transparent" />

              <div className="absolute right-6 top-6 flex items-center gap-3 sm:right-9 sm:top-9">
                <span className="flex h-11 w-11 items-center justify-center bg-[#C6A15B] text-[#430D6D]">
                  <ActiveIcon className="text-lg" />
                </span>

                <span className="text-xs font-semibold tracking-[2px] text-white">
                  {currentService.keyword}
                </span>
              </div>

              <div className="absolute bottom-7 right-6 left-6 sm:bottom-9 sm:right-9 sm:left-9">
                <span className="mb-3 block text-5xl font-bold text-white/40 sm:text-6xl">
                  {currentService.number}
                </span>

                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {currentService.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-9">
              <p className="max-w-lg text-sm leading-8 text-[#4B5966]">
                {currentService.description}
              </p>

              <Link
                to="/services"
                className="inline-flex shrink-0 items-center gap-3 text-sm font-bold text-[#430D6D] transition-colors hover:text-[#C6A15B]"
              >
                اكتشف خدماتنا
                <FaArrowLeft />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/20 pt-7 sm:flex-row sm:items-center">
          <p className="text-sm leading-7 text-white/65">
            كل مشروع له احتياجاته، ونحن نبدأ بفهمها قبل تقديم الحل المناسب.
          </p>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-3 border border-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#C6A15B] transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#430D6D]"
          >
            ابدأ مشروعك معنا
            <FaArrowLeft />
          </Link>
        </div>

      </div>
    </section>
  );
}
