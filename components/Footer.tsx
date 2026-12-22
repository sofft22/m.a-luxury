"use client";

import Link from "next/link";
import { useState } from "react";
import { LegalModal } from "./LegalModal";

const WHATSAPP_NUMBER = "2349094471401"; // Zabak Mua WhatsApp
const DEV_WHATSAPP = "2347072789513"; // Soft Dev WhatsApp (07072789513)
const INSTAGRAM_HANDLE = "zabak.mua";
const TIKTOK_HANDLE = "zabak.mua";

export function Footer() {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<"policies" | "privacy" | null>(null);

  const openLegal = (type: "policies" | "privacy") => {
    setLegalType(type);
    setLegalModalOpen(true);
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Zabak Mua! I have a question about booking a glam session."
  )}`;

  const devWhatsappLink = `https://wa.me/${DEV_WHATSAPP}?text=${encodeURIComponent(
    "Hi Soft Dev! I'm messaging you from the Zabak Mua website."
  )}`;

  const SERVICE_LINKS = [
    { label: "Bridal Glam", href: "/services?category=bridal" },
    { label: "Editorial & Photoshoot", href: "/services?category=editorial" },
    { label: "Soft Glam / Everyday", href: "/services?category=soft-glam" },
    { label: "Lashes & Brows", href: "/services?category=lashes" },
    { label: "View all services →", href: "/services" },
  ];

  const INFO_LINKS = [
    { label: "Book Your Experience", href: "/book" },
    { label: "Gallery", href: "/#gallery" },
    { label: "About", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "FAQs", href: "/#faq" },
  ];

  return (
    <>
      <footer className="w-full bg-maple-900 pt-16 md:pt-20 pb-10 px-6 md:px-12 text-cream">
        <div className="mx-auto max-w-6xl">

          {/* BRAND: centered on mobile, left on desktop */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left mb-12 md:mb-16">
            <Link href="/" className="flex items-baseline mb-1.5">
              <span
                className="text-[28px] md:text-[26px] uppercase leading-none tracking-[0.15em] text-cream"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
              >
                Zabak Mua
              </span>
            </Link>
            <p
              className="text-[10px] uppercase tracking-[0.2em] mt-1 text-khaki-500"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Luxury Makeup Artistry
            </p>
          </div>

          {/* SECTIONS: 2-col side-by-side mobile, 4-col desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 md:gap-x-8 pb-14 md:pb-16">

            {/* Services */}
            <div className="flex flex-col gap-3 items-start text-left">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Services
              </h4>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Explore */}
            <div className="flex flex-col gap-3 items-start text-left">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Explore
              </h4>
              {INFO_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Policies */}
            <div className="flex flex-col gap-3 items-start text-left">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Policies
              </h4>
              <button
                onClick={() => openLegal("policies")}
                className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Terms & Conditions
              </button>
              <button
                onClick={() => openLegal("privacy")}
                className="text-left text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Privacy Policy
              </button>
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-3 items-start text-left">
              <h4
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-rust-500"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Socials
              </h4>
              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Instagram
              </a>
              <a
                href={`https://tiktok.com/@${TIKTOK_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                TikTok
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-khaki-100/75 hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                WhatsApp
              </a>
            </div>

          </div>

          {/* BOTTOM BAR — SIDE BY SIDE ON MOBILE, EDITORIAL SIGNATURE */}
          <div className="border-t border-khaki-500/30 pt-6 flex flex-row items-center justify-between gap-3">
            <p
              className="text-[8px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.12em] text-khaki-100/65 text-left whitespace-nowrap"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              © {new Date().getFullYear()} Zabak Mua. All rights reserved.
            </p>

            <a
              href={devWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] sm:text-[13px] md:text-[15px] italic text-cream/85 hover:text-rust-500 transition-colors whitespace-nowrap leading-none"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Built by Soft Dev
            </a>
          </div>

        </div>
      </footer>

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        type={legalType}
      />
    </>
  );
}
