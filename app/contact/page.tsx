"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from "lucide-react"

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  const team = [
    {
      name: "Chris Trudeau",
      email: "chris@corebrokers.com",
      phone: "949.350.7364",
      image: "/team/chris-trudeau.jpg",
    },
    {
      name: "Corey Kroviak",
      email: "corey@corebrokers.com",
      phone: "858.405.9696",
      image: "/team/corey-kroviak.jpg",
    },
    {
      name: "Jim Rose",
      email: "jim@corebrokers.com",
      phone: "562.257.2565",
      image: "/team/jim-rose.jpg",
    },
    {
      name: "John Von Der Ahe",
      email: "john@corebrokers.com",
      phone: "949.402.8727",
      image: "/team/john-von-der-ahe.jpg",
    },
    {
      name: "Shea Henderson",
      email: "shea@corebrokers.com",
      phone: "562.221.8891",
      image: "/team/shea-henderson.jpg",
    },
    {
      name: "Melissa Woods-Altergott",
      email: "melissa@corebrokers.com",
      phone: "562.221.8892",
      image: "/team/melissa-woods-altergott.jpg",
    },
    {
      name: "Nicole Corey",
      email: "nicole@corebrokers.com",
      phone: "831.234.5678",
      image: "/team/nicole-corey.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-accent/20">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-primary text-white overflow-hidden py-24 lg:py-32">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 rounded-l-full blur-3xl opacity-30 transform translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-30 transform -translate-x-1/2 translate-y-1/2" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-sm">
              <MessageSquare className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium tracking-wide">Contact Us</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
              Let's Start the <br />
              <span className="text-accent relative inline-block">
                Conversation
                <span className="absolute bottom-2 left-0 w-full h-3 bg-accent/20 -z-10 -rotate-1"></span>
              </span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl font-light">
              Whether you have a question about coverage, need a risk assessment, or just want to say hello, we're ready to listen.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-24 px-6 lg:px-8 -mt-20 relative z-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Contact Form Container - Spans 3 Columns */}
            <div className="lg:col-span-3">
              <Card className="border-0 shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
                <div className="h-2 bg-accent w-full" />
                <CardContent className="p-8 lg:p-12">
                  <div className="mb-10">
                    <h2 className="text-3xl font-bold mb-3">Send us a message</h2>
                    <p className="text-muted-foreground">Fill out the form below and we'll get back to you within 24 hours.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm font-semibold text-gray-700 ml-1">First Name</label>
                        <Input id="firstName" placeholder="Jane" className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent h-12 bg-gray-50/50" required />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm font-semibold text-gray-700 ml-1">Last Name</label>
                        <Input id="lastName" placeholder="Doe" className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent h-12 bg-gray-50/50" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                      <Input id="email" type="email" placeholder="jane@company.com" className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent h-12 bg-gray-50/50" required />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                        <Input id="phone" type="tel" placeholder="(555) 123-4567" className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent h-12 bg-gray-50/50" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="company" className="text-sm font-semibold text-gray-700 ml-1">Company Name</label>
                        <Input id="company" placeholder="Acme Inc." className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent h-12 bg-gray-50/50" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-semibold text-gray-700 ml-1">Your Message</label>
                      <Textarea id="message" placeholder="How can we help you?" rows={6} className="rounded-xl border-gray-200 focus:border-accent focus:ring-accent resize-none bg-gray-50/50 p-4" required />
                    </div>

                    <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 rounded-xl shadow-lg shadow-accent/20 transition-all duration-300 hover:scale-[1.01]">
                      Send Message
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Info - Spans 2 Columns */}
            <div className="lg:col-span-2 space-y-8 lg:pt-12">
              {/* Quick Info Cards */}
              <div className="grid gap-6">
                {[
                  { icon: Phone, title: "Call Us", value: "(949) 350-7364", sub: "Mon-Fri, 9am - 5pm PST", action: "tel:9493507364" },
                  { icon: Mail, title: "Email Us", value: "info@corebrokers.com", sub: "We reply within 24 hours", action: "mailto:info@corebrokers.com" },
                  { icon: MapPin, title: "Visit Us", value: "Newport Beach, CA", sub: "Serving all of California", action: null }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5 p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                      <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      {item.action ? (
                        <a href={item.action} className="text-lg text-gray-900 hover:text-accent font-medium transition-colors block mb-1">{item.value}</a>
                      ) : (
                        <p className="text-lg text-gray-900 font-medium mb-1">{item.value}</p>
                      )}
                      <p className="text-sm text-muted-foreground">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Team List Preview */}
              <div className="bg-primary text-white p-8 rounded-[2rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl -mr-10 -mt-10" />
                <h3 className="text-xl font-bold mb-6 relative z-10">Our Experts</h3>
                <div className="space-y-5 relative z-10">
                  {team.slice(0, 3).map((member, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/10" />
                      <div>
                        <p className="font-semibold text-white">{member.name}</p>
                        <p className="text-xs text-white/50">{member.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="mt-6 text-accent p-0 hover:text-white transition-colors">
                  View full team &rarr;
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Full Team Grid */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
            <p className="text-muted-foreground text-lg">Our experienced brokers are dedicated to understanding your business and providing the best protection.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-50 group-hover:border-accent/20 transition-all duration-300">
                  <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold text-center mb-1">{member.name}</h3>
                <p className="text-accent text-sm font-medium text-center mb-6 uppercase tracking-wider">Broker</p>

                <div className="space-y-3 pt-4 border-t border-gray-50">
                  <a href={`mailto:${member.email}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-accent transition-colors p-2 rounded-lg hover:bg-gray-50">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{member.email}</span>
                  </a>
                  <a href={`tel:${member.phone}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-accent transition-colors p-2 rounded-lg hover:bg-gray-50">
                    <Phone className="w-4 h-4" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
