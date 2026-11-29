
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
                  className="btn btn-square h-14 min-h-14 w-14 rounded-2xl border border-white/10 bg-transparent text-sm font-bold text-white/60 shadow-none hover:border-accent hover:bg-transparent hover:text-accent"
                >
                  GH
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="btn btn-square h-14 min-h-14 w-14 rounded-2xl border border-white/10 bg-transparent text-lg font-bold text-white/60 shadow-none hover:border-accent hover:bg-transparent hover:text-accent"
                >
                  in
                </a>

                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Email"
                  className="btn btn-square h-14 min-h-14 w-14 rounded-2xl border border-white/10 bg-transparent text-white/60 shadow-none hover:border-accent hover:bg-transparent hover:text-accent"
                >
                  <Mail size={22} />
                </a>

              </div>
            </div>

            {/* DaisyUI Availability Card */}

            <div className="card rounded-3xl border border-accent/20 bg-accent/[0.04] shadow-none">
              <div className="card-body gap-4 p-8 sm:p-10">

                <span className="badge badge-success badge-xs" />

                <h3 className="card-title font-heading text-xl font-semibold">
                  Open to opportunities
                </h3>

                <p className="text-sm leading-7 text-white/50">
                  Interested in internships, collaborations and
                  opportunities to work on meaningful projects.
                </p>

              </div>
            </div>

          </div>

          {/* DaisyUI Contact Form */}

          <form
            onSubmit={handleSubmit}
            className="card rounded-3xl border border-white/10 bg-card-bg shadow-none"
          >
            <div className="card-body gap-8 p-7 sm:p-10 lg:p-12">

              <div className="grid gap-8 sm:grid-cols-2">

                {/* DaisyUI Input */}

                <fieldset className="fieldset gap-3">
                  <label htmlFor="name" className="fieldset-legend text-sm font-normal text-white/60">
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
                    className="input input-bordered h-14 w-full rounded-xl border-white/10 bg-white/[0.03] px-5 text-base text-white outline-none placeholder:text-white/20 focus:border-accent focus:outline-none"
                  />
                </fieldset>

                {/* DaisyUI Input */}

                <fieldset className="fieldset gap-3">
                  <label htmlFor="email" className="fieldset-legend text-sm font-normal text-white/60">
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
                    className="input input-bordered h-14 w-full rounded-xl border-white/10 bg-white/[0.03] px-5 text-base text-white outline-none placeholder:text-white/20 focus:border-accent focus:outline-none"
                  />
                </fieldset>

              </div>

              {/* DaisyUI Input */}

              <fieldset className="fieldset gap-3">
                <label htmlFor="subject" className="fieldset-legend text-sm font-normal text-white/60">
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
                  className="input input-bordered h-14 w-full rounded-xl border-white/10 bg-white/[0.03] px-5 text-base text-white outline-none placeholder:text-white/20 focus:border-accent focus:outline-none"
                />
              </fieldset>

              {/* DaisyUI Textarea */}

              <fieldset className="fieldset gap-3">
                <label htmlFor="message" className="fieldset-legend text-sm font-normal text-white/60">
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
                  className="textarea textarea-bordered min-h-36 w-full resize-y rounded-xl border-white/10 bg-white/[0.03] px-5 py-4 text-base leading-7 text-white outline-none placeholder:text-white/20 focus:border-accent focus:outline-none"
                />
              </fieldset>

              {/* DaisyUI Button */}

              <button
                type="submit"
                className="btn min-h-14 w-full rounded-xl border-accent bg-accent px-8 text-base font-semibold text-[#080a08] shadow-none transition-all hover:border-[#c9ff83] hover:bg-[#c9ff83] sm:w-auto"
              >
                Send Message
                <Send size={17} />
              </button>

              {/* DaisyUI Alert */}

              {submitted && (
                <div
                  className="alert border border-accent/20 bg-accent/[0.06] text-accent"
                  role="status"
                >
                  <span>
                    ✓ Message sent successfully! Thank you for reaching out.
                  </span>
                </div>
              )}

            </div>
          </form>

        </div>
      </div>
    </section>
  )
}

export default Contact
