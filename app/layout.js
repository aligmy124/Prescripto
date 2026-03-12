import {Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/Component/Header";
import { Toaster } from "sonner";
import Footer from "@/Component/Footer";

const roboto=Roboto({
  subsets:['latin'],
  variable: '--font-roboto'
})

export const metadata = {
  title: {
    default: "Prescripto",
    template: "%s | Prescripto",
  },
  description:
    "Book doctor appointments easily with Prescripto.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} antialiased`}
      >
        <Header />
        <main className="container mx-auto mt-15">
          {children}
          <Toaster/>
        </main>
        <Footer/>
      </body>
    </html>
  );
}
