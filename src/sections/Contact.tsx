
import { useState } from "react";
import type { ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaArrowLeft,
  FaArrowUp,
  FaCheckCircle,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaLightbulb,
  FaUser,
  FaLayerGroup,
} from "react-icons/fa";

import ContactBackground from "../assets/images/Futuristic Purple-Gold Cityscape Banner.png";

const contactSchema = z.object({
  name: z.string().trim()
    .min(3, "الاسم يجب أن يكون 3 أحرف على الأقل")
    .max(80, "الاسم طويل جدًا"),
  email: z.string().trim()
    .email("من فضلك أدخل بريدًا إلكترونيًا صحيحًا"),
  phone: z.string().trim()
    .regex(/^\+?[\d\s()-]{8,20}$/, "من فضلك أدخل رقم هاتف صحيحًا")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }, "رقم الهاتف يجب أن يكون بين 8 و15 رقمًا"),
  service: z.string().min(1, "من فضلك اختر الخدمة"),
  message: z.string().trim()
    .min(10, "الرسالة يجب ألا تقل عن 10 أحرف")
    .max(1000, "الرسالة طويلة جدًا"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const fields = ["name", "email", "phone", "service", "message"] as const;
type ContactField = (typeof fields)[number];

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  phone: "contact-phone",
  service: "contact-service",
  message: "contact-message",
};

const contactDetails = [
  {
    icon: <FaPhoneAlt />,
    title: "اتصل بنا",
    value: "00966541430116",
    description: "يسعدنا استقبال استفساراتك",
    href: "tel:+966541430116",
  },
  {
    icon: <FaEnvelope />,
    title: "البريد الإلكتروني",
    value: "sales@ruaadalraqamia.com",
    description: "راسلنا في أي وقت",
    href: "mailto:sales@ruaadalraqamia.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "موقعنا",
    value: "ابن قدامه المقدسي، حي نبلاء، المدينة المنورة، السعودية",
    description: "المملكة العربية السعودية",
    href: undefined,
  },
];

