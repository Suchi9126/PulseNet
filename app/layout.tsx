import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAN - Classroom Attention Network",
  description: "Real-time student attention monitoring system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
