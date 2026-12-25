import { Anton, Permanent_Marker, Titan_One, Young_Serif } from "next/font/google";

// Lettering for the covers on /work. Loaded only on this page.
const anton = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-anton" });
const titan = Titan_One({ subsets: ["latin"], weight: "400", variable: "--font-titan", preload: false });
const young = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young", preload: false });
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-marker", preload: false });

export const coverFonts = `${anton.variable} ${titan.variable} ${young.variable} ${marker.variable}`;
