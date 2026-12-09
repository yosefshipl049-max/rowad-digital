
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaAward,
  FaBullseye,
  FaChartLine,
  FaLightbulb,
  FaTrophy,
  FaQuoteRight,
} from "react-icons/fa";

import AboutBackground from "../assets/images/RUAAD ALRAQAMIA Modern Office Reception.png";

import MohamedImage from "../assets/images/e0fb169893 (1).jpg";
import KhaledImage from "../assets/images/dfbc938990 (1).jpg";
import AymanImage from "../assets/images/dccb3bdc75 (1).jpg";
import MajedImage from "../assets/images/29df84fd95-1.jpg";

type CounterProps = {
  target: number;
  duration?: number;
};

function Counter({ target, duration = 1800 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.8 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frameId = 0;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [started, target, duration]);

  return <span ref={counterRef}>{count}</span>;
}

const highlights = [
  {
    icon: FaLightbulb,
    text: "تقدم حلول تسويقية مبتكرة لتعزيز الوجود الرقمي وتحقيق النمو.",
  },
  {
    icon: FaChartLine,
    text: "نساعد الشركات على تحسين حضورها الرقمي من خلال استراتيجيات فعالة.",
  },
  {
    icon: FaBullseye,
    text: "هي شريكك في النجاح الرقمي عبر استراتيجيات تسويقية مبتكرة وفعالة.",
  },
  {
    icon: FaAward,
    text: "نقدم حلول تسويقية رقمية مخصصة تساهم في نمو الأعمال.",
  },
];

const brandPlaceholders = Array.from({ length: 6 }, (_, index) => index);

const testimonials = [
  {
    name: "ا/ محمد ربيع",
    image: MohamedImage,
    text: "انا عندي متجر إلكتروني ورواد الرقمية مسكوا لي السوشيال ميديا وصراحة فرق كبير والله من أول أسبوع متابعة وتفاعل غير",
  },
  {
    name: "ا/ خالد احمد",
    image: KhaledImage,
    text: "إذا تبي تسويق رقمي صح وتبي ناس يشتغلون من قلب تواصل مع رواد الرقمية أنا جربتهم بنفسي وراضي 100% مبدعين بمعنى الكلمة",
  },
  {
    name: "م/ ايمن سليمان",
    image: AymanImage,
    text: "تعاملت مع رواد الرقمية لتصميم موقع إلكتروني وحقيقة فاجأوني بالتصميم العصري والخدمة السريعة وارتحت لهم من أول تواصل ومستر معاهم على طول ان شاء الله.",
  },
  {
    name: "ا/ ماجد عبدالله",
    image: MajedImage,
    text: "اللي يدور تصوير احترافي وشغل إعلانات مضبوط لا يفوتكم رواد الرقمية شغلهم نظيييف وإبداعهم والله يفوق الوصف",
  },
];

