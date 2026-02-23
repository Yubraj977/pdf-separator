import localFont from "next/font/local";
import "./globals.css";
import Nav from "../components/ui/Nav";
import Coffee from "@/components/ui/Coffee";
import Footer from "@/components/Footer";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Pdf Raja",
  description: "Web app for pdf seperations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       <Nav/>
       
        {children}
        <Coffee/>
        <Footer className='z-10'/>
      </body>
    </html>
  );
}
