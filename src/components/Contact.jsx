
import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

const emailAddress = 'dsouzanathan2910@gmail.com'
const githubUrl = 'https://github.com/dsouzanathan2910-byte'
const linkedinUrl = 'https://www.linkedin.com/in/nathan-d-souza-556443289/'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })

    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  return (
    <section id="contact" className="px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            05 / Get In Touch
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Let's create
            <span className="text-accent"> something.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/50">
            Have an idea, an opportunity or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          {/* Contact Information */}
          <div className="space-y-12">

            <div>
              <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-white/40">
                EMAIL ME AT
              </p>

              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-3 break-all text-lg font-medium transition-colors hover:text-accent sm:text-xl"
              >
                <Mail size={20} className="shrink-0 text-accent" />
                {emailAddress}
              </a>
            </div>

            <div>
              <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-white/40">
                FIND ME ONLINE
              </p>

              <div className="flex flex-wrap gap-4">

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 text-sm font-bold text-white/60 transition-all hover:border-accent hover:text-accent"
                >
                  GH
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 text-lg font-bold text-white/60 transition-all hover:border-accent hover:text-accent"
                >
                  in
                </a>

                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Email"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 text-white/60 transition-all hover:border-accent hover:text-accent"
                >
                  <Mail size={22} />
                </a>

              </div>
            </div>

            {/* Availability Card */}
            <div className="rounded-3xl border border-accent/20 bg-accent/[0.04] p-8 sm:p-10">
              <span className="mb-5 block h-2 w-2 rounded-full bg-accent" />

              <h3 className="font-heading text-xl font-semibold">
                Open to opportunities
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/50">
                Interested in internships, collaborations and
                opportunities to work on meaningful projects.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-3xl border border-white/10 bg-card-bg p-7 sm:p-10 lg:p-12"
          >

            <div className="grid gap-8 sm:grid-cols-2">

              <div className="space-y-3">
                <label htmlFor="name" className="text-sm text-white/60">
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-base text-white outline-none placeholder:text-white/20 focus:border-accent"
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="email" className="text-sm text-white/60">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-base text-white outline-none placeholder:text-white/20 focus:border-accent"
                />
              </div>

            </div>

            <div className="space-y-3">
              <label htmlFor="subject" className="text-sm text-white/60">
                Subject
              </label>

              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-base text-white outline-none placeholder:text-white/20 focus:border-accent"
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="message" className="text-sm text-white/60">
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your idea..."
                rows={5}
                required
                className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-base leading-7 text-white outline-none placeholder:text-white/20 focus:border-accent"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-xl bg-accent px-8 py-4 font-semibold text-[#080a08] transition-all hover:bg-[#c9ff83] sm:w-auto"
            >
              Send Message
              <Send size={17} />
            </button>

            {submitted && (
              <p
                className="text-sm font-medium leading-7 text-accent"
                role="status"
              >
                ✓ Message sent successfully! Thank you for reaching out.
              </p>
            )}

          </form>

        </div>
      </div>
    </section>
  )
}

export default Contact