export default function About() {
  return (
    <main className="overflow-hidden bg-white">

      {/* Page Introduction */}
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-white sm:min-h-[480px]">
        <img
          src={AboutBackground}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-white via-white/95 via-[48%] to-transparent max-md:bg-white/90" />

        <div className="container mx-auto py-20">
          <div className="max-w-[650px] text-right">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A15B]" />
              <span className="text-sm font-bold text-[#C6A15B]">
                مؤسسة رواد الرقمية للدعاية والإعلان
              </span>
            </div>

            <h1 className="text-4xl leading-[1.5] font-bold text-primary sm:text-5xl lg:text-6xl">
              من نحن
              <span className="mt-2 block text-[#C6A15B]">
                نصنع النجاح بالإبداع
              </span>
            </h1>

            <p className="mt-6 max-w-[570px] text-sm leading-8 text-primary/70 sm:text-base sm:leading-9">
              نحن في رواد الرقمية نؤمن بأهمية التميز والابتكار في كل مشروع
              نعمل عليه. نقدم حلولاً إبداعية تسهم في تعزيز العلامات التجارية،
              مع التركيز على الجودة والاحترافية في تنفيذ كل خطوة، بدءاً من
              التصميم وحتى تحقيق النتائج المرجوة.
            </p>
          </div>
        </div>
      </section>

      {/* About Details */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">

            {/* About text */}
            <div className="text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  من نحن
                </span>
              </div>

              <h2 className="text-3xl leading-[1.5] font-bold text-primary sm:text-4xl">
                رواد الرقمية للدعاية والإعلان
              </h2>

              <p className="mt-7 text-sm leading-9 text-primary/70 sm:text-base">
                رواد الرقمية للدعاية والإعلان هي مؤسسة متخصصة في تقديم حلول
                تسويقية مبتكرة تساعد الشركات على بناء وتعزيز حضورها الرقمي
                بشكل متميز. تأسست مؤسستنا في مجال التسويق الرقمي منذ أكثر من
                12 عاماً، حيث عملنا مع أكثر من 240 شركة في مختلف الصناعات
                لتقديم استراتيجيات تسويقية رقمية فعالة تساهم في تحقيق أهدافهم
                التجارية والنمو المستدام.
              </p>

              <p className="mt-5 text-sm leading-9 text-primary/70 sm:text-base">
                خبرتنا الطويلة في السوق تساعدنا على تقديم خدمات متكاملة تشمل
                التسويق عبر محركات البحث والإعلان على منصات التواصل الاجتماعي
                وتصميم المواقع الإلكترونية وتحليل البيانات لتقديم حلول مخصصة
                تعزز من أداء الأعمال. نحن نؤمن بأهمية التفاعل الفعال مع الجمهور
                المستهدف وتوظيف استراتيجيات تسويقية مدروسة تحقق نتائج ملموسة
                تؤدي إلى نمو مستدام ونجاح طويل الأمد.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-col gap-5">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex items-start gap-5 rounded-xl border border-primary/10 bg-white p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/50 hover:shadow-[0_10px_35px_rgba(67,13,109,0.06)] sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/10 transition-colors duration-300 group-hover:bg-primary">
                      <Icon className="text-xl text-[#C6A15B]" />
                    </div>

                    <p className="pt-1 text-sm leading-8 text-primary/80 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Statistics */}
          <div className="mt-20 grid grid-cols-1 gap-6 border-t border-primary/10 pt-10 sm:grid-cols-2">

            <div className="flex items-center justify-center gap-5 rounded-xl bg-[#F5EEFA] px-6 py-8 sm:justify-start sm:px-10">
              <FaAward className="text-4xl text-[#C6A15B]" />

              <div className="text-right">
                <div className="flex items-center gap-2 text-4xl font-bold text-primary">
                  <Counter target={12} />
                  <span className="text-[#C6A15B]">+</span>
                </div>

                <p className="mt-2 text-sm text-primary/65">
                  سنوات الخبرة
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-5 rounded-xl bg-[#F5EEFA] px-6 py-8 sm:justify-start sm:px-10">
              <FaTrophy className="text-4xl text-[#C6A15B]" />

              <div className="text-right">
                <div className="flex items-center gap-2 text-4xl font-bold text-primary">
                  <Counter target={32} />
                  <span className="text-[#C6A15B]">+</span>
                </div>

                <p className="mt-2 text-sm text-primary/65">
                  الجوائز والأوسمة
                </p>
              </div>
            </div>

          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-8 text-primary/70 sm:text-base">
            لدينا خبرة تزيد عن 12 عاماً في مجال التسويق الرقمي، وساهمنا في
            مساعدة أكثر من 240 شركة على تنمية أعمالها.
          </p>
        </div>
      </section>

      {/* Brands */}
      <section className="bg-[#F5EEFA]/50 py-20 sm:py-24">
        <div className="container mx-auto">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-[#C6A15B]">
              شركاء النجاح
            </span>

            <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">
              علامات تجارية نعمل معها
            </h2>

            <p className="mt-4 text-sm leading-8 text-primary/65 sm:text-base">
              نؤمن بأن النجاح يبدأ بشراكة قوية ورؤية مشتركة.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brandPlaceholders.map((item) => (
              <div
                key={item}
                className="flex min-h-[115px] items-center justify-center rounded-xl border border-primary/10 bg-white px-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/50"
              >
                <span className="text-sm font-bold tracking-wide text-primary/35">
                  شعار العلامة
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-primary/45">
            أماكن مخصصة لإضافة شعارات العلامات التجارية عند توفرها.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full border border-primary/[0.05]"
        />

        <div className="container mx-auto">
          <div
            dir="ltr"
            className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20"
          >
            {/* Image - Left */}
            <div
              dir="rtl"
              className="relative mx-auto w-full max-w-[600px] lg:mx-0"
            >
              <div className="relative pb-8 pl-5 sm:pb-10 sm:pl-9">

                {/* Image frame */}
                <div className="relative overflow-hidden rounded-tl-[100px] rounded-br-[100px] border border-primary/10 bg-soft-lavender p-2 sm:p-3">
                  <img
                    src={AboutBackground}
                    alt="بيئة العمل في رواد الرقمية"
                    className="h-[340px] w-full rounded-tl-[90px] rounded-br-[90px] object-cover sm:h-[420px] lg:h-[460px]"
                  />

                  <div className="absolute inset-2 rounded-tl-[90px] rounded-br-[90px] ring-1 ring-white/40 sm:inset-3" />

                  <div className="absolute inset-x-3 bottom-3 h-28 bg-gradient-to-t from-primary/60 to-transparent sm:inset-x-4 sm:bottom-4" />
                </div>

                {/* Gold frame detail */}
                <div className="absolute -left-1 top-12 h-24 w-[3px] bg-[#C6A15B] sm:h-32" />

                <div className="absolute bottom-8 right-0 h-20 w-20 border-b-2 border-r-2 border-[#C6A15B] sm:h-28 sm:w-28" />

                {/* Image label */}
                <div className="absolute bottom-12 left-0 flex items-center gap-3 border-r-[3px] border-[#C6A15B] bg-white px-4 py-3 shadow-[0_12px_35px_rgba(67,13,109,0.12)] sm:bottom-14 sm:px-5 sm:py-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-primary text-[#C6A15B]">
                    <FaLightbulb className="text-lg" />
                  </div>

                  <div className="text-right">
                    <span className="block text-[9px] font-bold tracking-[0.2em] text-[#C6A15B]">
                      ROUAD DIGITAL
                    </span>

                    <span className="mt-1 block text-xs font-bold text-primary sm:text-sm">
                      خبرة تصنع الفرق
                    </span>
                  </div>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-7 flex items-center justify-between border-t border-primary/10 pt-4 text-[9px] font-bold tracking-[0.18em] text-primary/40 sm:text-[10px]"
              >
                <span>EXPERIENCE &amp; CREATIVITY</span>
                <span>RUOAD ALRAQAMIA</span>
              </div>
            </div>

            {/* Text - Right */}
            <div dir="rtl" className="text-right">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C6A15B]" />

                <span className="text-sm font-bold text-[#C6A15B]">
                  تجاربنا
                </span>

                <span
                  dir="ltr"
                  className="text-[10px] font-medium tracking-[0.2em] text-primary/35"
                >
                  02 / EXPERIENCE
                </span>
              </div>

              <h2 className="text-3xl leading-[1.5] font-bold text-primary sm:text-4xl lg:text-[42px]">
                تجاربنا وخبراتنا

                <span className="mt-1 block text-[#C6A15B]">
                  نصنع قيمة تتجاوز التوقعات
                </span>
              </h2>

              <div className="my-6 flex items-center gap-2">
                <span className="h-[2px] w-12 bg-[#C6A15B]" />
                <span className="h-[2px] w-5 bg-primary/15" />
                <span className="h-[2px] w-2 bg-primary/10" />
              </div>

              <p className="text-[13px] leading-[2.2] text-primary/75 sm:text-sm sm:leading-[2.2]">
                نحن في رواد الرقمية نعمل على تقديم حلول مبتكرة تواكب أحدث
                الاتجاهات في عالم الدعاية والإعلان، حيث ندمج الإبداع مع
                الاحترافية لتوفير أفضل النتائج التي تلبي احتياجات عملائنا
                في كل خطوة.
              </p>

              <p className="mt-4 text-[13px] leading-[2.2] text-primary/65 sm:text-sm sm:leading-[2.2]">
                في رواد الرقمية، نحرص على تقديم حلول مبتكرة ومتكاملة في مجال
                الدعاية والإعلان، حيث نعمل على تعزيز تأثير العلامات التجارية
                من خلال استراتيجيات مدروسة ومواكبة لأحدث الاتجاهات، مع التركيز
                على الجودة والتميز في كل جانب من جوانب عملنا.
              </p>

              {/* Experience principles */}
              <div className="mt-8 grid grid-cols-3 gap-3 border-y border-primary/10 py-5">
                <div className="text-center">
                  <FaLightbulb className="mx-auto text-xl text-[#C6A15B]" />
                  <span className="mt-2 block text-[11px] font-bold text-primary sm:text-xs">
                    الإبداع
                  </span>
                </div>

                <div className="border-x border-primary/10 text-center">
                  <FaAward className="mx-auto text-xl text-[#C6A15B]" />
                  <span className="mt-2 block text-[11px] font-bold text-primary sm:text-xs">
                    الاحترافية
                  </span>
                </div>

                <div className="text-center">
                  <FaChartLine className="mx-auto text-xl text-[#C6A15B]" />
                  <span className="mt-2 block text-[11px] font-bold text-primary sm:text-xs">
                    التطور
                  </span>
                </div>
              </div>

              <Link
                to="/services"
                className="group mt-8 inline-flex min-h-[50px] items-center gap-7 border-r-[3px] border-[#C6A15B] bg-primary px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6A15B] hover:text-primary hover:shadow-[0_12px_25px_rgba(67,13,109,0.15)] sm:text-sm"
              >
                اكتشف خدماتنا

                <span className="flex h-7 w-7 items-center justify-center border border-white/30 transition-colors duration-300 group-hover:border-primary/30">
                  <FaArrowLeft className="text-[10px] transition-transform duration-300 group-hover:-translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-[#F5EEFA]/50 py-20 sm:py-24">
        <div className="container mx-auto">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-[#C6A15B]">
              آراء عملائنا
            </span>

            <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">
              شركاء النجاح يتحدثون عنا
            </h2>

            <p className="mt-4 text-sm leading-8 text-primary/65 sm:text-base">
              ثقة عملائنا وتقييم تجاربهم جزء أساسي من رحلتنا.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="group relative flex h-full flex-col border border-primary/10 bg-white p-6 text-right transition-all duration-300 hover:-translate-y-2 hover:border-[#C6A15B]/50 hover:shadow-[0_15px_40px_rgba(67,13,109,0.07)] sm:p-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-primary/30">
                    0{index + 1}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center bg-[#C6A15B]/10 text-[#C6A15B] transition-colors duration-300 group-hover:bg-primary group-hover:text-[#C6A15B]">
                    <FaQuoteRight className="text-sm" />
                  </div>
                </div>

                <p className="flex-1 text-[13px] leading-8 text-primary/75">
                  {item.text}
                </p>

                <div className="mt-7 flex items-center gap-3 border-t border-primary/10 pt-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-[#C6A15B]/50 object-cover"
                  />

                  <div className="text-right">
                    <span className="text-sm font-bold text-primary">
                      {item.name}
                    </span>

                    <span className="mt-2 block h-[2px] w-8 bg-[#C6A15B] transition-all duration-300 group-hover:w-14" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
