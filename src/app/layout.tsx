import type { Metadata } from "next";
import "./globals.css";
import ThemeRegistry from "./theme-registry";

export const metadata: Metadata = {
  title: "BIC Web",
  description: "BIC Web Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
