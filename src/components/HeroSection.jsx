import { motion } from 'framer-motion'

const progressItems = [
  { title: 'Business Registrations', value: '100% guidance', duration: 1.2, delay: 0.2 },
  { title: 'Govt Policy Connect', value: 'End-to-end support', duration: 2, delay: 0.35 },
  { title: 'Compliance Advisory', value: 'Expert consulting', duration: 2.8, delay: 0.5 },
]

function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-24 text-white md:pb-24 md:pt-32 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(112deg, rgba(31,55,64,0.94) 0%, rgba(6,109,116,0.86) 55%, rgba(31,55,64,0.9) 100%), url('https://images.pexels.com/photos/8867434/pexels-photo-8867434.jpeg?auto=compress&cs=tinysrgb&w=1600')",
      }}
    >
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-brand-apricot/30 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-teal/30 blur-3xl" />
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.25, 0.4, 0.25] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute right-10 top-16 h-40 w-40 rounded-full bg-brand-apricot/40 blur-3xl"
      />

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-block rounded-full border border-white/40 bg-white/10 px-4 py-1 text-sm font-medium">
            Welcomes you to
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            SME Advice
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            Connect your business to Govt Policies.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#services" className="rounded-full bg-brand-apricot px-6 py-3 text-sm font-semibold text-brand-dark transition hover:-translate-y-0.5">
              Register your Business in Startup
            </a>
            <a href="#contact" className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-brand-dark">
              Contact us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl bg-white/10 p-6 shadow-premium backdrop-blur-sm"
        >
          <div className="rounded-2xl bg-white p-8 text-brand-dark">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-teal">Why Businesses Choose Us</p>
            <div className="mt-6 space-y-5">
              {progressItems.map((item) => (
                <div key={item.title}>
                  <div className="mb-2 flex items-center justify-between text-sm font-medium">
                    <span>{item.title}</span>
                    <span className="text-brand-teal">{item.value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-brand-dark/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: item.duration, delay: item.delay, ease: 'easeInOut' }}
                      className="h-full rounded-full bg-brand-teal"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
