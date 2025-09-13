import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import { ReduxProvider } from "@/store/ReduxProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "E-Shop - Your Online Store",
  description: "Shop the best products at amazing prices",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ReduxProvider>
          <Navbar />
          <div className="flex flex-1">
            {/* Main sidebar - hidden on mobile, visible on desktop */}
            <div className="hidden md:block">
              <Sidebar />
            </div>
            <main className="flex-1 p-4 md:p-6 bg-gray-50 min-h-0">
              {children}
            </main>
          </div>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
