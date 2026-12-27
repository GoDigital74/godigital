import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.godigitalagency.in/#business",
    name: "Go Digital",
    alternateName: ["GoDigital", "Go Digital Agency", "GoDigital Agency", "godigitalagency.in"],
    description:
      "Go Digital is a performance and digital marketing agency in Delhi helping D2C, ecommerce and retail brands grow with Meta Ads, Google Ads, Shopify development and SEO.",
    image: "https://www.godigitalagency.in/og-image.png",
    logo: "https://www.godigitalagency.in/icon.png",
    url: "https://www.godigitalagency.in",
    telephone: "+91-8076625588",
    email: "godigital74@gmail.com",
    foundingDate: "2024-04",
    address: {
      "@type": "PostalAddress",
      streetAddress: "437/8A, Gali No 11, near Shalimar Park, East Rohtas Nagar, Shahdara",
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      postalCode: "110032",
      addressCountry: "IN",
    },
    areaServed: ["Delhi NCR", "India", "United States", "United Kingdom", "United Arab Emirates", "Australia"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    founder: {
      "@type": "Person",
      "@id": "https://www.godigitalagency.in/about#aman-agarwal",
      name: "Aman Agarwal",
      sameAs: ["https://www.linkedin.com/in/aman-agarwal17/"],
    },
    sameAs: [
      "https://www.linkedin.com/in/aman-agarwal17/",
      "https://www.instagram.com/go_digital_agency.in/",
      "https://www.linkedin.com/company/go-digital-agencyy/",
      "https://clutch.co/profile/go-digital-3",
      "https://www.designrush.com/agency/profile/go-digital",
      "https://www.sortlist.com/agency/go-digital-23",
    ],
    knowsAbout: [
      "Digital Marketing",
      "Performance Marketing",
      "Meta Ads",
      "Google Ads",
      "Shopify Development",
      "SEO",
      "Amazon Marketing",
      "Shopify Plus",
      "D2C Brand Growth",
      "Social Media Marketing",
    ],
    priceRange: "₹₹",
  };
  const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", "@id": "https://www.godigitalagency.in/#website", name: "Go Digital", alternateName: ["GoDigital", "Go Digital Agency", "godigitalagency.in"], url: "https://www.godigitalagency.in", inLanguage: "en", publisher: { "@id": "https://www.godigitalagency.in/#business" } };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, websiteLd]) }}
      />
      <Header />
      <SmoothScroll>
        {children}
        <Footer />
      </SmoothScroll>
      <WhatsAppButton />
    </>
  );
}
