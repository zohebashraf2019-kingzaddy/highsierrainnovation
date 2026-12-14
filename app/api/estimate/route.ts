import { NextResponse } from "next/server";
import { sendMail, rowsToHtml } from "@/lib/mail";
import { EMAIL_RE, isSpam, readImages, str } from "@/lib/forms";

export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  if (isSpam(fd)) return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });

  const f = (k: string, m?: number) => str(fd, k, m);
  const required = ["projectType", "location", "propertyType", "description", "timeline", "firstName", "lastName", "email", "phone", "contactMethod"];
  if (required.some((k) => !f(k)) || !EMAIL_RE.test(f("email")) || f("phone").replace(/\D/g, "").length < 10 || f("consent") !== "yes")
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const imgs = await readImages(fd, "photos");
  if (!imgs.ok) return NextResponse.json({ ok: false, error: imgs.error }, { status: 422 });

  const r = await sendMail({
    subject: `Estimate request: ${f("projectType")} — ${f("firstName")} ${f("lastName")}`,
    replyTo: f("email"),
    attachments: imgs.files,
    html: rowsToHtml("New Free Estimate Request", [
      ["Project type", f("projectType")],
      ["Address / ZIP", f("location", 300)],
      ["Property type", f("propertyType")],
      ["Timeline", f("timeline")],
      ["Estimated budget", f("budget") || "Not provided"],
      ["Description", f("description", 5000)],
      ["Name", `${f("firstName")} ${f("lastName")}`],
      ["Email", f("email")],
      ["Phone", f("phone")],
      ["Preferred contact", f("contactMethod")],
      ["Consultation availability", fd.getAll("availability").join(", ")],
      ["Photos attached", String(imgs.files.length)],
      ["Language", f("lang", 5)],
      ["Consent", "Customer agreed to be contacted about this request"],
    ]),
  });
  return NextResponse.json({ ok: r.ok, error: r.error }, { status: r.status });
}
