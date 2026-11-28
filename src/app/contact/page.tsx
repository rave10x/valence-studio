import type { Metadata } from "next";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Start a web design, custom development, or digital product engagement with Valence Digital Studio.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#101110] pt-16">
      <ContactCtaSection />
    </div>
  );
}
