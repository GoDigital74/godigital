"use client";

import Link from "next/link";
import SplitText from "@/components/SplitText";

export function Hero() {
  return (
    <section 
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white font-sora"
    >
      {/* Centered Content Container */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center px-6 text-center">
        
        {/* Headline: Black text with Blue highlight, revealed letter-by-letter */}
        <SplitText
          tag="p"
          text="We Build Brands That People Remember."
          className="mb-4 text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0A0A0A] md:mb-6"
          splitType="chars"
          delay={25}
          duration={0.8}
          ease="power3.out"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        >
          We Build <span className="text-[#6495ED]">Brands</span>
          <br className="hidden md:block" /> That People Remember.
        </SplitText>

        {/* Subheading: Dark grey text for contrast against white background */}
        <h1
          className="animate-fade-up mb-4 max-w-3xl text-[clamp(1.1rem,2.2vw,1.6rem)] font-light text-gray-600 opacity-0"
          style={{ animationDelay: "0.4s" }}
        >
          Digital &amp; performance marketing agency in Delhi helping D2C and
          ecommerce brands grow with Meta Ads, Google Ads, Shopify and SEO.
        </h1>

        <p
          className="animate-fade-up mb-10 text-sm font-medium tracking-wide text-gray-500 opacity-0 md:mb-12"
          style={{ animationDelay: "0.5s" }}
        >
          350+ brands grown &middot; 4.9&#9733; on Google &middot; Raymond: &#8377;25L+ in 30 days
        </p>

        {/* CTA Button */}
        <div
          className="animate-fade-up opacity-0"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="https://calendly.com/godigital74/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#6495ED] px-8 py-4 text-base font-medium text-white transition-all hover:bg-[#4F7DF3] hover:shadow-[0_0_20px_rgba(100,149,237,0.3)] active:scale-[0.98]"
            >
              Book a Free Strategy Call
            </Link>
            <a
              href="https://wa.me/918076625588?text=Hi%20GoDigital%2C%20I%27d%20like%20to%20discuss%20growing%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-8 py-4 text-base font-medium text-[#0A0A0A] transition-all hover:border-[#25D366] hover:text-[#128C7E] active:scale-[0.98]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}