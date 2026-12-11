
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaAward,
  FaCamera,
  FaChartLine,
  FaCode,
  FaLightbulb,
  FaMapMarkerAlt,
  FaPalette,
  FaShareAlt,
  FaUtensils,
  FaBullseye,
  FaClipboardCheck,
  FaHandshake,
  FaRocket,
  FaStore,
  FaBuilding,
  FaChevronDown,
} from "react-icons/fa";

import ServicesBackground from "../assets/images/Digital Marketing Workspace with Growth Analytics.png";

const services = [
  {
    id: "01",
    icon: FaShareAlt,
    title: "خدمات السوشيال ميديا",
    description:
      "خدمات السوشيال ميديا أصبحت من الركائز الأساسية في استراتيجيات التسويق الحديثة، حيث توفر منصة مثالية للتواصل المباشر مع الجمهور المستهدف. نعمل على إدارة حسابات التواصل الاجتماعي بشكل احترافي، وإعداد محتوى إبداعي يتناسب مع طبيعة نشاطك، وتنظيم النشر بما يساعد على بناء علاقة قوية ومستدامة مع جمهورك.",
  },
  {
    id: "02",
    icon: FaCode,
    title: "تصميم وتطوير المواقع",
    description:
      "نقدم في رواد الرقمية خدمة تصميم وتطوير مواقع إلكترونية احترافية تعكس هوية نشاطك التجاري وتواكب تطلعات جمهورك. نصمم واجهات عصرية وسهلة الاستخدام، ونطور مواقع متجاوبة وسريعة باستخدام أحدث التقنيات، مع مراعاة تحسين محركات البحث وتجربة المستخدم، لتكون واجهتك الرقمية وسيلة فعالة للتعريف بخدماتك والتواصل مع عملائك.",
  },
  {
    id: "03",
    icon: FaPalette,
    title: "خدمات الجرافيك",
    description:
      "تشمل خدمات الجرافيك تصميم الشعارات والهويات البصرية والمواد الدعائية والرسوم التوضيحية المبتكرة، بما يساعد العلامات التجارية على التعبير عن رؤيتها وأهدافها بشكل جذاب واحترافي. نهتم بتناسق الألوان والخطوط والتفاصيل البصرية لتكوين صورة واضحة ومميزة لنشاطك التجاري.",
  },
  {
    id: "04",
    icon: FaChartLine,
    title: "دعم وتكبير الحسابات",
    description:
      "خدمات دعم وتكبير الحسابات تهدف إلى زيادة التفاعل والمصداقية على منصات التواصل الاجتماعي من خلال استراتيجيات مدروسة وتفاعل واقعي مع جمهور حقيقي، مما يعزز ظهور الحساب ويقوي حضوره الرقمي. نعمل على تطوير الحسابات وتحسين طريقة عرض المحتوى بما يتناسب مع طبيعة الجمهور المستهدف.",
  },
  {
    id: "05",
    icon: FaCamera,
    title: "خدمات التصوير",
    description:
      "نقدم خدمات تصوير احترافية تساعد على إبراز المنتجات والخدمات بصورة جذابة، وإنتاج محتوى بصري يعكس هوية العلامة التجارية ويعزز حضورها التسويقي. نهتم بإظهار التفاصيل وتقديم الصور والفيديوهات بصورة مناسبة للاستخدام في الحملات الإعلانية ومنصات التواصل الاجتماعي.",
  },
  {
    id: "06",
    icon: FaUtensils,
    title: "تسويق المطاعم والمقاهي",
    description:
      "تقدم مؤسسة رواد الرقمية للدعاية والإعلان حلاً متكاملاً للمطاعم والمقاهي يشمل تصميم المنيو الرقمي وطباعة كروت QR والتعديلات الدورية على المنيو وتحسين ظهوره في محركات البحث. كما نوفر تصويراً احترافياً للأصناف، وإنتاج فيديوهات مخصصة للعرض على الشاشات، وتصميم محتوى سوشيال ميديا جذاب مع إدارة كاملة للحسابات. ونقدم أيضاً استبيانات رقمية لقياس رضا العملاء وتقارير شهرية لأداء المنيو الرقمي.",
  },
  {
    id: "07",
    icon: FaMapMarkerAlt,
    title: "إدارة جوجل ماب",
    description:
      "خدمة تساعد الأنشطة التجارية على الظهور بشكل احترافي في نتائج خرائط Google، وتسهل على العملاء الوصول إلى موقعك ومعرفة معلوماتك الأساسية. نقدم إدارة مستمرة لملف نشاطك التجاري، تشمل تحسين البيانات والرد على التقييمات وتحديث المحتوى لزيادة ظهورك وجذب عملاء جدد.",
  },
];

