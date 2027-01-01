import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "QBL | Online Store Delivery in Riyadh",
    template: "%s | QBL",
  },
  description:
    "Qaddam Babak Logistics delivers online store orders inside Riyadh, chilled or dry, with live vehicle tracking and proof of delivery.",
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="ltr" className="text-left" lang="en">
      {children}
    </div>
  );
}
