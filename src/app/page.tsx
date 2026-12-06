import type { Metadata } from "next";
import { HomePageContent } from "@/components/home/HomeClientSections";

export const metadata: Metadata = {
  title: "Brundavana Kalanikethana® — Institute of Bharatanatyam, Bengaluru",
  description:
    "Founded in 2016 by Vidushi Smt. Shreya Balaji. Structured Bharatanatyam training, KSEEB and Gandharva Board examination preparation across Thyagarajanagar, Basaveshwaranagar and Vidyaranyapura, Bengaluru.",
};

export default function HomePage() {
  return <HomePageContent />;
}
