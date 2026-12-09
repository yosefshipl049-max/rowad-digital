import Herooo from '../assets/images/Dart of Success on Strategy Steps.png'
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBullseye,
  FaLightbulb,
  FaHandshake,
  FaSyncAlt,
  FaUsers,
  FaChartLine,
  FaCompass,
  FaRocket,
  FaAward,
  FaCheck,
} from "react-icons/fa";

const goals = [
  {
    number: "01",
    icon: FaChartLine,
    title: "نساعد رواد الأعمال",
    description:
      "نبني حضورًا رقميًا قويًا وفعالًا يساعد رواد الأعمال على التميز في سوق مزدحم بالمنافسة، والوصول إلى جمهورهم بثقة.",
    label: "الحضور الرقمي",
  },
  {
    number: "02",
    icon: FaLightbulb,
    title: "نبتكر حلولًا تسويقية ذكية",
    description:
      "نبتكر أفكارًا وحلولًا تسويقية توصل رسالتك للجمهور بالطريقة الصحيحة، وبأسلوب يعبر عن هوية علامتك التجارية.",
    label: "الابتكار والإبداع",
  },
  {
    number: "03",
    icon: FaHandshake,
    title: "نكون شريك نجاح حقيقي",
    description:
      "لسنا مجرد مقدم خدمة، بل نعمل معك بروح الشراكة، ونتعامل مع أهداف مشروعك باعتبارها جزءًا من مسؤوليتنا.",
    label: "الشراكة",
  },
  {
    number: "04",
    icon: FaSyncAlt,
    title: "نواكب التغيير ونتطور باستمرار",
    description:
      "نواكب التطورات المتسارعة في عالم التسويق والإعلان، ونسعى إلى تطوير أساليبنا وحلولنا باستمرار.",
    label: "التطور المستمر",
  },
  {
    number: "05",
    icon: FaUsers,
    title: "نبني علاقات طويلة المدى",
    description:
      "نعمل على بناء علاقات مستدامة مع عملائنا، أساسها الثقة المتبادلة والنتائج والتفاهم والوضوح.",
    label: "علاقات مستدامة",
  },
  {
    number: "06",
    icon: FaBullseye,
    title: "نضع العميل في قلب كل فكرة",
    description:
      "نبدأ من فهم احتياجات العميل وتطلعاته، لأننا نؤمن أن نجاحه هو انعكاس مباشر لنجاح ما نقدمه.",
    label: "العميل أولًا",
  },
];

const workSteps = [
  {
    number: "01",
    title: "نفهم احتياجك",
    description:
      "نستمع إليك ونتعرف على طبيعة نشاطك التجاري وأهدافك والتحديات التي تواجهك.",
    icon: FaCompass,
  },
  {
    number: "02",
    title: "نخطط بذكاء",
    description:
      "نضع تصورًا واضحًا للحلول المناسبة ونحدد المسار الذي يخدم أهداف مشروعك.",
    icon: FaLightbulb,
  },
  {
    number: "03",
    title: "نبدع وننفذ",
    description:
      "نحول الأفكار إلى أعمال إبداعية وحلول تسويقية متكاملة باحترافية.",
    icon: FaRocket,
  },
  {
    number: "04",
    title: "نطور باستمرار",
    description:
      "نراجع النتائج ونعمل على تحسين التجربة وتطوير الحلول بما يخدم نموك.",
    icon: FaChartLine,
  },
];

const values = [
  "الإبداع في تقديم الأفكار والحلول",
  "الجودة والاهتمام بالتفاصيل",
  "الالتزام والوضوح في التعامل",
  "الشراكة والاهتمام بنجاح العميل",
];

