import { Lora, Open_Sans, Roboto_Slab } from "next/font/google";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});
const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
});
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

// Goes on the html element, where _vars.css reads the variables
export const fontClasses = `${openSans.variable} ${robotoSlab.variable} ${lora.variable}`;
