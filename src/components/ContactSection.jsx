function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 text-white md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(120deg, rgba(31,55,64,0.94) 0%, rgba(6,109,116,0.86) 100%), url('https://images.pexels.com/photos/3182834/pexels-photo-3182834.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="section-container grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">Contact us</h2>
          <p className="mt-4 max-w-xl text-white/80">
            Connect with SME Advice for registrations, certifications, and business compliance consulting.
          </p>
          <div className="mt-8 space-y-2 text-sm text-white/85">
            <p>Address: Office No. 99, Near D Park, Pandav Nagar, New Delhi 110092</p>
            <p>Phone: +91 9811659921</p>
            <p>Email: info@smeadvice.in</p>
            <p>Website: www.smeadvice.in</p>
          </div>
        </div>

        <form className="rounded-2xl border border-white/20 bg-white/95 p-6 text-brand-dark shadow-premium backdrop-blur md:p-8">
          <div className="grid gap-4">
            <input className="rounded-lg border border-brand-dark/20 px-4 py-3 outline-none transition focus:border-brand-teal" placeholder="Your Name" type="text" />
            <input className="rounded-lg border border-brand-dark/20 px-4 py-3 outline-none transition focus:border-brand-teal" placeholder="Email" type="email" />
            <input className="rounded-lg border border-brand-dark/20 px-4 py-3 outline-none transition focus:border-brand-teal" placeholder="Phone Number" type="tel" />
            <textarea className="min-h-28 rounded-lg border border-brand-dark/20 px-4 py-3 outline-none transition focus:border-brand-teal" placeholder="Tell us about your requirement" />
            <button type="button" className="rounded-lg bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark">
              Contact us
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