const Goals = () => {
  return (
    <main className="overflow-hidden bg-white">

      {/* Hero */}
      <section className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-white sm:min-h-[500px] lg:min-h-[550px]">
        <img
          src={Herooo}
          alt="أهداف مؤسسة رواد الرقمية"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-white via-white/95 via-[48%] to-white/10 max-md:bg-white/90" />

        <div className="container mx-auto py-20">
          <div className="max-w-[680px] text-right">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C6A15B]" />
              <span className="text-sm font-bold tracking-wide text-[#C6A15B]">
                رؤيتنا ورسالتنا
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] text-primary/35">
                01 / OUR GOALS
              </span>
            </div>

            <h1 className="text-4xl leading-[1.5] font-bold text-primary sm:text-5xl lg:text-6xl">
              أهدافنا
              <span className="mt-2 block text-[#C6A15B]">
                نصنع النجاح برؤية واضحة
              </span>
            </h1>

            <p className="mt-7 max-w-[570px] text-sm leading-9 text-primary/75 sm:text-base">
              في رواد الرقمية للدعاية والإعلان، نؤمن بأن النجاح يبدأ برؤية
              واضحة وأهداف محددة. لذلك نسعى إلى تحقيق مجموعة من الأهداف التي
              تعكس التزامنا بخدمة عملائنا والارتقاء بصناعة الإعلان والتسويق
              الرقمي.
            </p>

            <Link
              to="/contact"
              className="group mt-9 inline-flex min-h-[52px] items-center gap-6 border-r-[3px] border-[#C6A15B] bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6A15B] hover:text-primary"
            >
              ابدأ رحلتك معنا
              <span className="flex h-8 w-8 items-center justify-center border border-white/30 transition-colors group-hover:border-primary/30">
                <FaArrowLeft className="text-xs transition-transform group-hover:-translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Goals Introduction */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28">
        <div className="container mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            {/* Side Identity */}
            <div className="relative">
              <div className="relative overflow-hidden bg-primary p-7 text-white sm:p-10 lg:min-h-[370px]">
                <span className="text-[10px] font-bold tracking-[0.25em] text-[#C6A15B]">
                  ROUAD ALRAQAMIA
                </span>

                <div className="mt-12">
                  <FaBullseye className="text-5xl text-[#C6A15B]" />

                  <h3 className="mt-7 text-2xl leading-[1.6] font-bold sm:text-3xl">
                    لكل نجاح
                    <span className="block text-[#C6A15B]">
                      هدف يستحق الوصول إليه
                    </span>
                  </h3>

                  <p className="mt-5 max-w-sm text-sm leading-8 text-white/70">
                    نؤمن أن وضوح الهدف هو الخطوة الأولى لصناعة نتائج لها قيمة
                    وتأثير حقيقي.
                  </p>
                </div>

                <span className="absolute -bottom-16 -left-8 text-[180px] leading-none font-bold text-white/[0.04]">
                  01
                </span>
              </div>

              <div className="absolute -bottom-3 -right-3 h-20 w-20 border-b-2 border-r-2 border-[#C6A15B]" />
            </div>

            {/* Introduction Text */}
            <div className="text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  أهدافنا في رواد الرقمية
                </span>
              </div>

              <h2 className="text-3xl leading-[1.6] font-bold text-primary sm:text-4xl lg:text-[42px]">
                نعمل برؤية واضحة
                <span className="block text-[#C6A15B]">
                  لنصنع أثرًا رقميًا مستمرًا
                </span>
              </h2>

              <p className="mt-7 text-sm leading-9 text-primary/70 sm:text-base">
                نضع أهدافنا انطلاقًا من إيماننا بأن كل علامة تجارية تستحق
                حضورًا يعبر عنها ويمنحها فرصة حقيقية للنمو. ولهذا نركز على
                تقديم حلول تجمع بين التفكير الإبداعي والتخطيط المدروس
                والتنفيذ الاحترافي.
              </p>

              <p className="mt-5 text-sm leading-9 text-primary/70 sm:text-base">
                لا تقتصر طموحاتنا على تقديم خدمات دعائية وتسويقية فقط، بل
                نسعى إلى بناء شراكات ناجحة تساعد عملاءنا على تطوير أعمالهم
                ومواكبة التغيرات وتحقيق تطلعاتهم.
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-primary/10 pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#C6A15B]/10 text-[#C6A15B]">
                  <FaAward className="text-xl" />
                </span>

                <p className="text-sm font-bold leading-7 text-primary">
                  نجاح العميل هو المعيار الحقيقي لقيمة ما نقدمه.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Goals */}
      <section className="relative overflow-hidden bg-[#F5EEFA]/55 py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full border border-primary/[0.06]"
        />

        <div className="container relative mx-auto">
          <div className="mb-14 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-right">
              <span className="text-sm font-bold text-[#C6A15B]">
                ما نسعى لتحقيقه
              </span>

              <h2 className="mt-4 text-3xl leading-[1.5] font-bold text-primary sm:text-4xl lg:text-5xl">
                أهدافنا الاستراتيجية
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-primary/65 sm:text-base">
                ستة أهداف تمثل الأساس الذي نبني عليه طريقة عملنا وعلاقتنا
                بعملائنا.
              </p>
            </div>

            <span
              dir="ltr"
              className="text-5xl font-bold tracking-widest text-primary/[0.08] sm:text-6xl"
            >
              06 / GOALS
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => {
              const Icon = goal.icon;

              return (
                <article
                  key={goal.number}
                  className="group relative flex min-h-[290px] flex-col overflow-hidden border border-primary/10 bg-white p-7 text-right transition-all duration-300 hover:-translate-y-2 hover:border-[#C6A15B]/60 hover:shadow-[0_18px_45px_rgba(67,13,109,0.07)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-primary/30">
                      {goal.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center bg-[#F5EEFA] text-[#C6A15B] transition-all duration-300 group-hover:bg-primary">
                      <Icon className="text-xl transition-colors group-hover:text-[#C6A15B]" />
                    </div>
                  </div>

                  <span className="mt-8 text-[10px] font-bold tracking-wide text-[#C6A15B]">
                    {goal.label}
                  </span>

                  <h3 className="mt-3 text-xl leading-[1.6] font-bold text-primary sm:text-2xl">
                    {goal.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-8 text-primary/65">
                    {goal.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-primary/10 pt-5">
                    <span className="h-[2px] w-10 bg-[#C6A15B] transition-all duration-300 group-hover:w-20" />

                    <span className="text-[10px] font-bold tracking-widest text-primary/25">
                      ROUAD / {goal.number}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container mx-auto">
          <div className="relative overflow-hidden bg-primary px-7 py-14 text-center sm:px-12 sm:py-20 lg:px-20">
            <span className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C6A15B]/50 text-[#C6A15B]">
              <FaCompass className="text-2xl" />
            </span>

            <span className="mt-7 block text-sm font-bold text-[#C6A15B]">
              رؤيتنا المستقبلية
            </span>

            <h2 className="mx-auto mt-5 max-w-3xl text-2xl leading-[1.7] font-bold text-white sm:text-3xl lg:text-4xl">
              أن نكون شريكًا موثوقًا في صناعة الحضور الرقمي المؤثر
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-9 text-white/70 sm:text-base">
              نطمح إلى المساهمة في تطوير العلامات التجارية من خلال حلول
              إبداعية وممارسات تسويقية متجددة، وأن نكون جزءًا من قصص النجاح
              التي نصنعها مع عملائنا.
            </p>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/[0.08]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#C6A15B]/20"
            />
          </div>
        </div>
      </section>

      {/* How We Achieve Goals */}
      <section className="bg-[#F5EEFA]/55 py-20 sm:py-24 lg:py-28">
        <div className="container mx-auto">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-[#C6A15B]">
              من الفكرة إلى النتيجة
            </span>

            <h2 className="mt-4 text-3xl leading-[1.5] font-bold text-primary sm:text-4xl">
              كيف نعمل لتحقيق أهدافنا؟
            </h2>

            <p className="mt-4 text-sm leading-8 text-primary/65 sm:text-base">
              نعتمد على خطوات واضحة تساعدنا على فهم احتياجات عملائنا وتحويل
              تطلعاتهم إلى حلول قابلة للتنفيذ والتطوير.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative text-right">
                  <div className="flex items-center justify-between border-b border-primary/15 pb-5">
                    <span className="text-3xl font-bold text-primary/15">
                      {step.number}
                    </span>

                    <Icon className="text-2xl text-[#C6A15B]" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-primary/65">
                    {step.description}
                  </p>

                  {index !== workSteps.length - 1 && (
                    <span className="absolute -left-5 top-3 hidden h-px w-5 bg-[#C6A15B]/50 lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="text-right">
              <span className="text-sm font-bold text-[#C6A15B]">
                المبادئ التي توجهنا
              </span>

              <h2 className="mt-4 text-3xl leading-[1.5] font-bold text-primary sm:text-4xl">
                قيمنا هي أساس
                <span className="block text-[#C6A15B]">
                  كل خطوة نخطوها
                </span>
              </h2>

              <p className="mt-6 text-sm leading-9 text-primary/70 sm:text-base">
                نؤمن أن تحقيق الأهداف لا يعتمد على ما ننجزه فقط، بل على
                الطريقة التي نعمل بها. لذلك نحرص على أن تكون قيمنا حاضرة
                في كل فكرة وتفصيل وتجربة نقدمها.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {values.map((value, index) => (
                <div
                  key={value}
                  className="flex min-h-[100px] items-center gap-4 border border-primary/10 bg-white p-5 transition-all duration-300 hover:border-[#C6A15B]/50 hover:bg-[#F5EEFA]/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#C6A15B]/10 text-[#C6A15B]">
                    <FaCheck className="text-sm" />
                  </span>

                  <p className="text-sm leading-7 font-bold text-primary">
                    {value}
                  </p>

                  <span className="mr-auto self-start text-[10px] font-bold text-primary/25">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="border-t border-primary/10 bg-white py-20 sm:py-24">
        <div className="container mx-auto text-center">
          <span className="text-sm font-bold text-[#C6A15B]">
            هدفنا بسيط لكن رؤيتنا بعيدة
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl leading-[1.7] font-bold text-primary sm:text-4xl lg:text-5xl">
            لننجح معًا ونتطور معًا
            <span className="block text-[#C6A15B]">
              نجاحنا لا يكتمل بدونكم
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-9 text-primary/65 sm:text-base">
            طموحنا مستمر بكم، وشراكتنا معكم هي الدافع الدائم لتقديم الأفضل
            وصناعة تجارب ونتائج نفخر بها معًا.
          </p>

          <Link
            to="/contact"
            className="group mt-9 inline-flex min-h-[54px] items-center gap-7 bg-primary px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6A15B] hover:text-primary"
          >
            اطلب استشارتك الآن

            <span className="flex h-8 w-8 items-center justify-center border border-white/30 transition-colors group-hover:border-primary/30">
              <FaArrowLeft className="text-xs transition-transform group-hover:-translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Goals;