const highlights = [
  {
    icon: FaLightbulb,
    text: "نبتكر حلولاً تسويقية تناسب طبيعة كل نشاط تجاري.",
  },
  {
    icon: FaChartLine,
    text: "نعمل على تعزيز الحضور الرقمي وتحقيق نمو مستمر.",
  },
  {
    icon: FaAward,
    text: "نهتم بالجودة والاحترافية في كل مرحلة من مراحل العمل.",
  },
];

const advantages = [
  {
    number: "01",
    icon: FaBullseye,
    title: "حلول تناسب أهدافك",
    description:
      "نبدأ بفهم طبيعة نشاطك التجاري والجمهور الذي تستهدفه، ثم نحدد الحلول التسويقية المناسبة لأهدافك واحتياجات مشروعك.",
  },
  {
    number: "02",
    icon: FaLightbulb,
    title: "إبداع في كل التفاصيل",
    description:
      "نهتم بتقديم أفكار إبداعية وهوية بصرية متناسقة تساعد علامتك التجارية على الظهور بصورة احترافية ومميزة.",
  },
  {
    number: "03",
    icon: FaHandshake,
    title: "شراكة حقيقية",
    description:
      "نؤمن أن نجاح العميل هو نجاحنا، لذلك نحرص على التواصل المستمر وفهم متطلبات المشروع في جميع مراحل العمل.",
  },
  {
    number: "04",
    icon: FaChartLine,
    title: "تطوير مستمر",
    description:
      "نتابع تطورات السوق والمنصات الرقمية ونعمل على تحسين الحلول المقدمة بما يتناسب مع احتياجات النشاط التجاري.",
  },
];

const industries = [
  {
    icon: FaUtensils,
    title: "المطاعم والمقاهي",
    description:
      "حلول متكاملة تشمل التسويق الرقمي، وتصوير المنتجات، وتصميم المنيو، وإدارة حسابات التواصل الاجتماعي.",
  },
  {
    icon: FaStore,
    title: "المتاجر والعلامات التجارية",
    description:
      "نعمل على إبراز المنتجات وبناء هوية مميزة وتطوير الحضور الرقمي للوصول إلى العملاء المستهدفين.",
  },
  {
    icon: FaBuilding,
    title: "الشركات والمؤسسات",
    description:
      "نساعد الشركات على تقديم خدماتها بصورة احترافية من خلال المواقع الإلكترونية والتصميم والتسويق.",
  },
  {
    icon: FaRocket,
    title: "المشروعات الناشئة",
    description:
      "نساعد المشروعات الجديدة على الانطلاق وبناء حضور رقمي واضح والتعريف بخدماتها ومنتجاتها.",
  },
];

const workSteps = [
  {
    number: "01",
    icon: FaClipboardCheck,
    title: "فهم احتياجاتك",
    description:
      "نتعرف على نشاطك التجاري وأهدافك والتحديات التي تواجهك، حتى نفهم الصورة الكاملة لمشروعك.",
  },
  {
    number: "02",
    icon: FaBullseye,
    title: "وضع الخطة المناسبة",
    description:
      "نحدد الخدمات والاستراتيجيات المناسبة لطبيعة نشاطك والجمهور الذي تريد الوصول إليه.",
  },
  {
    number: "03",
    icon: FaRocket,
    title: "التنفيذ والإبداع",
    description:
      "نبدأ تنفيذ الأفكار وتحويل الخطة إلى أعمال فعلية باهتمام بالتفاصيل وجودة المخرجات.",
  },
  {
    number: "04",
    icon: FaChartLine,
    title: "المتابعة والتطوير",
    description:
      "نتابع العمل ونراجع النتائج ونحدد فرص التحسين والتطوير بما يخدم أهداف مشروعك.",
  },
];

