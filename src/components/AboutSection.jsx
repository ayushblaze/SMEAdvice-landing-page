function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(100deg, rgba(255,255,255,0.97) 30%, rgba(255,255,255,0.85) 100%), url('https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">About SME Advice</h2>
          <p className="section-subtitle">
            A startup is a newly established business, usually small, started by one or a group of individuals. What differentiates it from other new businesses is that a startup offers a new product or service that is not being given elsewhere in the same way. The keyword is innovation.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-dark/80 md:text-lg">
            The business either develops a new product or service or redevelops a current product or service into something better. You have to follow all the normal procedures for registration.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Startup Registration', 'Complete process support'],
              ['MSME / Udyog', 'Registration guidance'],
              ['Trademark', 'Brand and logo protection'],
              ['Govt Scheme Access', 'Policy-aligned consulting'],
            ].map(([number, label]) => (
              <div key={label} className="rounded-xl border border-brand-dark/10 bg-white p-5 shadow-sm">
                <p className="text-xl font-bold text-brand-teal">{number}</p>
                <p className="mt-1 text-sm text-brand-dark/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-brand-dark/10 bg-brand-dark/95 p-8 text-white shadow-premium backdrop-blur-sm">
          <h3 className="text-2xl font-semibold">What We Help You With</h3>
          <p className="mt-4 leading-relaxed text-white/85">
            Small scale businesses play a vital role in improving the economy of any country. To encourage new and existing business, the government of India has launched many schemes to help small and medium scale businesses to sustain and grow.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            <li>- MSME registration (also known as Udyog Aadhaar / SSI registration)</li>
            <li>- Startup, tax, and certification registrations under one roof</li>
            <li>- Practical consulting focused on growth and compliance</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
