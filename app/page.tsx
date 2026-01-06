"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TeamCarousel } from "@/components/team-carousel"
import { ScrollAnimation } from "@/components/scroll-animation"
import { TiltCard } from "@/components/tilt-card"
import { ScrollProgress } from "@/components/scroll-progress"
import { TextReveal } from "@/components/text-reveal"
import { SlideCard } from "@/components/slide-card"
import { TextRotator } from "@/components/text-rotator"
import Link from "next/link"
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Target,
  Heart,
  Award,
  X,
  CheckCircle2,
  ArrowRight,
  Building2,
  Briefcase,
  Phone,
  Play,
  Zap,
  Globe,
  Layout,
  Calendar,
  ShieldPlus,
  FileText,
  HardHat,
  Stethoscope,
  Truck,
  Gavel,
  Anchor
} from "lucide-react"
import { useEffect, useState, useRef } from "react"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [stats, setStats] = useState({ experience: 0, experts: 0, industries: 0, clients: 0 })
  const statsRef = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  // Scroll listener for parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Stats counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const startTime = Date.now()
          const animate = () => {
            const now = Date.now()
            const progress = Math.min((now - startTime) / duration, 1)
            const ease = (t: number) => 1 - Math.pow(1 - t, 3)
            setStats({
              experience: Math.floor(ease(progress) * 137),
              experts: Math.floor(ease(progress) * 8),
              industries: Math.floor(ease(progress) * 15),
              clients: Math.floor(ease(progress) * 500)
            })
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 },
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [hasAnimated])

  const team = [
    { name: "Chris Trudeau", role: "Partner", experience: "18+ years", image: "/team/chris-trudeau.jpg", slug: "chris-trudeau" },
    { name: "Corey Kroviak", role: "Partner", experience: "18+ years", image: "/team/corey-kroviak.jpg", slug: "corey-kroviak" },
    { name: "Jim Rose", role: "Senior Advisor", experience: "36+ years", image: "/team/jim-rose.jpg", slug: "jim-rose" },
    { name: "John Von Der Ahe", role: "Partner", experience: "20+ years", image: "/team/john-von-der-ahe.jpg", slug: "john-von-der-ahe" },
    { name: "Shea Henderson", role: "Senior Account Manager", experience: "11+ years", image: "/team/shea-henderson.jpg", slug: "shea-henderson" },
    { name: "Melissa Woods-Altergott", role: "Senior Account Manager", experience: "11+ years", image: "/team/melissa-woods-altergott.jpg", slug: "melissa-woods-altergott" },
    { name: "Nicole Corey", role: "Work Comp Claim Consultant", experience: "25+ years", image: "/team/nicole-corey.jpg", slug: "nicole-corey" },
  ]

  const slideServices = [
    {
      title: "Concierge Service",
      subtitle: "We go beyond basic transactions acting as an extension of your business.",
      description: "Our dedicated team provides personalized advice and ongoing support, acting as a true partner in your success.",
      icon: Users,
      buttonText: "Learn More",
      href: "/services",
      features: ["Personalized Advice", "Ongoing Support", "Business Extension"],
      color: "bg-accent" // Blue
    },
    {
      title: "Data-Driven Approach",
      subtitle: "Leveraging analytics to identify risks and tailor solutions.",
      description: "We use advanced data and analytics to identify potential risks and tailor insurance solutions that meet your specific needs.",
      icon: TrendingUp,
      buttonText: "Our Approach",
      href: "/about",
      features: ["Risk Identification", "Tailored Solutions", "Advanced Analytics"],
      color: "bg-accent" // Standardized to Blue
    },
    {
      title: "Proactive Risk Management",
      subtitle: "Comprehensive plans that minimize exposure and prevent claims.",
      description: "We work with you to develop a comprehensive risk management plan that minimizes exposure and helps prevent claims before they happen.",
      icon: ShieldCheck,
      buttonText: "Risk Services",
      href: "/services",
      features: ["Exposure Minimization", "Claims Prevention", "Comprehensive Plans"],
      color: "bg-accent" // Standardized to Blue
    }
  ]

  const eventRotatorItems = [
    {
      title: "Personalized coverage and advice",
      description: "We understand that you have many options. We provide coverage tailored specifically to your unique business needs.",
      buttonText: "View Services",
      href: "/services"
    },
    {
      title: "Deep understanding of middle market business",
      description: "Over our many years in the industry, we have identified what businesses really need from their broker.",
      buttonText: "About Us",
      href: "/about"
    },
    {
      title: "Seamless coordination of risk management",
      description: "We integrate insurance with proactive risk management to provide a holistic protection strategy.",
      buttonText: "Contact Us",
      href: "/contact"
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      <ScrollProgress />
      <Header />

      {/* Hero Section - Breathe Animation */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Breathe Background */}
        <div
          className="absolute inset-0 z-0 animate-breathe"
          style={{ transformOrigin: "center center" }}
        >
          <img
            src="/images/image.png"
            alt="Core Brokers Team"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent opacity-90" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 py-32">
          <div className="max-w-4xl">
            <h1 className="text-hero text-white mb-8">
              <TextReveal text="Creative Resources to" className="block" />
              <span className="text-accent block mt-2 animate-fade-in-up animation-delay-600 opacity-0 fill-mode-forwards">Help You Win</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12 opacity-0 animate-fade-in-up animation-delay-800 max-w-2xl font-light">
              Concierge-level service and data-driven risk management for middle-market businesses.
              We're with you every step of the way.
            </p>

            <div className="flex flex-wrap gap-6 opacity-0 animate-fade-in-up animation-delay-1000">
              <Button
                size="lg"
                asChild
                className="bg-accent hover:bg-accent/90 text-white font-bold px-10 py-7 text-lg h-auto rounded-xl shadow-[0_0_20px_rgba(22,163,74,0.3)] hover:shadow-[0_0_30px_rgba(22,163,74,0.5)] transition-all duration-300 group btn-glow hover:scale-105"
              >
                <Link href="/contact">
                  Get Started
                  <span className="ml-2 bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:border-white/50 font-semibold px-10 py-7 text-lg h-auto rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                <Link href="/services">Our Services</Link>
              </Button>
            </div>

            {/* Features List */}
            <ul className="flex flex-col sm:flex-row gap-6 mt-12 text-sm font-medium text-white/90 animate-fade-in-up delay-300">
              {[
                "Proactive Risk Management",
                "Data-Driven Insights",
                "Concierge-Level Service",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shadow-[0_0_15px_rgba(22,163,74,0.3)]">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technology Section - Vertical Slide Cards */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-background relative overflow-hidden">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <ScrollAnimation>
              <h2 className="text-section-title mb-6">
                Technology that <br />puts <span className="text-accent">people first</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Whatever your work, wherever it takes you, however you need to connect, we're with you.
                With cutting-edge technology and people-driven customer service, we provide straightforward
                management that does the business.
              </p>
            </ScrollAnimation>

            {/* Circular Icon Array Graphic */}
            <ScrollAnimation animation="scale" className="hidden lg:flex justify-center items-center">
              <div className="relative w-[500px] h-[500px] flex items-center justify-center">
                {/* Background Circle */}
                <div className="absolute inset-0 bg-accent rounded-full" />
                <div className="absolute inset-16 bg-accent/80 rounded-full" />

                {/* Central Icon (Static) */}
                <div className="absolute z-20 w-32 h-32 bg-primary rounded-3xl flex items-center justify-center shadow-2xl">
                  <ShieldPlus className="w-16 h-16 text-accent" />
                </div>

                {/* Orbiting Icons - Simple flat rotation */}
                <div
                  className="absolute inset-0"
                  style={{ animation: 'spin 30s linear infinite' }}
                >
                  {[
                    { Icon: FileText, angle: 0 },
                    { Icon: HardHat, angle: 45 },
                    { Icon: Stethoscope, angle: 90 },
                    { Icon: Truck, angle: 135 },
                    { Icon: Building2, angle: 180 },
                    { Icon: Users, angle: 225 },
                    { Icon: Gavel, angle: 270 },
                    { Icon: Anchor, angle: 315 },
                  ].map((item, i) => {
                    const radius = 190;
                    const angleRad = (item.angle * Math.PI) / 180;
                    const x = Math.cos(angleRad) * radius;
                    const y = Math.sin(angleRad) * radius;

                    return (
                      <div
                        key={i}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                      >
                        {/* Counter-rotate to keep icons upright */}
                        <div style={{ animation: 'spin 30s linear infinite reverse' }}>
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <item.Icon className="w-5 h-5 text-accent" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {slideServices.map((service, index) => (
              <ScrollAnimation key={index} delay={index * 150} animation="fade-up">
                <SlideCard {...service} />
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Events / Process Section - Text Rotator */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#F6F6F6] relative overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Content Rotator */}
            <ScrollAnimation animation="slide-left">
              <div className="relative z-10">
                <div className="mb-4 text-sm font-bold tracking-widest uppercase text-muted-foreground">
                  Our Approach
                </div>
                <TextRotator items={eventRotatorItems} />
              </div>
            </ScrollAnimation>

            {/* Stylized Image */}
            <ScrollAnimation animation="slide-right">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[600px] w-full group">
                <img
                  src="/images/image.png"
                  alt="Strategic Planning"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />

                <div className="absolute bottom-10 left-10 right-10">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full mb-4 border border-white/20">
                    <Award className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">Excellence in Service</span>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

          </div>
        </div>
      </section>

      {/* Comparison Section - Split Layout */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-background overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <ScrollAnimation className="text-center mb-16 lg:mb-24">
            <h2 className="text-section-title mb-6">Why Core Brokers?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience the difference between traditional brokers and our concierge-level approach.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 max-w-6xl mx-auto">
            <ScrollAnimation animation="slide-left" className="h-full">
              <Card className="border border-gray-300 bg-white rounded-[2rem] overflow-hidden h-full hover:shadow-xl transition-all duration-300 relative group">
                <CardContent className="p-10 lg:p-14 relative z-10">
                  <h3 className="text-3xl font-bold mb-10 text-black">Without Core Brokers</h3>
                  <ul className="space-y-6">
                    {[
                      "Generic coverage that doesn't fit your unique needs",
                      "Reactive service only when problems arise",
                      "Limited understanding of your industry challenges",
                      "Lack of proactive risk management strategies",
                      "Transactional relationship focused on renewals",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-5">
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 border border-red-200">
                          <X className="w-4 h-4 text-red-600 font-bold" />
                        </div>
                        <span className="text-lg text-gray-900 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-right" className="h-full">
              <Card className="border-2 border-accent/20 bg-primary text-white rounded-[2rem] overflow-hidden h-full shadow-2xl relative">
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
                <CardContent className="p-10 lg:p-14 relative z-10">
                  <h3 className="text-3xl font-bold mb-10 text-accent">With Core Brokers</h3>
                  <ul className="space-y-6">
                    {[
                      "Personalized coverage tailored to your business goals",
                      "Proactive support and ongoing guidance",
                      "Deep expertise in middle-market commercial businesses",
                      "Data-driven risk management and prevention strategies",
                      "True partnership invested in your long-term success",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-5">
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-[0_0_15px_rgba(31,101,58,0.3)]">
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                        </div>
                        <span className="text-lg font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Stats Section - Dark with Noise Texture */}
      <section
        ref={statsRef}
        className="py-24 lg:py-32 px-6 lg:px-8 bg-primary text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none z-0" />
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-gradient-to-t from-accent/5 to-transparent pointer-events-none z-0" />

        <div className="mx-auto max-w-7xl relative z-10">
          <ScrollAnimation className="text-center mb-16 lg:mb-20">
            <h2 className="text-section-title mb-6">By the numbers</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Our commitment to excellence is reflected in our results and client satisfaction.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {[
              { value: stats.experience, suffix: "+", label: "Years Combined Experience", color: "text-accent" },
              { value: stats.experts, suffix: "", label: "Insurance Experts", color: "text-accent" },
              { value: stats.industries, suffix: "+", label: "Industries Served", color: "text-accent" },
              { value: stats.clients, suffix: "+", label: "Businesses Protected", color: "text-accent" },
            ].map((stat, index) => (
              <ScrollAnimation key={index} delay={index * 100} className="text-center pt-8 first:pt-0 lg:pt-0">
                <div className={`text-6xl lg:text-7xl font-black mb-4 tracking-tighter tabular-nums ${stat.color}`}>
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-lg font-medium text-white/60 uppercase tracking-widest text-xs">{stat.label}</div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-background relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-muted to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl">
          <ScrollAnimation className="text-center mb-16 lg:mb-24">
            <h2 className="text-section-title mb-6">Meet the team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our experienced professionals bring decades of insurance expertise.
            </p>
          </ScrollAnimation>

          <div className="relative -mx-6 lg:mx-0">
            <TeamCarousel team={team} />
          </div>

          <ScrollAnimation className="text-center mt-16">
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-foreground hover:bg-foreground hover:text-background font-bold px-10 py-6 rounded-xl transition-all duration-300 group"
            >
              <Link href="/about">
                View All Partners
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA Section - Magnetic & Glow */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-accent relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-black/5 rounded-full animate-[pulse-subtle_4s_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] border border-black/5 rounded-full animate-[pulse-subtle_4s_infinite_1s]" />

        <div className="mx-auto max-w-4xl text-center relative z-10">
          <ScrollAnimation>
            <h2 className="text-4xl md:text-6xl font-black text-primary mb-8 tracking-tight">
              Ready to experience the Core difference?
            </h2>
            <p className="text-xl md:text-2xl text-primary/80 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
              Let's discuss how we can provide the concierge-level insurance service your business deserves.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-primary hover:bg-primary/90 text-white font-bold px-12 py-8 text-xl h-auto rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300 group btn-glow"
              >
                <Link href="/contact">
                  <Phone className="mr-3 w-6 h-6" />
                  Contact Us Today
                </Link>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <Footer />
    </div>
  )
}