const faqs = [
  {
    question: "هل يمكنني طلب خدمة واحدة فقط؟",
    answer:
      "بالتأكيد، يمكنك طلب خدمة واحدة حسب احتياجات مشروعك، كما يمكنك الاستفادة من أكثر من خدمة ضمن خطة متكاملة.",
  },
  {
    question: "هل الخدمات مناسبة للمشروعات الجديدة؟",
    answer:
      "نعم، نقدم حلولًا تناسب المشروعات الناشئة والشركات القائمة، مع مراعاة طبيعة النشاط وأهدافه والمرحلة التي يمر بها.",
  },
  {
    question: "كيف أعرف الخدمة المناسبة لنشاطي؟",
    answer:
      "يمكنك التواصل معنا وشرح طبيعة مشروعك وأهدافك، وسنعمل على فهم احتياجاتك ومساعدتك في تحديد الخدمات المناسبة.",
  },
  {
    question: "هل يمكن الجمع بين أكثر من خدمة؟",
    answer:
      "نعم، يمكن الجمع بين خدمات التصميم والتسويق وإدارة الحسابات والتصوير وغيرها، بما يتناسب مع متطلبات مشروعك.",
  },
  {
    question: "كيف أبدأ التعامل مع رواد الرقمية؟",
    answer:
      "كل ما عليك هو التواصل معنا من خلال صفحة اتصل بنا، وإرسال تفاصيل مشروعك والخدمات التي ترغب في الاستفسار عنها.",
  },
];

