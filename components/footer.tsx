"use client"

import Link from "next/link"
import { Phone, MapPin, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 tracking-wider">CORE BROKERS</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Advanced Insurance Solutions, Concierge-Level Service for middle-market businesses.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-white/70">
              <a href="tel:8884267344" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                888.426.7344
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  2973 Harbor Blvd. Ste. 890<br />
                  Costa Mesa, CA 92626
                </div>
              </div>
            </div>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <Link
                href="https://www.linkedin.com/company/core-brokers-insurance-and-rick-management/"
                target="_blank"
                className="text-white/60 hover:text-white transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
            <p className="text-xs text-white/40">CA License # 6012797</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-xs text-white/50">
            &copy; 2026 Core Brokers Insurance Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

