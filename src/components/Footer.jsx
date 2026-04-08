function Footer() {
  return (
    <footer className="border-t border-brand-dark/10 bg-white py-12">
      <div className="section-container grid gap-8 text-sm text-brand-dark/75 md:grid-cols-4">
        <div>
          <h3 className="text-base font-semibold text-brand-dark">Contact us</h3>
          <p className="mt-3">Address</p>
          <p>Office No. 99, Near D Park</p>
          <p>Pandav Nagar, New Delhi 110092</p>
          <p className="mt-3">Phone</p>
          <p>+91 9811659921</p>
          <p className="mt-3">Email</p>
          <p>info@smeadvice.in</p>
          <p>www.smeadvice.in</p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-brand-dark">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2">
            <a href="#home" className="transition hover:text-brand-teal">Home</a>
            <a href="#about" className="transition hover:text-brand-teal">About Us</a>
            <a href="#services" className="transition hover:text-brand-teal">Services</a>
            <a href="#contact" className="transition hover:text-brand-teal">Contact us</a>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-brand-dark">Follow us</h3>
          <div className="mt-3 flex flex-col gap-2">
            <a href="#" className="transition hover:text-brand-teal">Facebook</a>
            <a href="#" className="transition hover:text-brand-teal">Google</a>
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-brand-dark">Disclaimer</h3>
          <p className="mt-3 leading-relaxed">
            DISCLAMER : We are a consultant in India and professionals in Start-up consultation and understand the requirements of today’s enterprises. We are merely a consultancy service-providing company and not in any affiliation/ collaboration with any Government/Non-Government Agency/Institutions/Organization/Department.
          </p>
        </div>
      </div>

      <div className="section-container mt-8 flex flex-col gap-2 border-t border-brand-dark/10 pt-5 text-sm text-brand-dark/70 sm:flex-row sm:items-center sm:justify-between">
        <p>SME Advice &copy; 2026 All rights reserved.</p>
        <p className="text-brand-dark/80">Developed by spide.dev</p>
      </div>
    </footer>
  )
}

export default Footer
