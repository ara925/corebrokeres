import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TeamCarousel } from "@/components/team-carousel"
import Link from "next/link"

export default function AboutPage() {
  const team = [
    {
      name: "Chris Trudeau",
      role: "Partner",
      experience: "18+ years",
      image: "/team/chris-trudeau.jpg",
      slug: "chris-trudeau",
    },
    {
      name: "Corey Kroviak",
      role: "Partner",
      experience: "18+ years",
      image: "/team/corey-kroviak.jpg",
      slug: "corey-kroviak",
    },
    {
      name: "Jim Rose",
      role: "Senior Advisor",
      experience: "36+ years",
      image: "/team/jim-rose.jpg",
      slug: "jim-rose",
    },
    {
      name: "John Von Der Ahe",
      role: "Partner",
      experience: "20+ years",
      image: "/team/john-von-der-ahe.jpg",
      slug: "john-von-der-ahe",
    },
    {
      name: "Shea Henderson",
      role: "Senior Account Manager",
      experience: "11+ years",
      image: "/team/shea-henderson.jpg",
      slug: "shea-henderson",
    },
    {
      name: "Melissa Woods-Altergott",
      role: "Senior Account Manager",
      experience: "11+ years",
      image: "/team/melissa-woods-altergott.jpg",
      slug: "melissa-woods-altergott",
    },
    {
      name: "Nicole Corey",
      role: "Work Comp Claim Consultant",
      experience: "25+ years",
      image: "/team/nicole-corey.jpg",
      slug: "nicole-corey",
    },
  ]

  const values = [
    {
      title: "Client-First Approach",
      description:
        "Your success is our success. We prioritize your needs and work tirelessly to deliver exceptional results.",
    },
    {
      title: "Expertise & Innovation",
      description:
        "We combine decades of experience with cutting-edge tools and strategies to stay ahead of industry changes.",
    },
    {
      title: "Integrity & Transparency",
      description: "We believe in honest communication and transparent processes. No hidden fees, no surprises.",
    },
    {
      title: "Long-Term Partnerships",
      description:
        "We're not just your broker—we're your partner. We're invested in your long-term success and growth.",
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
              About <span className="text-accent">Core Brokers</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're redefining what it means to be an insurance broker for middle-market businesses. With personalized
              service, deep industry expertise, and a commitment to your success, we're more than just your insurance
              provider—we're your partner in growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 shadow-2xl">
              <img
                src="/california-coast-big-sur-landscape.jpg"
                alt="Core Brokers Mission"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                To provide middle-market businesses with the same level of sophisticated insurance solutions and
                personalized service typically reserved for Fortune 500 companies.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe every business deserves access to expert guidance, comprehensive coverage, and proactive risk
                management—regardless of size.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-10">
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-accent transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet the Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our team of experts brings 137+ years of combined experience in insurance and risk management. We're
              dedicated to protecting your business and supporting your growth.
            </p>
          </div>

          <TeamCarousel team={team} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to work with us?</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            Let's discuss how Core Brokers can help protect and grow your business.
          </p>
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
