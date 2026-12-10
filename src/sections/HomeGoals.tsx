
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBullseye,
  FaChartLine,
  FaHandshake,
  FaLightbulb,
  FaSyncAlt,
  FaUsers,
} from "react-icons/fa";

import GoalsImage from "../assets/images/Bullseye Growth Strategy.png";

const goals = [
  {
    number: "01",
    title: "حضور رقمي قوي",
    description:
      "نساعد رواد الأعمال يبنون حضور رقمي قوي وفعال في سوق مزدحم بالمنافسة.",
    icon: FaBullseye,
  },
  {
    number: "02",
    title: "حلول تسويقية ذكية",
    description:
      "نبتكر حلول تسويقية ذكية توصل رسالتك للناس بالطريقة الصح وبأسلوب يعبر عنك.",
    icon: FaLightbulb,
  },
  {
    number: "03",
    title: "شريك نجاح حقيقي",
    description:
      "نكون شريك نجاح حقيقي، وليس مجرد مقدم خدمة.. نعمل وكأن مشروعك هو مشروعنا.",
    icon: FaHandshake,
  },
  {
    number: "04",
    title: "التطور المستمر",
    description:
      "نواكب التغيير ونتطور باستمرار، لأن التسويق لا يتوقف.. ونحن لن نتوقف.",
    icon: FaSyncAlt,
  },
  {
    number: "05",
    title: "علاقات طويلة المدى",
    description:
      "نعمل على بناء علاقات طويلة المدى، مبنية على الثقة والنتائج والتفاهم.",
    icon: FaUsers,
  },
  {
    number: "06",
    title: "العميل أولويتنا",
    description:
      "نضع العميل دائمًا في قلب كل فكرة، لأننا نؤمن أن نجاحك هو انعكاس مباشر لعملنا.",
    icon: FaChartLine,
  },
];

export default function HomeGoals() {
  const [activeGoal, setActiveGoal] = useState(0);

  const ActiveIcon = goals[activeGoal].icon;

  return (
    <section className="w-full min-w-0 overflow-hidden bg-soft-lavender py-20 md:py-28">
      <div className="container min-w-0">
        {/* Visual Header */}
        <div className="relative min-h-[390px] w-full min-w-0 overflow-hidden rounded-[28px] bg-primary md:min-h-[460px]">
          <img
            src={GoalsImage}
            alt="رؤية وأهداف مؤسسة رواد الرقمية"
            className="absolute inset-0 h-full w-full max-w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-primary/95 via-primary/75 to-primary/10" />

          <div className="relative z-10 flex min-h-[390px] min-w-0 items-center px-5 py-12 sm:px-7 md:min-h-[460px] md:px-16">
            <div className="w-full min-w-0 max-w-[620px] text-right">
              <span className="mb-5 inline-flex max-w-full items-center gap-3 text-sm font-bold tracking-[3px] text-[#C6A15B]">
                <span className="h-px w-10 shrink-0 bg-[#C6A15B]" />
                رؤيتنا وطموحنا
              </span>

              <h2 className="mb-6 text-3xl leading-tight font-bold text-white sm:text-4xl md:text-6xl">
                أهدافنا...
                <br />
                <span className="text-[#C6A15B]">
                  خطوات نحو نجاح أكبر
                </span>
              </h2>

              <p className="max-w-[510px] text-base leading-9 text-white/85 md:text-lg">
                النجاح لا يأتي بالصدفة، بل يبدأ برؤية واضحة وأهداف نعمل
                عليها كل يوم لنصنع فارقًا حقيقيًا في نجاح عملائنا.
              </p>

              <Link
                to="/goals"
                className="mt-8 inline-flex max-w-full items-center gap-4 rounded-full bg-[#C6A15B] px-6 py-4 font-bold text-primary transition-all duration-300 hover:bg-white sm:px-7"
              >
                <span>اكتشف أهدافنا</span>
                <FaArrowLeft className="shrink-0" />
              </Link>
            </div>
          </div>

          <span className="absolute bottom-5 left-7 hidden text-xs font-bold tracking-[5px] text-white/50 md:block">
            ROUAD / OUR GOALS
          </span>
        </div>

        {/* Goals Selector */}
        <div className="mt-16 grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="min-w-0 text-right">
            <span className="text-sm font-bold tracking-widest text-[#C6A15B]">
              06 أهداف رئيسية
            </span>

            <h3 className="mt-4 text-3xl leading-relaxed font-bold text-primary md:text-4xl">
              كل هدف هو خطوة
              <br />
              <span className="text-[#C6A15B]">نحو الأفضل</span>
            </h3>

            <p className="mt-5 max-w-[440px] text-base leading-9 text-primary/70">
              نؤمن أن النجاح الحقيقي يتحقق عندما تتحول الرؤية إلى خطوات
              واضحة، والعمل إلى نتائج يلمسها عملاؤنا.
            </p>

            <div className="mt-10 min-w-0 rounded-2xl border border-primary/10 bg-white p-5 sm:p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-primary/50">
                  الهدف المختار
                </span>
                <span className="shrink-0 text-3xl font-bold text-[#C6A15B]">
                  {goals[activeGoal].number}
                </span>
              </div>

              <div className="my-5 h-px bg-primary/10" />

              <div className="flex min-w-0 items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-soft-lavender text-2xl text-primary">
                  <ActiveIcon />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-xl font-bold text-primary">
                    {goals[activeGoal].title}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-primary/70">
                    {goals[activeGoal].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {goals.map((goal, index) => {
              const Icon = goal.icon;
              const isActive = activeGoal === index;

              return (
                <button
                  key={goal.number}
                  type="button"
                  onClick={() => setActiveGoal(index)}
                  aria-pressed={isActive}
                  className={`relative min-h-[175px] w-full min-w-0 overflow-hidden rounded-2xl border p-5 text-right transition-all duration-300 sm:p-6 ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/15"
                      : "border-primary/10 bg-white text-primary hover:-translate-y-1 hover:border-[#C6A15B]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-3xl font-bold ${
                        isActive ? "text-[#C6A15B]" : "text-primary/15"
                      }`}
                    >
                      {goal.number}
                    </span>

                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl transition-colors ${
                        isActive
                          ? "bg-[#C6A15B] text-primary"
                          : "bg-soft-lavender text-primary group-hover:bg-[#C6A15B] group-hover:text-primary"
                      }`}
                    >
                      <Icon />
                    </span>
                  </div>

                  <h4 className="mt-7 break-words text-lg font-bold">
                    {goal.title}
                  </h4>

                  <div
                    className={`mt-4 h-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-16 bg-[#C6A15B]"
                        : "w-10 bg-primary/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
