"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function Home() {
  const [dark, setDark] = useState(true)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()

  setLoading(true)
  setStatus("idle")

  const form = e.currentTarget
  const formData = new FormData(form)

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    })

    const data = await res.json()

    if (res.ok && data.success) {
      setStatus("success")

      // ✅ Reset form SAFE WAY
      form.reset()
    } else {
      setStatus("error")
    }

  } catch (error) {
    console.error(error)
    setStatus("error")
  }

  setLoading(false)
}

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const theme = dark
    ? "bg-black text-white"
    : "bg-white text-black"

  return (
    <main className={`${theme} min-h-screen transition-all duration-500`}>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto">
        <h1 className="font-bold text-xl">SM</h1>
        <button
          onClick={() => setDark(!dark)}
          className="border px-4 py-2 rounded-xl"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>
      

      {/* HERO */}
    <section className="text-center mt-20 px-6">
  <motion.h1
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="text-5xl font-bold"
  >
    Maboufang Sandra Merveille
  </motion.h1>

  <div className="mt-6 flex justify-center">
    <span className="px-4 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
      ● Available for Remote Work
    </span>
  </div>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5 }}
    className="mt-6 text-lg opacity-80 max-w-3xl mx-auto leading-relaxed"
  >
    Frontend Software Engineer specializing in React & Next.js.  
    API Development • Workflow Automation • Data Analysis.  
    I design and build scalable, high-performance digital systems.  
    <br />
    <span className="text-blue-500 font-semibold">
      🌍 Open to Remote Opportunities Worldwide
    </span>
  </motion.p>

        <div className="mt-10 flex justify-center gap-6">
          <a
            href="/Sandra_Merveille_CV.pdf"
            className="bg-blue-600 px-6 py-3 rounded-xl hover:scale-105 transition"
            download
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="border px-6 py-3 rounded-xl hover:scale-105 transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-5xl mx-auto mt-28 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Selected Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 border rounded-2xl"
          >
            <h3 className="text-xl font-bold">MSM Activity</h3>
            <p className="mt-3 opacity-80">
              Corporate website presenting digital transformation services.
            </p>
            <a
              href="https://msmactivity.com"
              target="_blank"
              className="text-blue-500 mt-4 inline-block"
            >
              Visit →
            </a>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 border rounded-2xl"
          >
            <h3 className="text-xl font-bold">EYIMO Services Auto</h3>
            <p className="mt-3 opacity-80">
              Interactive service-based website with structured UI components.
            </p>
            <a
              href="https://eyimoservices.com"
              target="_blank"
              className="text-blue-500 mt-4 inline-block"
            >
              Visit →
            </a>
          </motion.div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="max-w-xl mx-auto mt-28 px-6 pb-20">
        <h2 className="text-3xl font-semibold text-center mb-8">
          Contact
        </h2>

   <form
  onSubmit={handleSubmit}
  className="flex flex-col gap-4"
>
  <input
    name="name"
    placeholder="Your Name"
    required
    className={`p-3 border rounded-xl ${
      dark
        ? "bg-gray-900 text-white border-gray-700 placeholder-gray-400"
        : "bg-gray-100 text-black border-gray-300 placeholder-gray-500"
    }`}
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
    className={`p-3 border rounded-xl ${
      dark
        ? "bg-gray-900 text-white border-gray-700 placeholder-gray-400"
        : "bg-gray-100 text-black border-gray-300 placeholder-gray-500"
    }`}
  />

  <textarea
    name="message"
    placeholder="Your Message"
    required
    className={`p-3 border rounded-xl ${
      dark
        ? "bg-gray-900 text-white border-gray-700 placeholder-gray-400"
        : "bg-gray-100 text-black border-gray-300 placeholder-gray-500"
    }`}
  />

  <button
    type="submit"
    disabled={loading}
    className="bg-blue-600 py-3 rounded-xl hover:scale-105 transition disabled:opacity-50"
  >
    {loading ? "Sending..." : "Send Message"}
  </button>

  {status === "success" && (
    <p className="text-green-500 text-center">
      ✅ Message sent successfully!
    </p>
  )}

  {status === "error" && (
    <p className="text-red-500 text-center">
      ❌ Failed to send message.
    </p>
  )}
</form>
      </section>

    </main>
  )
}