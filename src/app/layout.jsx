import { Outfit, Golos_Text } from "next/font/google";
import CustomCursor from "@/components/common/CustomCursor";
import "./globals.css";

const heading = Outfit({ subsets: ["latin"], variable: "--font-heading" });
const body = Golos_Text({ subsets: ["latin"], variable: "--font-body" });

export const metadata = { title: "Antra Interior Design" };

const RootLayout = ({ children }) => (
  <html lang="en" className={`${heading.variable} ${body.variable}`}>
    <body>
      {children}
      <CustomCursor />
    </body>
  </html>
);

export default RootLayout;