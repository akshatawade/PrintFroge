import './globals.css';
import type { RootLayoutProps } from "@/app/types";
import { Albert_Sans, Poppins } from "next/font/google";
import Navbar from "@/app/Components/Navbar";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${albertSans.className} ${poppins.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}



