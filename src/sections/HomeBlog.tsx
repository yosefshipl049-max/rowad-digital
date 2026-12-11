
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaRegCalendarAlt,
  FaBookOpen,
} from "react-icons/fa";

import BlogFeatured from "../assets/images/Collaborative Ruwad Digital Content Studio.png";
import { articles } from "../data/blogArticles";

export default function HomeBlog() {
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 3);

  if (!featuredArticle) return null;

  return (
    <section
      dir="rtl"
      className="overflow-hidden bg-[#F7F4F9] py-20 sm:py-24 lg:py-28"
    >
      <div className="container mx-auto">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A15B]" />
              <span className="text-sm font-bold text-[#A47E3F]">
                المعرفة والإبداع
              </span>
            </div>

            <h2 className="text-3xl leading-[1.5] font-bold text-[#430D6D] sm:text-4xl lg:text-[42px]">
              من مدونتنا
              <span className="mr-3 text-[#C6A15B]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-8 text-[#430D6D]/60 sm:text-base">
              أفكار ورؤى وخبرات تساعدك على تطوير مشروعك
              ومواكبة عالم التسويق الرقمي.
            </p>
          </div>

          <Link
            to="/blog"
            className="group inline-flex w-fit items-center gap-4 border-b border-[#C6A15B] pb-3 text-sm font-bold text-[#430D6D] transition-colors hover:text-[#A47E3F]"
          >
            اكتشف جميع المقالات
            <FaArrowLeft className="text-[#C6A15B] transition-transform duration-300 group-hover:-translate-x-2" />
          </Link>
        </div>

        {/* Editorial Layout */}
        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Featured Article */}
          <Link
            to="/blog"
            className="group relative block min-h-[390px] overflow-hidden bg-[#24102F] sm:min-h-[480px] lg:min-h-[510px]"
          >
            <img
              src={BlogFeatured}
              alt="فريق رواد الرقمية أثناء العمل على صناعة المحتوى"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#1D1028]/95 via-[#1D1028]/25 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9 lg:p-10">
              <span className="inline-flex border-r-2 border-[#C6A15B] bg-white/10 px-4 py-2 text-xs font-bold text-[#E7CB96] backdrop-blur-sm">
                {featuredArticle.category}
              </span>

              <h3 className="mt-5 max-w-2xl text-2xl leading-[1.7] font-bold sm:text-3xl lg:text-[34px]">
                {featuredArticle.title}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-8 text-white/75">
                {featuredArticle.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-5">
                <div className="flex flex-wrap items-center gap-5 text-xs text-white/65">
                  <span className="flex items-center gap-2">
                    <FaRegCalendarAlt className="text-[#D6B779]" />
                    {featuredArticle.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock className="text-[#D6B779]" />
                    {featuredArticle.read}
                  </span>
                </div>

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#430D6D]">
                  <FaArrowLeft />
                </span>
              </div>
            </div>
          </Link>

          {/* Latest Articles */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#430D6D]/10 pb-5">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#A47E3F]">
                  LATEST ARTICLES
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#430D6D]">
                  أحدث الموضوعات
                </h3>
              </div>

              <FaBookOpen className="text-2xl text-[#C6A15B]" />
            </div>

            {latestArticles.map((article, index) => (
              <Link
                to="/blog"
                key={article.id}
                className="group flex flex-1 flex-col justify-center border border-[#430D6D]/10 bg-white p-6 transition-all duration-300 hover:-translate-x-1 hover:border-[#C6A15B]/60 hover:shadow-[0_12px_35px_rgba(67,13,109,0.06)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#A47E3F]">
                    {article.category}
                  </span>

                  <span className="text-3xl font-bold text-[#C6A15B]/40 transition-colors group-hover:text-[#C6A15B]">
                    0{index + 2}
                  </span>
                </div>

                <h4 className="mt-5 text-lg leading-8 font-bold text-[#430D6D] transition-colors group-hover:text-[#A47E3F] sm:text-xl">
                  {article.title}
                </h4>

                <p className="mt-3 text-sm leading-8 text-[#430D6D]/60">
                  {article.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#430D6D]/10 pt-5">
                  <div className="flex items-center gap-4 text-xs text-[#430D6D]/45">
                    <span className="flex items-center gap-2">
                      <FaRegCalendarAlt className="text-[#C6A15B]" />
                      {article.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <FaClock className="text-[#C6A15B]" />
                      {article.read}
                    </span>
                  </div>

                  <FaArrowLeft className="text-sm text-[#C6A15B] transition-transform duration-300 group-hover:-translate-x-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-9 flex flex-col items-center justify-between gap-5 border-t border-[#430D6D]/10 pt-7 sm:flex-row">
          <p className="text-sm text-[#430D6D]/60">
            اكتشف المزيد من الأفكار والمقالات في مدونة رواد الرقمية.
          </p>

          <Link
            to="/blog"
            className="group inline-flex items-center gap-3 bg-[#430D6D] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#430D6D]"
          >
            تصفح المدونة
            <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}