
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaAward,
  FaTrophy,
  FaPlus,
  FaQuoteRight,
} from "react-icons/fa";

import AboutBackground from "../assets/images/RUAAD ALRAQAMIA Modern Office Reception.png";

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
      { threshold: 0.5 },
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

export default function HomeAbout() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 -z-10 h-[420px] w-[420px] rounded-full border border-primary/[0.06]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-32 -z-10 h-[300px] w-[300px] rounded-full border border-primary/[0.06]"
      />

      <div className="container mx-auto">
        <div
          dir="ltr"
          className="grid min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16"
        >
          {/* Image - Left */}
          <div
            dir="rtl"
            className="relative mx-auto w-full min-w-0 max-w-[620px] lg:mx-0"
          >
            <div className="relative pl-5 pb-8 sm:pl-9 sm:pb-10">
              {/* Main image */}
              <div className="relative overflow-hidden rounded-tl-[110px] rounded-br-[110px] border border-primary/10 bg-soft-lavender p-2 sm:p-3">
                <img
                  src={AboutBackground}
                  alt="مقر مؤسسة رواد الرقمية"
                  className="h-[340px] w-full rounded-tl-[100px] rounded-br-[100px] object-cover sm:h-[440px] lg:h-[490px]"
                />

                <div className="absolute inset-2 rounded-tl-[100px] rounded-br-[100px] ring-1 ring-white/40 sm:inset-3" />
              </div>

              {/* Gold accent */}
              <div className="absolute -left-1 top-16 h-24 w-[3px] bg-[#C6A15B] sm:h-32" />

              <div className="absolute bottom-8 right-0 h-20 w-20 border-b border-r-2 border-[#C6A15B] sm:h-28 sm:w-28" />

              {/* Image identity card */}
              <div className="absolute -bottom-1 left-0 flex items-center gap-4 border border-primary/10 bg-white px-5 py-4 shadow-[0_12px_40px_rgba(67,13,109,0.10)] sm:px-6 sm:py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary text-[#C6A15B] sm:h-12 sm:w-12">
                  <FaQuoteRight className="text-lg" />
                </div>

                <div className="text-right">
                  <span
                    dir="ltr"
                    className="block text-[9px] font-bold tracking-[0.22em] text-[#C6A15B]"
                  >
                    ROUAD DIGITAL
                  </span>

                  <span className="mt-1 block text-sm font-bold text-primary sm:text-base">
                    نصنع حضوراً يليق بك
                  </span>

                  <span className="mt-1 block text-[10px] text-primary/45">
                    CREATIVITY &amp; STRATEGY
                  </span>
                </div>

                <span className="absolute right-0 top-0 h-full w-[3px] bg-[#C6A15B]" />
              </div>
            </div>

            {/* Image caption */}
            <div
              dir="ltr"
              className="mt-9 flex items-center justify-between border-t border-primary/10 pt-5 text-[9px] font-bold tracking-[0.18em] text-primary/40 sm:text-[10px]"
            >
              <span>RUOAD ALRAQAMIA</span>
              <span>CREATIVE DIGITAL AGENCY</span>
            </div>
          </div>

          {/* Content - Right */}
          <div dir="rtl" className="relative min-w-0 text-right">
            {/* Section label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A15B]" />

              <span className="text-xs font-bold tracking-wide text-[#C6A15B] sm:text-sm">
                من نحن
              </span>

              <span
                dir="ltr"
                className="text-[10px] font-medium tracking-[0.2em] text-primary/35"
              >
                01 / ABOUT
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[34px] leading-[1.5] font-bold tracking-tight text-primary sm:text-[40px] lg:text-[46px]">
              رواد الرقمية

              <span className="mt-1 block text-[28px] font-bold text-[#C6A15B] sm:text-[34px] lg:text-[38px]">
                شركاؤك في صناعة النجاح
              </span>
            </h2>

            {/* Elegant divider */}
            <div className="my-6 flex items-center gap-2">
              <span className="h-[2px] w-12 bg-[#C6A15B]" />
              <span className="h-[2px] w-5 bg-primary/15" />
              <span className="h-[2px] w-2 bg-primary/10" />
            </div>

            {/* Description */}
            <div className="max-w-[550px] space-y-4">
              <p className="text-[13px] leading-[2.2] text-primary/75 sm:text-sm sm:leading-[2.1]">
                رواد الرقمية للدعاية والإعلان هي مؤسسة متخصصة في تقديم حلول
                دعائية وتسويقية مبتكرة، تجمع بين الإبداع والتقنية لبناء هويات
                تجارية مؤثرة. نسعى لأن نكون شركاء في نجاح عملائنا من خلال تقديم
                خدمات احترافية تشمل التصميم والإعلان الرقمي وإدارة المحتوى
                والطباعة، وذلك بقيادة فريق محترف وشغوف.
              </p>

              <p className="text-[13px] leading-[2.2] text-primary/65 sm:text-sm sm:leading-[2.1]">
                نحن في رواد الرقمية، أكثر من مجرد مؤسسة دعاية وإعلان. نحن صناع
                أفكار، نحول الخيال إلى واقع بصري، ونخلق للعلامات التجارية حضوراً
                لا ينسى. نعمل بشغف، نبتكر بلمسة فنية، ونقيم نجاحنا من خلال رضا
                عملائنا.
              </p>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-2 border-y border-primary/10 py-5">
              <div className="flex items-center gap-3 border-l border-primary/10 pl-4 sm:gap-4 sm:pl-7">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C6A15B]/10 text-[#C6A15B] sm:h-12 sm:w-12">
                  <FaAward className="text-lg sm:text-xl" />
                </div>

                <div>
                  <div className="flex items-center gap-1 text-2xl font-bold text-primary sm:text-3xl">
                    <Counter target={12} />
                    <FaPlus className="text-[10px] text-[#C6A15B]" />
                  </div>

                  <p className="mt-1 text-[11px] text-primary/55 sm:text-xs">
                    سنوات الخبرة
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pr-4 sm:gap-4 sm:pr-7">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C6A15B]/10 text-[#C6A15B] sm:h-12 sm:w-12">
                  <FaTrophy className="text-lg sm:text-xl" />
                </div>

                <div>
                  <div className="flex items-center gap-1 text-2xl font-bold text-primary sm:text-3xl">
                    <Counter target={32} />
                    <FaPlus className="text-[10px] text-[#C6A15B]" />
                  </div>

                  <p className="mt-1 text-[11px] text-primary/55 sm:text-xs">
                    الجوائز والأوسمة
                  </p>
                </div>
              </div>
            </div>

            {/* Premium button */}
            <div className="mt-8">
              <Link
                to="/about"
                className="group relative inline-flex min-h-[52px] items-center justify-center gap-8 overflow-hidden bg-primary px-6 py-3 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(67,13,109,0.18)] sm:px-7"
              >
                <span className="absolute right-0 top-0 h-full w-[3px] bg-[#C6A15B] transition-all duration-300 group-hover:w-full group-hover:opacity-10" />

                <span className="relative z-10 text-xs font-bold sm:text-sm">
                  اكتشف المزيد عن رواد الرقمية
                </span>

                <span className="relative z-10 flex h-7 w-7 items-center justify-center border border-white/25 text-[#C6A15B] transition-all duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-primary">
                  <FaArrowLeft className="text-[10px] transition-transform duration-300 group-hover:-translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
