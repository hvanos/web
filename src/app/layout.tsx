import React from "react";
import type { Metadata } from "next";
import { twMerge } from "tailwind-merge";
import localFont from "next/font/local";
import "@/src/styles/globals.css";

const calSans = localFont({
  src: [
    {
      path: "../../public/fonts/CalSans-Regular.ttf",
    weight: "900",
    style: "normal",
    }
    ],
    variable: "--font-calSans",
    display: "swap",
})

export const metadata: Metadata = {
  title: "Krystal",
  description: "Krystal is a decentralized borrowing protocol that lets users deposit ETH, LSTs, and Blue-chips as collateral, and mint the stablecoin kUSD at an interest rate depositors choose.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="relative">
      <body
        className={twMerge(calSans.className, "antialiased bg-secondary")}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
