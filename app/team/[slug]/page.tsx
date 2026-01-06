import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Mail, Phone, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

const teamMembers = {
  "chris-trudeau": {
    name: "Chris Trudeau",
    role: "Partner",
    experience: "18+ years",
    email: "chris@corebrokers.com",
    phone: "949.350.7364",
    image: "/team/chris-trudeau.jpg",
    bio: [
      "Chris has over 18 years of experience in the insurance industry and is committed to providing creative and alternative insurance solutions to his clients.",
      "Throughout his career, Chris has developed expertise in helping middle-market businesses navigate complex insurance challenges with innovative approaches tailored to their specific needs.",
      "His client-first philosophy and deep industry knowledge have made him a trusted advisor to businesses across various industries.",
    ],
    specialties: [
      "Creative insurance solutions",
      "Middle-market commercial insurance",
      "Risk management consulting",
      "Claims advocacy",
    ],
  },
  "corey-kroviak": {
    name: "Corey Kroviak",
    role: "Partner",
    experience: "18+ years",
    email: "corey@corebrokers.com",
    phone: "858.405.9696",
    image: "/team/corey-kroviak.jpg",
    bio: [
      "Corey has over 18 years of insurance production experience specializing in complex risk placements and executing forward-thinking solutions for his clients' issues.",
      "He prides himself on being a consultative and highly responsive problem solver for his Insureds, bringing innovative approaches to even the most challenging insurance scenarios.",
      "Corey's dedication to understanding each client's unique business model allows him to craft insurance programs that truly protect and support their growth objectives.",
    ],
    specialties: [
      "Complex risk placements",
      "Consultative problem solving",
      "Forward-thinking insurance solutions",
      "Client responsiveness",
    ],
  },
  "jim-rose": {
    name: "Jim Rose",
    role: "Senior Advisor",
    experience: "36+ years",
    email: "jim@corebrokers.com",
    phone: "562.257.2565",
    image: "/team/jim-rose.jpg",
    bio: [
      "Jim is a seasoned professional with 36 years of insurance experience. He has been the top leading producer, sales manager, and mentor for majority of that time.",
      "His extensive career has been marked by consistent excellence in client service and a passion for developing the next generation of insurance professionals.",
      "Jim's wealth of experience and industry relationships provide clients with access to unparalleled expertise and market insights.",
    ],
    specialties: [
      "Insurance production leadership",
      "Sales management",
      "Professional mentorship",
      "Long-term client relationships",
    ],
  },
  "john-von-der-ahe": {
    name: "John Von Der Ahe",
    role: "Partner",
    experience: "20+ years",
    email: "john@corebrokers.com",
    phone: "949.402.8727",
    image: "/team/john-von-der-ahe.jpg",
    bio: [
      "John leverages his 20+ years of experience in both Retail and Wholesale Insurance Brokerage to provide valuable insights and expertise to his middle market clients.",
      "His unique background in both retail and wholesale markets gives him a comprehensive understanding of the insurance landscape that benefits his clients tremendously.",
      "John is known for his strategic approach to risk management and his ability to secure optimal coverage terms through his extensive carrier relationships.",
    ],
    specialties: [
      "Retail insurance brokerage",
      "Wholesale insurance expertise",
      "Middle-market businesses",
      "Strategic risk management",
    ],
  },
  "shea-henderson": {
    name: "Shea Henderson",
    role: "Senior Account Manager",
    experience: "11+ years",
    email: "shea@corebrokers.com",
    phone: "562.221.8891",
    image: "/team/shea-henderson.jpg",
    bio: [
      "Shea brings over 11 years of dedicated insurance experience to Core Brokers, having joined the team in 2024 as a Senior Account Manager.",
      "Prior to Core Brokers, Shea spent a decade at Bowermaster Insurance Brokers, where she honed her skills in client relations and developed a reputation for exceptional customer satisfaction.",
      "With a Bachelor of Arts in Communication Studies from California State University, Long Beach, Shea excels at translating complex insurance concepts into clear solutions that clients can understand and trust. Her client-first approach and attention to detail ensure that businesses receive the personalized coverage and service they deserve.",
    ],
    specialties: ["Client relations management", "Customer satisfaction", "Account servicing", "Commercial insurance"],
  },
  "melissa-woods-altergott": {
    name: "Melissa Woods-Altergott",
    role: "Senior Account Manager",
    experience: "11+ years",
    email: "melissa@corebrokers.com",
    phone: "562.221.8892",
    image: "/team/melissa-woods-altergott.jpg",
    bio: [
      "Melissa brings over 11 years of comprehensive insurance experience to Core Brokers, having joined the team in June 2024 as a Senior Account Manager. She holds multiple prestigious certifications including CIC (Certified Insurance Counselor), CISR (Certified Insurance Service Representative), and AINS (Associate in General Insurance).",
      "Prior to joining Core Brokers, Melissa spent over a decade at Bowermaster Insurance Brokers as a Senior Account Manager, where she developed deep expertise in commercial insurance and client account management. She also brings additional business acumen from her concurrent role as Executive Assistant at Todd Song Accounting Office from 2008 to 2022.",
      "Melissa graduated Cum Laude from Vanguard University of Southern California with a Bachelor's Degree in Business Administration and Management. During her time at Vanguard, she was a member of the prestigious Sigma Beta Delta Society and received the Business Administration Achievement Award, demonstrating her commitment to excellence from the start of her career.",
    ],
    specialties: [
      "Commercial insurance expertise",
      "Account management",
      "Insurance certifications (CIC, CISR, AINS)",
      "Client relations",
    ],
  },
  "nicole-corey": {
    name: "Nicole Corey",
    role: "Work Comp Claim Consultant",
    experience: "25+ years",
    email: "nicole@corebrokers.com",
    phone: "831.234.5678",
    image: "/team/nicole-corey.jpg",
    bio: [
      "Nicole brings 25 years of specialized California workers' compensation experience to Core Brokers, having joined the team in May 2024 as a Work Comp Claim Consultant. She holds multiple prestigious certifications including ARM (Associate in Risk Management), CRIS (Certified Risk Insurance Specialist), SIP, and WCCP (Workers' Compensation Claims Professional).",
      "As the Principal Consultant of California Work Comp Advocacy since 2020, Nicole has developed a unique approach to helping employers and injured workers navigate the complex California workers' compensation system. Her expertise spans both claims adjusting and claims consulting, giving her a comprehensive understanding of how to mitigate the negative impacts of work injuries while lowering Experience Modification Rates for businesses.",
      "Nicole graduated from UC Santa Barbara with a Bachelor's degree in Communication, General. Her values of communication, compassion, transparency, and collaboration drive her mission to create engaged advocacy-based cultures for businesses where employers understand the implications of their work comp decisions and injured workers feel valued. She also dedicates her time to community service as a CASA volunteer, demonstrating her commitment to advocacy beyond the insurance industry.",
    ],
    specialties: [
      "California workers' compensation expertise",
      "Claims advocacy and consulting",
      "Experience Modification Rate reduction",
      "Employer and injured worker education",
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(teamMembers).map((slug) => ({
    slug,
  }))
}

export default async function TeamMemberPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const member = teamMembers[slug as keyof typeof teamMembers]

  if (!member) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Button variant="ghost" asChild className="mb-8">
            <Link href="/about">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Team
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar with image and contact */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-0">
                  <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                    <img
                      src={member.image || "/placeholder.svg?height=600&width=450&query=professional headshot"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold mb-1">{member.name}</h1>
                      <p className="text-accent font-medium">{member.role}</p>
                      <p className="text-sm text-muted-foreground">{member.experience} experience</p>
                    </div>

                    <div className="space-y-3">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-3 text-sm hover:text-accent transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-4 h-4 text-accent" />
                        </div>
                        <span className="break-all">{member.email}</span>
                      </a>
                      <a
                        href={`tel:${member.phone.replace(/\D/g, "")}`}
                        className="flex items-center gap-3 text-sm hover:text-accent transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="w-4 h-4 text-accent" />
                        </div>
                        <span>{member.phone}</span>
                      </a>
                    </div>

                    <Button size="lg" className="w-full" asChild>
                      <Link href="/contact">Get in Touch</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">Biography</h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  {member.bio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Areas of Expertise</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {member.specialties.map((specialty, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Card className="bg-muted/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-3">Ready to discuss your insurance needs?</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Contact {member.name.split(" ")[0]} directly to schedule a consultation and learn how Core Brokers
                    can help protect your business.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild>
                      <a href={`mailto:${member.email}`}>Send Email</a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href={`tel:${member.phone.replace(/\D/g, "")}`}>Call Now</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
