import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Building2, Truck, Factory, Store, Hammer, Package } from "lucide-react"

export default function IndustriesPage() {
  const industries = [
    {
      icon: Building2,
      title: "Real Estate & Property Management",
      description:
        "Specialized coverage for property owners, developers, and management companies, including general liability, property coverage, and professional liability.",
    },
    {
      icon: Truck,
      title: "Transportation & Logistics",
      description:
        "Comprehensive insurance solutions for trucking companies, freight forwarders, and logistics providers, including auto liability and cargo coverage.",
    },
    {
      icon: Factory,
      title: "Manufacturing",
      description:
        "Tailored protection for manufacturers, including property coverage, product liability, equipment breakdown, and business interruption insurance.",
    },
    {
      icon: Store,
      title: "Retail & Hospitality",
      description:
        "Complete coverage for retail stores, restaurants, and hospitality businesses, including general liability, property, and liquor liability.",
    },
    {
      icon: Hammer,
      title: "Construction & Contractors",
      description:
        "Specialized insurance for general contractors, subcontractors, and construction firms, including general liability, builders risk, and professional liability.",
    },
    {
      icon: Package,
      title: "Wholesale & Distribution",
      description:
        "Comprehensive coverage for wholesalers and distributors, including warehouse liability, product liability, and cargo insurance.",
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
              Industries We <span className="text-accent">Serve</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Core Brokers provides specialized insurance solutions to a wide variety of industries. Our deep industry
              knowledge allows us to understand your unique challenges and deliver tailored protection.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <industry.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                    {industry.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{industry.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Industry Expertise That Makes a Difference
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With decades of combined experience, our team understands the unique risks and challenges facing
                businesses in each industry we serve.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We don't just sell insurance policies—we provide strategic risk management solutions that help you
                operate with confidence and protect your bottom line.
              </p>
              <div className="space-y-4">
                {[
                  "Industry-specific coverage recommendations",
                  "Regulatory compliance expertise",
                  "Risk mitigation strategies",
                  "Claims advocacy and support",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-accent/30 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 shadow-2xl">
              <img
                src="/diverse-industries-business-collage.jpg"
                alt="Industries We Serve"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Don't see your industry listed?</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            We work with businesses across many sectors. Contact us to discuss how we can support your specific needs.
          </p>
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
