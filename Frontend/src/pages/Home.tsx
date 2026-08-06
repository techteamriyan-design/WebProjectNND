import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { Smartphone, CreditCard, TrendingUp, Shield, ArrowRight, CheckCircle2, Zap, Layers, Code2, Phone, ThumbsUp, Award, Handshake, Users, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    icon: Smartphone,
    title: 'Mobile Recharge',
    description: 'Top up your mobile and DTH services in seconds.',
    href: '/services/mobile-recharge'
  },
  {
    icon: CreditCard,
    title: 'Bill Payments',
    description: 'Effortlessly handle all your utility and bill payments.',
    href: '/services/bill-payments'
  },
  {
    icon: TrendingUp,
    title: 'Investments',
    description: 'Discover intelligent ways to grow your wealth.',
    href: '/services/investments'
  },
  {
    icon: Shield,
    title: 'Insurance',
    description: 'Protect what matters most with our accessible insurance plans.',
    href: '/services/insurance'
  },
]

const features = [
  {
    icon: CheckCircle2,
    title: 'Outstanding Service',
    description: 'Best-in-class customer support available 24/7'
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Safe and secure banking experience'
  },
  {
    icon: Zap,
    title: 'Seamless',
    description: 'One app for all financial needs'
  },
  {
    icon: TrendingUp,
    title: 'Transparent',
    description: 'No hidden fees, complete transparency'
  },
]

const solutions = [
  {
    icon: Layers,
    title: 'All-in-one solution',
    description: 'Our team guides you through a seamless digital transformation. From initial concept and UI/UX design to development and ongoing support, we collaborate with you at every stage.'
  },
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'We believe clean code is intuitive and easily understood by any developer. It is readable, scalable, and maintainable, ensuring long-term project health and collaboration.'
  },
  {
    icon: Phone,
    title: '24X7 Support',
    description: 'Our top-tier customer service team is dedicated to assisting you around the clock, ready to answer your questions and resolve any issues.'
  },
  {
    icon: ThumbsUp,
    title: 'Easy Integration',
    description: 'Our platform offers straightforward integration for your web and mobile applications, allowing for a quick and simple setup process.'
  },
]

const values = [
  {
    icon: Award,
    title: 'Integrity',
    description: 'We are committed to upholding the highest standards of honesty in all our interactions.'
  },
  {
    icon: Handshake,
    title: 'Trust',
    description: 'We build relationships by consistently delivering on the promises we make to you.'
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Our customers are the focal point of our strategy, inspiring everything we create.'
  },
  {
    icon: BarChart3,
    title: 'Transparency',
    description: 'We believe in open communication and take pride in being transparent in all our decisions.'
  },
]

const partners = [
  { name: 'Razorpay', src: '/partners/cp1.jpeg', href: 'https://razorpay.com' },
  { name: 'Cashfree Payments', src: '/partners/cp2.jpeg', href: 'https://www.cashfree.com' },
  { name: 'Fino Payments Bank', src: '/partners/cp3.jpeg', href: 'https://www.finobank.com' },
  { name: 'K1 Pay India', src: '/partners/cp5.jpeg', href: 'https://www.k1payindia.com' },
  { name: 'PaySprint', src: '/partners/cp6.jpeg', href: 'https://paysprint.in' },
  { name: 'Kotak', src: '/partners/cp7.jpeg', href: 'https://www.kotak.com' },
  { name: 'IDFC FIRST Bank', src: '/partners/cp8.jpeg', href: 'https://www.idfcfirstbank.com' },
  { name: 'PayU', src: '/partners/cp9.jpeg', href: 'https://payu.in' },
  { name: 'Toshani', src: '/partners/cp10.jpeg', href: 'https://www.toshani.co.in' },
  { name: 'Pay2ALL Services Pvt Ltd', src: '/partners/cp11.jpeg', href: 'https://www.pay2all.in' },
  { name: 'Book Nearby', src: '/partners/cp12.jpeg', href: 'https://www.booknearbys.com' },
]

const journeyMilestones = [
  { year: '2018', title: 'Our Inception', description: 'eSmartPay was founded with a bold vision to redefine the future of finance in India.' },
  { year: '2019', title: 'Strategic Expansion', description: 'We extended our services, establishing a strong presence in major cities across India.' },
  { year: '2021', title: 'Nationwide Growth', description: 'Achieved PAN India operations, growing our network to over 25,000 Direct Business Outlets.' },
  { year: '2023', title: 'Driving Innovation', description: 'Introduced a new wave of pioneering financial products and cutting-edge solutions.' },
  { year: '2024', title: 'Market Leadership', description: 'Emerged as a leading fintech platform, trusted by a community of over 500,000 users.' },
]

export default function HomePage() {
  const [journeyIndex, setJourneyIndex] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    option: '',
    address: '',
  })

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 px-4 sm:px-6 lg:px-8 flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -50, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
              >
                <span className="text-sm font-semibold text-primary">Transforming India's Financial Landscape</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl sm:text-6xl font-bold leading-tight mb-6"
              >
                Your All-in-One Financial <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Hub</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-muted-foreground mb-8 leading-relaxed"
              >
                Seamlessly manage recharges, bill payments, investments, insurance, and banking from a single, secure platform.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex gap-4 flex-wrap"
              >
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    Get Started <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition-all"
                >
                  Learn More
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-12 flex gap-8"
              >
                {[
                  { number: '500K+', label: 'Happy Users' },
                  { number: '25K+', label: 'Partner Outlets' },
                  { number: '21M+', label: 'Services Delivered' },
                ].map((stat, i) => (
                  <div key={i}>
                    <h3 className="text-3xl font-bold text-primary">{stat.number}</h3>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hidden md:flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative w-full max-w-md"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl" />
                <div className="relative bg-card border border-border rounded-3xl p-8 backdrop-blur-sm">
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Zap className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold">Fast & Secure</p>
                          <p className="text-xs text-muted-foreground">Your transactions protected</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Explore Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive suite of financial tools designed for your convenience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Link to={service.href}>
                    <div className="group bg-card border border-border rounded-xl p-8 h-full cursor-pointer hover:shadow-lg hover:border-primary/50 transition-all">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4"
                      >
                        <Icon className="w-7 h-7 text-primary" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                      <p className="text-muted-foreground">{service.description}</p>
                      <div className="mt-4 flex items-center text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                        Learn more <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose eSmartPay?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the advantages that make us a trusted choice for thousands across India.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-4"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
