import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WebsiteSchema } from "./structured-data";

export const metadata: Metadata = {
  title: "Commercial Electrical Contractor in CT | Power Pros",
  description:
    "Power Pros provides commercial electrical services in Connecticut, including tenant fit-outs, service upgrades, bucket truck work, and LED lighting retrofits.",
  icons: { icon: "/media/favicon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags -- Preserves the captured stylesheet cascade. */}
        <link rel="stylesheet" href="/home-reference.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- These rules extend the reference styles. */}
        <link rel="stylesheet" href="/home-interactions.css" />
      </head>
      <body className="home wp-singular page-template-default page page-id-16 wp-theme-Divi et-tb-has-template et-tb-has-header et-tb-has-footer metaslider-plugin et_pb_button_helper_class et_cover_background et_pb_gutter osx et_pb_gutters3 et_pb_pagebuilder_layout et_no_sidebar et_divi_theme et-db">
        <WebsiteSchema />
        {children}
      </body>
    </html>
  );
}