const inputClass =
  "w-full rounded-xl border border-[#E8DDEC] bg-white/80 px-4 py-4 text-sm text-[#30243A] outline-none transition duration-200 placeholder:text-gray-400 hover:border-[#C6A15B]/70 focus:border-[#C6A15B] focus:bg-white focus:ring-4 focus:ring-[#C6A15B]/10";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [activeFieldIndex, setActiveFieldIndex] = useState<number | null>(null);
  const [validationStarted, setValidationStarted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    setSubmitted(false);
    setSubmissionError("");
    setActiveFieldIndex(null);

    try {
      const response = await fetch("/api/send-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "تعذر إرسال رسالتك حاليًا. حاول مرة أخرى."
        );
      }

      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى."
      );
    }
  };

  const showNextError = async (startIndex: number) => {
    for (let index = startIndex; index < fields.length; index++) {
      const field = fields[index];
      const isValid = await trigger(field);

      if (!isValid) {
        setActiveFieldIndex(index);

        requestAnimationFrame(() => {
          document.getElementById(fieldIds[field])?.focus();
        });

        return false;
      }
    }

    setActiveFieldIndex(null);
    return true;
  };

  const handleFormSubmit = async () => {
    setSubmitted(false);
    setSubmissionError("");
    setValidationStarted(true);

    const isValid = await showNextError(0);

    if (isValid) {
      await handleSubmit(onSubmit)();
    }
  };

  const registerSequentialField = (field: ContactField) => {
    const registration = register(field);

    return {
      ...registration,
      onChange: async (
        event: ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => {
        await registration.onChange(event);
        setSubmitted(false);
        setSubmissionError("");

        if (!validationStarted || activeFieldIndex === null) return;

        const currentField = fields[activeFieldIndex];

        if (field !== currentField) return;

        const isValid = await trigger(field);

        if (isValid) {
          const nextIndex = activeFieldIndex + 1;

          if (nextIndex < fields.length) {
            await showNextError(nextIndex);
          } else {
            setActiveFieldIndex(null);
          }
        }
      },
    };
  };

  const visibleError = (field: ContactField) => {
    if (activeFieldIndex === null) return undefined;
    if (fields[activeFieldIndex] !== field) return undefined;
    return errors[field];
  };

  const errorClass = (field: ContactField) =>
    visibleError(field)
      ? "border-red-400 focus:border-red-400 focus:ring-red-100"
      : "";

  return (
    <main dir="rtl" className="overflow-hidden bg-[#F5EEFA] text-[#30243A]">

      {/* Main Hero */}
      <section
        className="relative isolate min-h-[850px] bg-[#300849] bg-cover bg-center bg-no-repeat pb-24 pt-20 sm:pb-32 sm:pt-24 lg:min-h-[920px] lg:pb-36"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(48,8,73,0.18), rgba(48,8,73,0.15)), url(${ContactBackground})`,
          backgroundPosition: "center",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#300849]/15 via-transparent to-[#300849]/30" />

        <div className="container relative z-10">

          {/* Hero Text */}
          <div className="max-w-xl pb-10 text-white lg:pb-0">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D8B879]/50 bg-[#300849]/50 px-5 py-3 text-sm font-bold text-[#E7CC96] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#C6A15B]" />
              نحن هنا لمساعدتك
            </div>

            <h1 className="text-4xl leading-[1.5] font-bold sm:text-5xl lg:text-6xl">
              لنتحدث عن
              <span className="block text-[#E4C17D]">
                مشروعك القادم
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-9 text-white/85 sm:text-base">
              كل مشروع ناجح يبدأ بفكرة ومحادثة جيدة.
              أخبرنا عن أهدافك وما تطمح إلى تحقيقه،
              ودعنا نساعدك في الوصول إلى الحل الرقمي المناسب.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm font-semibold text-white/90">
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-[#E5C27F]" />
                نفهم احتياجات مشروعك
              </span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-[#E5C27F]" />
                نبحث عن الحل المناسب
              </span>
            </div>
          </div>

          {/* Floating Content */}
          <div className="relative z-20 mt-12 grid items-start gap-8 lg:-mt-2 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

            {/* Contact Details */}
            <aside className="order-2 pt-2 lg:order-1 lg:pt-20">

              <div className="mb-7">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  تواصل معنا
                </h2>

                <p className="mt-3 text-sm leading-8 text-white/70">
                  نحن جاهزون للاستماع إلى فكرتك ومساعدتك
                  في اختيار الخطوة المناسبة لمشروعك.
                </p>
              </div>

              <div className="space-y-4">
                {contactDetails.map((item, index) => (
                  <div
                    key={item.title}
                    className="group flex items-center gap-4 rounded-full border border-white/20 bg-[#5B2775]/65 p-3 pr-4 shadow-lg backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-[#D8B879]/60 hover:bg-[#6B3288]/80 sm:p-4"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F1D69C] to-[#C6A15B] text-xl text-[#430D6D] shadow-lg transition group-hover:rotate-6">
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-white">
                        {item.title}
                      </h3>

                      {item.href ? (
                        <a
                          href={item.href}
                          dir="ltr"
                          className="mt-1 block break-all text-sm font-semibold leading-6 text-white/95 transition hover:text-[#E7CC96]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-7 text-white/95">
                          {item.value}
                        </p>
                      )}

                      <p className="mt-1 text-xs text-white/60">
                        {item.description}
                      </p>
                    </div>

                    <span className="hidden text-xs text-[#E5C27F] sm:block">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-[#D8B879]/30 bg-[#430D6D]/65 p-6 text-white shadow-xl backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/20 text-xl text-[#E5C27F]">
                    <FaLightbulb />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      لديك فكرة تستحق التنفيذ؟
                    </h3>

                    <p className="mt-2 text-sm leading-8 text-white/70">
                      شاركنا تفاصيلها، وسنعمل معك على تحويلها
                      إلى تجربة رقمية تعبر عن طموحاتك.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Floating Form */}
            <div className="order-1 rounded-[26px] border border-white/80 bg-white/95 p-5 shadow-[0_30px_90px_rgba(30,5,45,0.25)] backdrop-blur-xl sm:p-8 lg:order-2 lg:p-9">

              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-3 text-xs font-bold text-[#A47E3F]">
                    <span className="h-[2px] w-8 bg-[#C6A15B]" />
                    ابدأ من هنا
                  </div>

                  <h2 className="text-2xl font-bold text-[#430D6D] sm:text-3xl">
                    أرسل لنا رسالتك
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    املأ البيانات التالية وسنتعرف أكثر على احتياجاتك.
                  </p>
                </div>

                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5EEFA] text-2xl text-[#A47E3F] sm:flex">
                  <FaPaperPlane />
                </div>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-green-600" />

                  <div>
                    <p className="text-sm font-bold text-green-800">
                      تم إرسال رسالتك بنجاح
                    </p>

                    <p className="mt-1 text-xs leading-7 text-green-700">
                      وصلت رسالتك إلى فريق رواد الرقمية، وسنتواصل معك قريبًا.
                    </p>
                  </div>
                </div>
              )}

              {submissionError && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
                >
                  {submissionError}
                </div>
              )}

              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  void handleFormSubmit();
                }}
                className="space-y-5"
              >
                {/* Name and Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-3 block text-sm font-bold text-[#430D6D]">
                      الاسم بالكامل <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaUser className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A47E3F]" />

                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="اكتب اسمك"
                        {...registerSequentialField("name")}
                        aria-invalid={!!visibleError("name")}
                        className={`${inputClass} pr-11 ${errorClass("name")}`}
                      />
                    </div>

                    {visibleError("name") && (
                      <p role="alert" className="mt-2 text-xs text-red-600">
                        {visibleError("name")?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-3 block text-sm font-bold text-[#430D6D]">
                      البريد الإلكتروني <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaEnvelope className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A47E3F]" />

                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        dir="ltr"
                        placeholder="example@email.com"
                        {...registerSequentialField("email")}
                        aria-invalid={!!visibleError("email")}
                        className={`${inputClass} pr-11 text-right ${errorClass("email")}`}
                      />
                    </div>

                    {visibleError("email") && (
                      <p role="alert" className="mt-2 text-xs text-red-600">
                        {visibleError("email")?.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone and Service */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="mb-3 block text-sm font-bold text-[#430D6D]">
                      رقم الهاتف <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaPhoneAlt className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A47E3F]" />

                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        dir="ltr"
                        placeholder="+966 5X XXX XXXX"
                        {...registerSequentialField("phone")}
                        aria-invalid={!!visibleError("phone")}
                        className={`${inputClass} pr-11 text-right ${errorClass("phone")}`}
                      />
                    </div>

                    {visibleError("phone") && (
                      <p role="alert" className="mt-2 text-xs text-red-600">
                        {visibleError("phone")?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="mb-3 block text-sm font-bold text-[#430D6D]">
                      الخدمة المطلوبة <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <FaLayerGroup className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A47E3F]" />

                      <select
                        id="contact-service"
                        {...registerSequentialField("service")}
                        aria-invalid={!!visibleError("service")}
                        className={`${inputClass} cursor-pointer appearance-none pr-11 ${errorClass("service")}`}
                      >
                        <option value="">اختر الخدمة</option>
                        <option value="التسويق الرقمي">التسويق الرقمي</option>
                        <option value="إدارة السوشيال ميديا">إدارة السوشيال ميديا</option>
                        <option value="تصميم المواقع">تصميم المواقع</option>
                        <option value="الهوية البصرية">تصميم الهوية البصرية</option>
                        <option value="صناعة المحتوى">صناعة المحتوى</option>
                        <option value="خدمات أخرى">خدمات أخرى</option>
                      </select>
                    </div>

                    {visibleError("service") && (
                      <p role="alert" className="mt-2 text-xs text-red-600">
                        {visibleError("service")?.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="mb-3 block text-sm font-bold text-[#430D6D]">
                    تفاصيل المشروع أو الرسالة <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="اكتب لنا تفاصيل مشروعك أو كيف يمكننا مساعدتك..."
                    {...registerSequentialField("message")}
                    aria-invalid={!!visibleError("message")}
                    className={`${inputClass} resize-y leading-8 ${errorClass("message")}`}
                  />

                  {visibleError("message") && (
                    <p role="alert" className="mt-2 text-xs text-red-600">
                      {visibleError("message")?.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="flex flex-col gap-4 border-t border-[#F0EBF3] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-7 text-gray-400">
                    الحقول التي تحمل علامة * مطلوبة.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#430D6D] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#430D6D]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#32104D] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? "جاري إرسال رسالتك..." : "إرسال الرسالة"}
                    <FaPaperPlane className="text-[#E5C27F]" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-14">
        <div className="container relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-[#A47E3F]">
              رواد الرقمية للدعاية والإعلان
            </p>

            <h2 className="mt-3 text-xl font-bold leading-relaxed text-[#430D6D] sm:text-2xl">
              نبدأ معك من الفكرة، ونمضي معك نحو النجاح.
            </h2>
          </div>

          <a
            href="mailto:sales@ruaadalraqamia.com"
            className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#C6A15B] px-7 py-4 text-sm font-bold text-[#430D6D] transition hover:bg-[#430D6D] hover:text-white"
          >
            راسلنا مباشرة
            <FaArrowLeft />
          </a>
        </div>
      </section>

      <button
        type="button"
        aria-label="العودة إلى أعلى الصفحة"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#430D6D] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#C6A15B]"
      >
        <FaArrowUp />
      </button>
    </main>
  );
}
