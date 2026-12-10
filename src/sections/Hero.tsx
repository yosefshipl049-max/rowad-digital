
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowUp, FaCheck } from "react-icons/fa";

import HeroBackground from "../assets/images/Futuristic 3D Marketing Megaphone Scene.png";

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
      {
        threshold: 0.8,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frameId = 0;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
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

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[660px] w-full min-w-0 items-center overflow-hidden bg-white lg:min-h-[720px]">
      {/* Background Image */}
      <img
        src={HeroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full max-w-full scale-x-[-1] object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-white via-white/95 via-[48%] to-transparent max-lg:via-[65%]" />

      {/* Content */}
      <div className="container mx-auto min-w-0 py-20 md:py-24">
        <div className="flex min-w-0 justify-start">
          <div className="w-full min-w-0 max-w-[640px] text-right">
            {/* Section Label */}
            <div className="mb-7 flex items-center justify-start gap-3">
              <span className="h-px w-9 shrink-0 bg-[#C6A15B]" />

              <span className="min-w-0 text-xs font-bold tracking-wide text-primary sm:text-sm">
                مؤسسة رواد الرقمية للدعاية والإعلان
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[34px] leading-[1.55] font-bold tracking-tight text-primary sm:text-[42px] md:text-[48px] lg:text-[54px]">
              نصنع حضوراً يترك
              <span className="block text-[#C6A15B]">
                أثراً لعلامتك التجارية
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[550px] text-[14px] leading-8 text-primary/70 sm:text-base sm:leading-9">
              نحن مؤسسة متخصصة في تقديم حلول إبداعية في مجال الدعاية والإعلان
              بالمملكة العربية السعودية، نسعى لمساعدة عملائنا على إبراز علاماتهم
              التجارية من خلال خدمات تصميم احترافية، وتسويق رقمي متكامل، وطباعة
              عالية الجودة، بأسلوب عصري يلبي تطلعات السوق المحلي والعربي.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-start gap-5">
              <Link
                to="/contact"
                className="group inline-flex max-w-full items-center gap-3 rounded-md bg-primary px-6 py-3.5 text-[13px] font-bold text-white transition-all duration-300 hover:bg-[#C6A15B] hover:text-black sm:text-sm"
              >
                <span>اتصل بنا واحصل على استشارتك المجانية</span>

                <FaArrowLeft className="shrink-0 text-xs transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors duration-300 hover:text-[#C6A15B]"
              >
                اكتشف خدماتنا

                <FaArrowUp className="shrink-0 rotate-45 text-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Statistics */}
            <div className="mt-12 flex flex-wrap items-center justify-start gap-x-7 gap-y-5 border-t border-primary/10 pt-7 sm:gap-x-10">
              <div className="shrink-0">
                <div className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  <Counter target={12} />
                  <span className="text-[#C6A15B]">+</span>
                </div>

                <p className="mt-1.5 text-xs text-primary/60 sm:text-sm">
                  عاماً من الخبرة
                </p>
              </div>

              <span className="hidden h-10 w-px bg-primary/10 sm:block" />

              <div className="shrink-0">
                <div className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  <Counter target={240} />
                  <span className="text-[#C6A15B]">+</span>
                </div>

                <p className="mt-1.5 text-xs text-primary/60 sm:text-sm">
                  شركة ساعدناها على النمو
                </p>
              </div>

              <span className="hidden h-10 w-px bg-primary/10 sm:block" />

              <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-primary/70 sm:text-sm">
                <FaCheck className="shrink-0 text-[#C6A15B]" />
                <span>حلول إبداعية متكاملة</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-primary/5">
        <div className="h-full w-[18%] bg-[#C6A15B]" />
      </div>
    </section>
  );
}
