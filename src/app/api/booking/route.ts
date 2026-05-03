import { Resend } from "resend";
import { z } from "zod";
import { bookingEmailHtml, confirmationEmailHtml } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.string().min(1),
  notes: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ error: "Invalid data" }, { status: 400 });
  }

  const data = parsed.data;
  const resendKey = process.env.RESEND_API_KEY;
  const restaurantEmail = process.env.RESTAURANT_EMAIL ?? "info@allwiseai.gr";

  if (!resendKey) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "Email service not configured" }, { status: 500 });
  }

  const resend = new Resend(resendKey);

  try {
    await resend.emails.send({
      from: "Κρατήσεις <bookings@resend.dev>",
      to: restaurantEmail,
      subject: `Νέα Κράτηση: ${data.name} · ${data.date} ${data.time} · ${data.guests} άτομα`,
      html: bookingEmailHtml(data),
    });

    if (data.email) {
      await resend.emails.send({
        from: "Οι Μερακλήδες <bookings@resend.dev>",
        to: data.email,
        subject: "Η κράτησή σας ελήφθη — Οι Μερακλήδες 🧿",
        html: confirmationEmailHtml(data),
      });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return Response.json({ error: "Failed to send email" }, { status: 500 });
  }
}
