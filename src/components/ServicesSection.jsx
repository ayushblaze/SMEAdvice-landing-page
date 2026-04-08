import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const services = [
  {
    title: 'MSME Registration (Udyog Aadhaar / SSI)',
    desc: 'Small and medium businesses can avail beneficial government schemes through MSME registration. MSME certificate support is provided for micro enterprises.',
  },
  {
    title: 'Trademark Registration',
    desc: 'Trademark registration for brand name and logo in the relevant trademark class. Guidance is provided across all 45 trademark classes for goods and services.',
  },
  {
    title: 'NSIC Registration (SPRS)',
    desc: 'Registration support under NSIC Single Point Registration Scheme (SPRS) for participation in Government Purchases and policy benefits for MSEs.',
  },
  {
    title: 'IEC Code Registration',
    desc: 'Importer Exporter Code (IEC) is mandatory for import and export in India. Assistance for obtaining the 10 digit IEC for individuals and business entities.',
  },
  {
    title: 'GeM Registration',
    desc: 'Government e Marketplace (GeM) onboarding support for online procurement opportunities with government departments, PSUs, and organizations.',
  },
  {
    title: 'Digital Signature Certificate (DSC)',
    desc: 'Digital signature certificate assistance for identity validation, authentication, document security, and reduced processing time in online filings.',
  },
  {
    title: 'FSSAI Registration',
    desc: 'Mandatory registration support for food processing, manufacturing, packaging, distribution, and selling under FSSAI Act 2006 standards and hygiene norms.',
  },
  {
    title: 'Shop and Establishment Registration',
    desc: 'State-wise registration support under the Shop and Establishment Act for proprietors and businesses operating shops and commercial establishments.',
  },
  {
    title: 'Factory License',
    desc: 'Factory license support under the Factory Act 1948, including registration formalities with local authorities and Department of Factories and Boilers.',
  },
  {
    title: 'GST Registration',
    desc: 'GST registration support for eligible businesses based on turnover threshold and service category, with proper guidance on applicability and process.',
  },
  {
    title: 'ISO Certification',
    desc: 'ISO certification guidance to ensure customer and regulatory requirements are met with a focus on quality standards and continuous improvement.',
  },
  {
    title: 'CE Certification',
    desc: 'CE marking support for products sold in the EEA with compliance for health, safety, and environmental protection standards.',
  },
  {
    title: 'Food Contact Material Compliance',
    desc: 'Consultancy for regulatory compliance and product safety across food contact material value chain design and manufacturing processes.',
  },
  {
    title: 'GMP Certification',
    desc: 'Good Manufacturing Practice (GMP) support for consistent production and quality-controlled pharmaceutical manufacturing as per standards.',
  },
  {
    title: 'HACCP Certification',
    desc: 'HACCP implementation and certification support to identify and control biological, chemical, and physical food safety hazards.',
  },
  {
    title: 'RoHS Certification',
    desc: 'RoHS compliance support for restriction of hazardous substances in electrical and electronic equipment for European Union requirements.',
  },
  {
    title: 'Trade License',
    desc: 'Municipal trade license support for businesses to lawfully carry out specified operations under local authority permissions.',
  },
]

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(244,207,174,0.25) 100%), url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="absolute inset-0 bg-white/40" />
      <div className="section-container relative">
        <h2 className="section-title">Our Best Services</h2>
        <p className="section-subtitle">
          Every registration service gives best growth your business.
        </p>

        <div className="relative mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="group rounded-2xl border border-brand-dark/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
            >
              <CheckCircle2 className="h-10 w-10 rounded-xl bg-brand-apricot/60 p-2 text-brand-teal" />
              <h3 className="mt-4 text-lg font-semibold text-brand-dark">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-dark/75">{service.desc}</p>
              <a href="#contact" className="mt-4 inline-flex text-sm font-semibold text-brand-teal transition group-hover:text-brand-dark">
                Know more
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
