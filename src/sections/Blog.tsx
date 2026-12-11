
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowUp,
  FaSearch,
  FaClock,
  FaRegCalendarAlt,
  FaBullhorn,
  FaLaptopCode,
  FaPalette,
  FaChartLine,
  FaTimes,
} from "react-icons/fa";

import BlogFeatured from "../assets/images/Collaborative Ruwad Digital Content Studio.png";
import { articles } from "../DATA/blogArticles";

const categories = [
  "الكل",
  "التسويق الرقمي",
  "السوشيال ميديا",
  "تصميم المواقع",
  "الهوية البصرية",
];

const categoryIcons: Record<string, ReactNode> = {
  "التسويق الرقمي": <FaChartLine />,
  "السوشيال ميديا": <FaBullhorn />,
  "تصميم المواقع": <FaLaptopCode />,
  "الهوية البصرية": <FaPalette />,
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "الكل" ||
        article.category === activeCategory;

      const matchesSearch =
        article.title.toLowerCase().includes(normalizedSearch) ||
        article.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const popularArticles = articles.filter((article) => article.popular);

  const topics = [
    {
      title: "التسويق الرقمي",
      description: "استراتيجيات وأفكار لنمو أعمالك.",
      icon: <FaChartLine />,
      category: "التسويق الرقمي",
    },
    {
      title: "السوشيال ميديا",
      description: "محتوى وتواصل يبني علاقة مع جمهورك.",
      icon: <FaBullhorn />,
      category: "السوشيال ميديا",
    },
    {
      title: "تصميم المواقع",
      description: "تجارب رقمية تعكس احترافية مشروعك.",
      icon: <FaLaptopCode />,
      category: "تصميم المواقع",
    },
    {
      title: "الهوية البصرية",
      description: "علامة تجارية لها حضور وشخصية.",
      icon: <FaPalette />,
      category: "الهوية البصرية",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#28232D]">
      {/* Hero */}
      <section className="relative bg-[#F7F4F9]">
        <div className="container grid min-h-[570px] items-center gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div className="relative z-10">
            <div className="mb-7 flex items-center gap-3 text-sm font-bold text-[#A47E3F]">
              <span className="h-[2px] w-9 bg-[#C6A15B]" />
              مدونة رواد الرقمية
            </div>

            <h1 className="max-w-xl text-4xl leading-[1.5] font-bold text-[#430D6D] sm:text-5xl lg:text-[62px]">
              المعرفة تصنع
              <span className="block text-[#C6A15B]">
                فرقًا في نجاحك
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-9 text-gray-600 sm:text-lg">
              مساحة تجمع الأفكار والرؤى والخبرات في عالم التسويق
              الرقمي. نشاركك محتوى يساعدك على تطوير أعمالك
              واتخاذ خطوات أكثر وعيًا نحو النجاح.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#articles"
                className="inline-flex items-center gap-4 bg-[#430D6D] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#32104D]"
              >
                تصفح المقالات
                <FaArrowLeft />
              </a>

              <span className="text-sm text-gray-500">
                أفكار عملية لأعمال تنمو باستمرار
              </span>
            </div>

            <div className="mt-14 flex flex-wrap gap-8 border-t border-[#430D6D]/10 pt-7">
              <div>
                <p className="text-2xl font-bold text-[#430D6D]">
                  {Object.keys(categoryIcons).length.toString().padStart(2, "0")}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  مجالات معرفية
                </p>
              </div>

              <div className="h-12 w-px bg-[#430D6D]/10" />

              <div>
                <p className="text-2xl font-bold text-[#430D6D]">
                  {articles.length.toString().padStart(2, "0")}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  موضوعات متنوعة
                </p>
              </div>

              <div className="h-12 w-px bg-[#430D6D]/10" />

              <div>
                <p className="text-2xl font-bold text-[#430D6D]">
                  01
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  هدفنا: نجاحك
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -right-5 hidden h-28 w-28 border-r-2 border-t-2 border-[#C6A15B] lg:block" />

            <div className="relative overflow-hidden">
              <img
                src={BlogFeatured}
                alt="فريق رواد الرقمية أثناء العمل على صناعة المحتوى"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[490px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#24102F]/65 via-transparent to-transparent" />

              <div className="absolute right-6 bottom-7 left-6 text-white sm:right-9 sm:bottom-9">
                <span className="mb-3 inline-block border-r-2 border-[#C6A15B] pr-3 text-sm font-bold">
                  عالم التسويق والإبداع
                </span>

                <p className="max-w-md text-2xl leading-relaxed font-bold sm:text-3xl">
                  أفكار جديدة، ورؤية مختلفة، وخطوات نحو مستقبل أفضل.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 border-b-2 border-l-2 border-[#C6A15B] lg:block" />
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="container py-20 lg:py-24">
        <div className="grid gap-8 border-b border-gray-200 pb-14 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-8 w-1 bg-[#C6A15B]" />

              <div>
                <p className="text-xs font-bold tracking-widest text-[#A47E3F]">
                  مقال مختار
                </p>

                <h2 className="mt-1 text-2xl font-bold text-[#430D6D]">
                  يستحق وقتك
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-sm font-bold text-[#A47E3F]">
                  {articles[0]?.category}
                </span>

                <h3 className="mt-4 text-2xl leading-relaxed font-bold text-[#430D6D] sm:text-3xl lg:text-4xl">
                  {articles[0]?.title}
                </h3>

                <p className="mt-5 max-w-xl leading-8 text-gray-500">
                  {articles[0]?.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-gray-400">
                  <span className="flex items-center gap-2">
                    <FaRegCalendarAlt className="text-[#C6A15B]" />
                    {articles[0]?.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock className="text-[#C6A15B]" />
                    {articles[0]?.read} قراءة
                  </span>
                </div>

                <a
                  href="#articles"
                  className="mt-7 inline-flex items-center gap-4 border-b border-[#C6A15B] pb-2 text-sm font-bold text-[#430D6D] transition hover:gap-6"
                >
                  استكشف الموضوعات
                  <FaArrowLeft className="text-[#C6A15B]" />
                </a>
              </div>

              <div className="hidden h-44 w-px bg-gray-200 lg:block" />

              <div className="hidden max-w-[180px] text-sm leading-8 text-gray-400 lg:block">
                نؤمن أن المعرفة الجيدة هي بداية كل قرار ناجح.
              </div>
            </div>
          </div>

          {/* Popular Articles */}
          <aside className="border-t border-gray-200 pt-7 lg:border-t-0 lg:border-r lg:pr-7 lg:pt-0">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#430D6D]">
                الأكثر قراءة
              </h3>

              <FaArrowUp className="text-[#C6A15B]" />
            </div>

            <div className="space-y-5">
              {popularArticles.map((article, index) => (
                <div
                  key={article.id}
                  className="flex gap-4 border-b border-gray-100 pb-5 last:border-0"
                >
                  <span className="text-2xl font-bold text-[#C6A15B]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <p className="mb-2 text-xs font-bold text-[#A47E3F]">
                      {article.category}
                    </p>

                    <h4 className="text-sm leading-7 font-bold text-[#430D6D]">
                      {article.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Article Library */}
      <section id="articles" className="bg-[#FAF9FB] py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-bold tracking-widest text-[#A47E3F]">
                مكتبة المعرفة
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#430D6D] sm:text-4xl">
                أحدث المقالات والأفكار
              </h2>

              <p className="mt-4 max-w-xl leading-8 text-gray-500">
                اختر المجال الذي يهمك، واكتشف موضوعات تساعدك
                على تطوير رؤيتك وأعمالك.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <FaSearch className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ابحث عن موضوع..."
                aria-label="ابحث عن مقال"
                className="w-full border border-gray-200 bg-white py-4 pr-11 pl-11 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C6A15B]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="مسح البحث"
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400 hover:text-[#430D6D]"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-b border-gray-200 pb-5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`relative pb-3 text-sm font-bold transition ${
                  activeCategory === category
                    ? "text-[#430D6D] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#C6A15B]"
                    : "text-gray-400 hover:text-[#430D6D]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Articles */}
          <div className="mt-5">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article, index) => (
                <article
                  key={article.id}
                  className="group grid gap-5 border-b border-gray-200 py-8 transition sm:grid-cols-[70px_1fr_auto] sm:items-center sm:gap-7"
                >
                  <span className="text-4xl font-bold text-[#C6A15B]/50 transition group-hover:text-[#C6A15B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-xs">
                      <span className="flex items-center gap-2 font-bold text-[#A47E3F]">
                        {categoryIcons[article.category]}
                        {article.category}
                      </span>

                      <span className="text-gray-300">|</span>

                      <span className="text-gray-400">
                        {article.date}
                      </span>
                    </div>

                    <h3 className="text-xl leading-8 font-bold text-[#430D6D] transition group-hover:text-[#A47E3F] sm:text-2xl">
                      {article.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-sm leading-8 text-gray-500">
                      {article.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                    <span className="flex items-center gap-2 text-xs text-gray-400">
                      <FaClock className="text-[#C6A15B]" />
                      {article.read}
                    </span>

                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#430D6D] transition group-hover:border-[#430D6D] group-hover:bg-[#430D6D] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <FaArrowLeft />
                    </span>
                  </div>
                </article>
              ))
            ) : (
              <div className="py-20 text-center">
                <FaSearch className="mx-auto text-3xl text-[#C6A15B]" />

                <h3 className="mt-5 text-xl font-bold text-[#430D6D]">
                  لم نعثر على مقالات مطابقة
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  جرب البحث بكلمات مختلفة أو اختر تصنيفًا آخر.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("الكل");
                  }}
                  className="mt-5 font-bold text-[#A47E3F] underline underline-offset-4"
                >
                  عرض كل المقالات
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="container py-20 lg:py-24">
        <div className="mb-10">
          <p className="text-sm font-bold tracking-widest text-[#A47E3F]">
            اكتشف مجالاتنا
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#430D6D] sm:text-4xl">
            اقرأ في المجال الذي يهمك
          </h2>
        </div>

        <div className="grid border-t border-gray-200 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <button
              key={topic.title}
              type="button"
              onClick={() => {
                setActiveCategory(topic.category);
                setSearch("");

                document
                  .getElementById("articles")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group border-b border-gray-200 py-8 text-right transition hover:bg-[#FAF9FB] sm:border-l sm:px-6 lg:px-7"
            >
              <span className="text-2xl text-[#C6A15B] transition group-hover:text-[#430D6D]">
                {topic.icon}
              </span>

              <h3 className="mt-5 text-lg font-bold text-[#430D6D]">
                {topic.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {topic.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-3 text-xs font-bold text-[#A47E3F]">
                تصفح المجال
                <FaArrowLeft />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#430D6D]">
        <div className="container flex flex-col justify-between gap-8 py-14 sm:py-16 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#E3C990]">
              لديك فكرة أو مشروع؟
            </p>

            <h2 className="mt-4 text-2xl leading-relaxed font-bold text-white sm:text-3xl">
              دعنا نساعدك على تحويل أفكارك إلى نجاح رقمي.
            </h2>

            <p className="mt-3 leading-8 text-white/70">
              فريق رواد الرقمية مستعد لمساعدتك في بناء حضور
              احترافي يليق بطموحاتك.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-4 bg-[#C6A15B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#AE8846]"
          >
            تواصل معنا
            <FaArrowLeft />
          </Link>
        </div>
      </section>
    </main>
  );
}