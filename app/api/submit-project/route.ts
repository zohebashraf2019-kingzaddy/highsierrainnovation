import { NextResponse } from "next/server";
import { sendMail, rowsToHtml } from "@/lib/mail";
import { EMAIL_RE, isSpam, readImages, str } from "@/lib/forms";

/**
 * Customer project photo submissions are emailed to the company for review.
 * Nothing is published automatically.
 */
export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  if (isSpam(fd)) return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });

  const f = (k: string, m?: number) => str(fd, k, m);
  if (!f("name") || !EMAIL_RE.test(f("email")) || !f("projectType") || f("permission") !== "yes")
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const imgs = await readImages(fd, "photos");
  if (!imgs.ok) return NextResponse.json({ ok: false, error: imgs.error }, { status: 422 });
  if (imgs.files.length === 0) return NextResponse.json({ ok: false, error: "no_files" }, { status: 422 });

  const r = await sendMail({
    subject: `Project photo submission (review required): ${f("name")}`,
    replyTo: f("email"),
    attachments: imgs.files,
    html: rowsToHtml("Customer Project Photo Submission — Review Before Publishing", [
      ["Customer name", f("name")],
      ["Email", f("email")],
      ["Project type", f("projectType")],
      ["Location / reference", f("location", 300)],
      ["Description", f("description", 5000)],
      ["Photos", String(imgs.files.length)],
      ["Permission to publish", "Granted by submitter (subject to company review)"],
      ["Language", f("lang", 5)],
    ]),
  });
  return NextResponse.json({ ok: r.ok, error: r.error }, { status: r.status });
}
