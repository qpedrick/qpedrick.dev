import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default function Contact() {
  // Server Action: must return void (or never via redirect)
  async function sendEmail(formData: FormData) {
    "use server";

    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");

    // Dev / no-SMTP path: just log and re-render
    if (!process.env.SMTP_HOST) {
      console.log({ name, email, message });
      revalidatePath("/contact");
      return; // <-- return void
    }

    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    revalidatePath("/contact");
    // Either quietly finish...
    // return;

    // ...or navigate so the URL shows success:
    // redirect("/contact?sent=1"); // <- 'redirect' returns never (also satisfies the type)
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <form action={sendEmail} className="space-y-4">
        <div>
          <label className="block text-sm">Name</label>
          <input name="name" required className="w-full rounded-xl border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input type="email" name="email" required className="w-full rounded-xl border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea name="message" rows={6} required className="w-full rounded-xl border px-3 py-2" />
        </div>
        <button className="btn btn-primary" type="submit">Send</button>
        <p className="text-xs text-neutral-500">
          By sending, you agree this form emails your message to me. No trackers or cookies are used on this page.
        </p>
      </form>
    </div>
  );
}