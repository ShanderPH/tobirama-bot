import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tobirama Bot - Google Chat Automation",
  description: "Powerful chatbot for Google Chat with integrations to Trello, HubSpot, Jira, Google Sheets and automated reporting",
  keywords: "Google Chat, chatbot, automation, Trello, HubSpot, Jira, Google Sheets, productivity",
  authors: [{ name: "Tobirama Bot Team" }],
  openGraph: {
    title: "Tobirama Bot - Google Chat Automation",
    description: "Powerful chatbot for Google Chat with integrations to Trello, HubSpot, Jira, Google Sheets and automated reporting",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
