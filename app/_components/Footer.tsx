import React from "react";
import Link from "next/link";
import { Plane } from "lucide-react";
import { FaLinkedin, FaTwitter, FaSlack } from 'react-icons/fa6'; 

export function Footer() {
  const navigation = {
    pages: [
      { name: "Home", href: "#" },
      { name: "About", href: "#" },
      { name: "Contact", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Changelog", href: "#" },
      { name: "Roadmap", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "FAQ", href: "#" },
    ],
    legal: [
      { name: "Terms of Service", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Refund Policy", href: "#" },
      { name: "Acceptable Use", href: "#" },
      { name: "GDPR", href: "#" },
      { name: "Licenses", href: "#" },
    ],
    features: [
      { name: "AI Itineraries", href: "#" },
      { name: "Smart Routes", href: "#" },
      { name: "Budget Tracker", href: "#" },
      { name: "Packing Lists", href: "#" },
      { name: "Flight Deals", href: "#" },
      { name: "Hotel Booking", href: "#" },
      { name: "Activity Planner", href: "#" },
      { name: "Group Travel", href: "#" },
      { name: "Offline Maps", href: "#" },
      { name: "Travel Guides", href: "#" },
    ],
    resources: [
      { name: "Documentation", href: "#" },
      { name: "Tutorials", href: "#" },
      { name: "Destinations", href: "#" },
      { name: "Templates", href: "#" },
      { name: "Travel Guides", href: "#" },
      { name: "API Reference", href: "#" },
      { name: "Community", href: "#" },
      { name: "Support", href: "#" },
    ],
    marketing: [
      { name: "Best AI Travel Tools", href: "#" },
      { name: "Product Hunt Launch", href: "#" },
      { name: "Indie Hackers", href: "#" },
      { name: "Hacker News", href: "#" },
      { name: "Twitter Marketing", href: "#" },
      { name: "Reddit Communities", href: "#" },
      { name: "Discord Servers", href: "#" },
    ],
  };

  return (
    <footer className="relative overflow-hidden bg-white pt-16 pb-12 font-sans border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Grid Section */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Pages Column */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.pages.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features Column */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Features</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.features.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Resources</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Marketing Column */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Marketing</h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.marketing.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branding & Social Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-black text-white">
                <Plane className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Trip Pilot
              </span>
            </div>

            <p className="mt-4 text-xs font-normal leading-relaxed text-slate-500">
              Personalized AI itineraries and travel planning made effortless. Built for modern explorers with Next.js and Tailwind CSS.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center space-x-3">
              <Link
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded bg-[#0077B5] text-white hover:opacity-90 transition-opacity"
              >
                <FaLinkedin size={24} />
              </Link>
              <Link
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded bg-[#1DA1F2] text-white hover:opacity-90 transition-opacity"
              >
                <FaTwitter size={24} />
              </Link>
              <Link
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded bg-[#4A154B] text-white hover:opacity-90 transition-opacity"
              >
                <FaSlack size={28} /> 
              </Link>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-16 border-t border-slate-100 pt-8 pb-8 text-center">
          <p className="text-xs font-medium text-slate-400">
            {/* © {new Date().getFullYear()} Trip Pilot. All rights reserved. */}
          </p>
        </div>
      </div>

      {/* 3D Embossed Watermark Text */}
      <div className="pointer-events-none absolute -bottom-10 inset-x-0 flex justify-center overflow-hidden select-none hidden">
        <span 
          className="text-[14vw] font-black tracking-tighter text-white leading-none whitespace-nowrap"
          style={{
          textShadow: `
              0 1px 0 #fff,
              0 2px 0 #fff,
              0 3px 0 #e2e8f0,
              0 4px 0 #cbd5e1,
              0 10px 20px rgba(0, 0, 0, 0.08),
              0 20px 40px rgba(0, 0, 0, 0.04)
          `,
          filter: "drop-shadow(0px -4px 6px rgba(0, 0, 0, 0.03))"
          }}
        >
          Trip Pilot
        </span>
    </div>
    </footer>
  );
}

export default Footer;