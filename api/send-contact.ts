
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return Response.json(
        { message: "إعدادات البريد غير مكتملة." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const service = String(body.service ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !phone || !service || !message) {
      return Response.json(
        { message: "يرجى ملء جميع الحقول." },
        { status: 400 }
      );
    }

    if (
      name.length > 80 ||
      email.length > 254 ||
      phone.length > 30 ||
      service.length > 100 ||
      message.length > 1000
    ) {
      return Response.json(
        { message: "بعض البيانات أطول من الحد المسموح." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        { message: "البريد الإلكتروني غير صحيح." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");

    if (digits.length < 8 || digits.length > 15) {
      return Response.json(
        { message: "رقم الهاتف غير صحيح." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "Ruwad Digital <onboarding@resend.dev>",
      to: ["yosefshipl049@gmail.com"],
      replyTo: email,
      subject: `طلب تواصل جديد من ${name}`,
      html: `
        <div dir="rtl" style="font-family:Arial,sans-serif">
          <h2>طلب تواصل جديد من موقع رواد الرقمية</h2>
          <p><strong>الاسم:</strong> ${escapeHtml(name)}</p>
          <p><strong>البريد:</strong> ${escapeHtml(email)}</p>
          <p><strong>الهاتف:</strong> ${escapeHtml(phone)}</p>
          <p><strong>الخدمة:</strong> ${escapeHtml(service)}</p>
          <p><strong>الرسالة:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        { message: "تعذر إرسال الرسالة حاليًا." },
        { status: 502 }
      );
    }

    return Response.json(
      { message: "تم إرسال رسالتك بنجاح." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      { message: "حدث خطأ أثناء معالجة الطلب." },
      { status: 500 }
    );
  }
}
