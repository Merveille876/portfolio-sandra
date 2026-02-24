import { NextResponse } from "next/server"
import { Resend } from "resend"

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY!)

    const formData = await req.formData()

    const name = formData.get("name")
    const email = formData.get("email")
    const message = formData.get("message")

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      )
    }

    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "maboufangs@gmail.com",
      subject: "New Portfolio Message",
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error("Contact API Error:", error)

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}