export default function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-w-0 overflow-hidden bg-white">
      {/* Page Introduction */}
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-white sm:min-h-[480px]">
        <img
          src={ServicesBackground}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-white via-white/95 via-[48%] to-transparent max-md:bg-white/90" />

        <div className="container mx-auto min-w-0 py-20">
          <div className="max-w-[650px] text-right">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 shrink-0 bg-[#C6A15B]" />
              <span className="text-sm font-bold text-[#C6A15B]">
                مؤسسة رواد الرقمية للدعاية والإعلان
              </span>
            </div>

            <h1 className="text-4xl leading-[1.5] font-bold text-primary sm:text-5xl lg:text-6xl">
              خدماتنا
              <span className="mt-2 block text-[#C6A15B]">
                نصنع أفكارك ونحقق طموحك
              </span>
            </h1>

            <p className="mt-6 max-w-[570px] text-sm leading-8 text-primary/70 sm:text-base sm:leading-9">
              نقدم مجموعة متكاملة من الخدمات الرقمية والتسويقية التي تساعد
              علامتك التجارية على التميز، وبناء حضور قوي، والوصول إلى جمهورك
              المستهدف من خلال حلول إبداعية واستراتيجيات مدروسة.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex min-h-[50px] items-center gap-6 border-r-[3px] border-[#C6A15B] bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6A15B] hover:text-primary"
            >
              اطلب استشارتك الآن
              <FaArrowLeft className="text-xs transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Introduction */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto min-w-0">
          <div className="grid min-w-0 items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0 text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  ماذا نقدم؟
                </span>
              </div>

              <h2 className="text-3xl leading-[1.5] font-bold text-primary sm:text-4xl">
                حلول تسويقية متكاملة
                <span className="mt-1 block text-[#C6A15B]">
                  لنجاح علامتك التجارية
                </span>
              </h2>

              <p className="mt-7 text-sm leading-9 text-primary/70 sm:text-base">
                في رواد الرقمية نؤمن أن كل علامة تجارية لها قصة تستحق أن
                تصل إلى جمهورها بالطريقة الصحيحة. لذلك نعمل على تقديم خدمات
                تسويقية وإبداعية تساعدك على بناء هوية مميزة وتطوير حضورك
                الرقمي وتحقيق أهدافك التجارية.
              </p>

              <p className="mt-5 text-sm leading-9 text-primary/70 sm:text-base">
                نجمع بين الإبداع والتخطيط والتنفيذ الاحترافي لنقدم حلولاً
                تناسب احتياجات مشروعك، مع الاهتمام بالتفاصيل وجودة العمل
                في كل خطوة.
              </p>

              <Link
                to="/contact"
                className="group mt-8 inline-flex min-h-[50px] items-center gap-7 border-r-[3px] border-[#C6A15B] bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6A15B] hover:text-primary"
              >
                تواصل معنا
                <span className="flex h-7 w-7 items-center justify-center border border-white/30 transition-colors group-hover:border-primary/30">
                  <FaArrowLeft className="text-[10px] transition-transform group-hover:-translate-x-1" />
                </span>
              </Link>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex min-w-0 items-start gap-5 rounded-xl border border-primary/10 bg-white p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/50 hover:shadow-[0_10px_35px_rgba(67,13,109,0.06)] sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/10 transition-colors duration-300 group-hover:bg-primary">
                      <Icon className="text-xl text-[#C6A15B]" />
                    </div>

                    <p className="min-w-0 pt-1 text-sm leading-8 text-primary/80 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-[#F5EEFA]/50 py-20 sm:py-24">
        <div className="container mx-auto min-w-0">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-[#C6A15B]">
              خدماتنا المتخصصة
            </span>

            <h2 className="mt-4 text-3xl leading-relaxed font-bold text-primary sm:text-4xl">
              كل ما يحتاجه مشروعك
              <span className="block text-[#C6A15B]">
                في مكان واحد
              </span>
            </h2>

            <p className="mt-4 text-sm leading-8 text-primary/65 sm:text-base">
              اكتشف خدماتنا واختر الحلول التي تساعد نشاطك التجاري على
              الوصول إلى أهدافه.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const isExpanded = expandedService === service.id;

              return (
                <article
                  key={service.id}
                  className="group flex min-w-0 flex-col border border-primary/10 bg-white p-6 text-right transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/50 hover:shadow-[0_15px_40px_rgba(67,13,109,0.07)] sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-primary/10 pb-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C6A15B]/10 text-xl text-[#C6A15B] transition-all duration-300 group-hover:bg-primary group-hover:text-[#C6A15B]">
                      <Icon />
                    </div>

                    <span className="text-3xl font-bold text-primary/15">
                      {service.id}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl leading-relaxed font-bold text-primary">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-4 flex-1 text-sm leading-8 text-primary/65 ${
                      isExpanded ? "" : "line-clamp-3"
                    }`}
                  >
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedService(isExpanded ? null : service.id)
                    }
                    aria-expanded={isExpanded}
                    className="mt-5 inline-flex w-fit items-center gap-3 text-sm font-bold text-[#C6A15B] transition-colors hover:text-primary"
                  >
                    {isExpanded ? "عرض أقل" : "اقرأ المزيد"}
                    <FaArrowLeft
                      className={`text-xs transition-transform ${
                        isExpanded ? "-rotate-90" : ""
                      }`}
                    />
                  </button>

                  <div className="mt-6 border-t border-primary/10 pt-5">
                    <Link
                      to="/contact"
                      className="group/link inline-flex items-center gap-4 text-sm font-bold text-primary transition-colors hover:text-[#C6A15B]"
                    >
                      اطلب هذه الخدمة
                      <span className="flex h-8 w-8 items-center justify-center border border-primary/15 transition-all duration-300 group-hover/link:border-[#C6A15B] group-hover/link:bg-[#C6A15B] group-hover/link:text-primary">
                        <FaArrowLeft className="text-[10px]" />
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container mx-auto">
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  لماذا رواد الرقمية؟
                </span>
              </div>

              <h2 className="text-3xl leading-[1.6] font-bold text-primary sm:text-4xl">
                لا نقدم خدمات فقط،
                <span className="block text-[#C6A15B]">
                  بل نصنع قيمة لمشروعك.
                </span>
              </h2>

              <p className="mt-7 text-sm leading-9 text-primary/70 sm:text-base">
                نعرف أن كل مشروع له طبيعته وتحدياته وأهدافه الخاصة، لذلك لا
                نعتمد على حلول موحدة للجميع. نعمل على فهم احتياجات كل عميل
                وتقديم أفكار وخدمات تتناسب مع طبيعة نشاطه وتساعده على بناء
                حضور رقمي أكثر قوة ووضوحًا.
              </p>

              <p className="mt-5 text-sm leading-9 text-primary/70 sm:text-base">
                نهتم بالتفاصيل من بداية التخطيط وحتى التنفيذ والمتابعة،
                ونسعى إلى بناء علاقة عمل قائمة على الثقة والتفاهم والاهتمام
                الحقيقي بنجاح المشروع.
              </p>

              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-5 border-r-[3px] border-[#C6A15B] bg-primary px-6 py-4 text-sm font-bold text-white transition-all hover:bg-[#C6A15B] hover:text-primary"
              >
                تعرف علينا أكثر
                <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-0 sm:grid-cols-2">
              {advantages.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className={`border-primary/10 p-6 text-right sm:p-8 ${
                      index < 2 ? "border-b" : ""
                    } ${
                      index % 2 === 0 ? "sm:border-l" : ""
                    }`}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <Icon className="text-2xl text-[#C6A15B]" />
                      <span className="text-3xl font-bold text-primary/15">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-primary/65">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#F5EEFA]/50 py-20 sm:py-24">
        <div className="container mx-auto">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  نعمل مع مختلف الأنشطة
                </span>
              </div>

              <h2 className="text-3xl leading-relaxed font-bold text-primary sm:text-4xl">
                حلول تناسب طبيعة
                <span className="block text-[#C6A15B]">
                  كل نشاط تجاري
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-right text-sm leading-9 text-primary/65 sm:text-base">
              تختلف احتياجات كل نشاط عن الآخر، ولذلك نحرص على تقديم خدمات
              مرنة تتناسب مع طبيعة المجال والجمهور المستهدف وأهداف كل مشروع.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.title}
                  className="group border-t-[3px] border-[#C6A15B] bg-white p-6 text-right transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(67,13,109,0.07)] sm:p-7"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-primary text-xl text-[#C6A15B] transition-colors duration-300 group-hover:bg-[#C6A15B] group-hover:text-primary">
                      <Icon />
                    </div>

                    <span className="text-2xl font-bold text-primary/15">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-primary">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-primary/65">
                    {industry.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold text-[#C6A15B]">
              كيف نعمل؟
            </span>

            <h2 className="mt-4 text-3xl leading-relaxed font-bold text-primary sm:text-4xl">
              من الفكرة إلى التنفيذ
              <span className="block text-[#C6A15B]">
                رحلة عمل واضحة ومدروسة
              </span>
            </h2>

            <p className="mt-5 text-sm leading-9 text-primary/65 sm:text-base">
              نؤمن أن العمل الناجح يبدأ بالتخطيط الجيد، لذلك نعتمد على مراحل
              واضحة تساعدنا على فهم احتياجاتك وتقديم الحلول المناسبة لمشروعك.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative text-right">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-[#F5EEFA] text-xl text-[#C6A15B]">
                      <Icon />
                    </div>

                    <span className="text-4xl font-bold text-primary/10">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-primary/65">
                    {step.description}
                  </p>

                  {index !== workSteps.length - 1 && (
                    <div className="absolute -left-5 top-7 hidden h-px w-10 bg-[#C6A15B]/40 lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5EEFA]/50 py-20 sm:py-24">
        <div className="container mx-auto">
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="text-right">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A15B]" />
                <span className="text-sm font-bold text-[#C6A15B]">
                  الأسئلة الشائعة
                </span>
              </div>

              <h2 className="text-3xl leading-relaxed font-bold text-primary sm:text-4xl">
                لديك استفسار؟
                <span className="block text-[#C6A15B]">
                  نحن هنا لمساعدتك.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-9 text-primary/65 sm:text-base">
                جمعنا لك مجموعة من الأسئلة التي قد تساعدك على التعرف أكثر
                على خدماتنا وطريقة العمل معنا. وإذا كان لديك سؤال آخر،
                يسعدنا التواصل معك والإجابة عن استفساراتك.
              </p>

              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-4 text-sm font-bold text-primary transition-colors hover:text-[#C6A15B]"
              >
                اسألنا عن خدماتنا
                <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <article
                    key={faq.question}
                    className={`border bg-white transition-colors duration-300 ${
                      isOpen
                        ? "border-[#C6A15B]/60"
                        : "border-primary/10"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 p-5 text-right sm:p-6"
                    >
                      <span className="text-sm leading-7 font-bold text-primary sm:text-base">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-primary text-[#C6A15B]"
                            : "bg-[#F5EEFA] text-primary"
                        }`}
                      >
                        <FaChevronDown className="text-xs" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-primary/10 px-5 py-5 sm:px-6">
                        <p className="text-sm leading-9 text-primary/65">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto min-w-0">
          <div className="relative overflow-hidden bg-primary px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full border border-white/10"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="text-sm font-bold text-[#C6A15B]">
                لنبدأ معاً
              </span>

              <h2 className="mt-4 text-3xl leading-relaxed font-bold text-white sm:text-4xl">
                هل أنت مستعد لتطوير
                <span className="block text-[#C6A15B]">
                  حضورك الرقمي؟
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-white/75 sm:text-base">
                دعنا نساعدك في اختيار الحلول المناسبة لمشروعك وتحويل
                أفكارك إلى خطوات عملية نحو النجاح. تواصل معنا وابدأ
                رحلتك نحو حضور رقمي أكثر احترافية.
              </p>

              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-5 bg-[#C6A15B] px-7 py-4 text-sm font-bold text-primary transition-all duration-300 hover:bg-white"
              >
                تواصل معنا الآن
                <FaArrowLeft className="text-xs transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
