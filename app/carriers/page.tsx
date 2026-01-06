import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Award, Network, Shield, TrendingUp } from "lucide-react"

export default function CarriersPage() {
  const benefits = [
    {
      icon: Network,
      title: "Extensive Network",
      description: "Access to top-rated insurance carriers across multiple product lines and specialties.",
    },
    {
      icon: Award,
      title: "Quality Partnerships",
      description: "Long-standing relationships with financially stable carriers with excellent claims service.",
    },
    {
      icon: Shield,
      title: "Competitive Coverage",
      description: "We leverage our carrier relationships to secure the best coverage at competitive rates.",
    },
    {
      icon: TrendingUp,
      title: "Market Access",
      description: "Strategic partnerships that give you access to both admitted and non-admitted markets.",
    },
  ]

  const carrierCategories = [
    {
      title: "National Carriers",
      description: "Major insurance companies with nationwide presence and broad coverage options.",
      examples: "Including leading carriers for general liability, property, and casualty insurance.",
    },
    {
      title: "Regional Specialists",
      description: "Regional carriers with specialized knowledge of local markets and regulations.",
      examples: "California-focused carriers with expertise in state-specific requirements.",
    },
    {
      title: "Specialty Markets",
      description: "Specialized carriers for unique or hard-to-place risks.",
      examples: "Including transportation, construction, and product liability specialists.",
    },
    {
      title: "Surplus Lines",
      description: "Access to non-admitted carriers for unique or high-risk exposures.",
      examples: "Specialized coverage when traditional markets are not available.",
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
              Carrier <span className="text-accent">Relationships</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Core Brokers leverages a large network of top-rated insurance carriers and claims partners to provide you
              with comprehensive coverage options and competitive pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Power of Choice</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our extensive carrier relationships give you access to the best coverage options in the market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Carrier Categories */}
      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Carrier Network</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We work with a diverse range of insurance carriers to meet your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {carrierCategories.map((category, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-10">
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-accent transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-lg">{category.description}</p>
                  <p className="text-sm text-muted-foreground/80">{category.examples}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 shadow-2xl order-2 lg:order-1">
              <img
                src="/insurance-partnership-handshake.jpg"
                alt="Carrier Partnerships"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Strategic Partnerships for Your Benefit
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Our strong relationships with insurance carriers are built on trust, volume, and proven performance.
                This translates into tangible benefits for your business.
              </p>
              <div className="space-y-4">
                {[
                  "Competitive pricing and flexible terms",
                  "Faster underwriting and quote turnaround",
                  "Direct access to decision makers",
                  "Superior claims advocacy and support",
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Experience the Core Brokers Difference</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            Let us put our carrier relationships to work for your business.
          </p>
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
