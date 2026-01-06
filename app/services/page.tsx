import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, FileText, Users, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Shield,
      title: "Property & Casualty Insurance",
      description:
        "Comprehensive coverage for your business assets, including property damage, liability, and business interruption insurance tailored to your industry.",
    },
    {
      icon: FileText,
      title: "Risk Assessment & Analysis",
      description:
        "Detailed evaluation of your business operations to identify potential risks and vulnerabilities, with actionable recommendations for mitigation.",
    },
    {
      icon: Users,
      title: "Employee Benefits",
      description:
        "Competitive benefits packages including health, dental, vision, life, and disability insurance to help you attract and retain top talent.",
    },
    {
      icon: TrendingUp,
      title: "Claims Management",
      description:
        "Expert guidance through the claims process, ensuring fair and timely resolution while minimizing disruption to your business operations.",
    },
    {
      icon: AlertTriangle,
      title: "Safety Programs",
      description:
        "Customized safety training and compliance programs designed to reduce workplace incidents and lower insurance costs.",
    },
    {
      icon: CheckCircle,
      title: "Policy Review & Optimization",
      description:
        "Regular review of your insurance portfolio to ensure optimal coverage, competitive pricing, and alignment with your evolving business needs.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl opacity-0 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Client <span className="text-accent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Core Brokers offers a comprehensive suite of services designed to help your business thrive. From risk
              assessment to claims management, we're your partner in protection and success.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Process</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a proven methodology to deliver exceptional results for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We learn about your business, operations, and unique risk profile.",
              },
              {
                step: "02",
                title: "Analysis",
                description: "Our team conducts a comprehensive assessment of your current coverage and needs.",
              },
              {
                step: "03",
                title: "Strategy",
                description: "We develop a customized insurance and risk management strategy.",
              },
              {
                step: "04",
                title: "Support",
                description: "Ongoing monitoring, optimization, and dedicated support for your business.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative group opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="text-7xl font-bold text-accent/10 mb-4 group-hover:text-accent/20 transition-colors duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                {index < 3 && <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-accent/20" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Let's discuss your insurance needs</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            Schedule a consultation with our team to learn how we can protect and support your business.
          </p>
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="/contact">Get Started Today</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
