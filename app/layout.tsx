import type { Metadata } from "next";
import "./globals.css";
import WhatsAppIcon from "./whatsapp-icon";
import AnalyticsConsent from "./analytics-consent";
import { whatsappLink } from "../lib/business";

export const metadata: Metadata = {
  title: "לויתן הנדסה | בדק בית, פיקוח וחוות דעת הנדסיות",
  description:
    "בדק בית מקצועי, פיקוח וחוות דעת הנדסיות לפני רכישה או קבלת נכס.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}<a className="floating-whatsapp" href={whatsappLink("שלום ידידיה, הגעתי לאתר לויתן הנדסה ואשמח לקבל פרטים על בדק בית.")} target="_blank" rel="noopener noreferrer" aria-label="לתיאום בדיקה ב־WhatsApp — נפתח בחלון חדש"><WhatsAppIcon /></a><AnalyticsConsent /></body>
    </html>
  );
}
