import { NextResponse } from "next/server";
import { sendMail, rowsToHtml } from "@/lib/mail";
import { EMAIL_RE, isSpam, str } from "@/lib/forms";

export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  if (isSpam(fd)) return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });

  const firstName = str(fd, "firstName", 80);
  const lastName = str(fd, "lastName", 80);
  const email = str(fd, "email", 200);
  const phone = str(fd, "phone", 40);
  const message = str(fd, "message", 5000);
  if (!firstName || !lastName || !EMAIL_RE.test(email) || phone.replace(/\D/g, "").length < 10 || !message)
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const r = await sendMail({
    subject: `Website contact: ${firstName} ${lastName}`,
    replyTo: email,
    html: rowsToHtml("New Contact Message", [
      ["Name", `${firstName} ${lastName}`],
      ["Email", email],
      ["Phone", phone],
      ["Language", str(fd, "lang", 5)],
      ["Message", message],
    ]),
  });
  return NextResponse.json({ ok: r.ok, error: r.error }, { status: r.status });
}
