import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { NomadShell } from "@/components/showcase/nomad/Chrome";
import { nmFace } from "./fonts";
import "@/components/showcase/kit/kit.css";
import "./css/base.css";
import "./css/open.css";
import "./css/chrome.css";
import "./css/home.css";
import "./css/shop.css";
import "./css/pages.css";

export const metadata: Metadata = {
  title: { default: "NOMAD, a concept website by Zenith Dubai", template: "%s | NOMAD, a concept by Zenith Dubai" },
  description: "NOMAD is a fictional outdoor-fashion label from the desert: twenty-six pieces for one whole day, from the cold at first light to the wind after dark. A concept store by Zenith Dubai; nothing here is for sale.",
  robots: { index: false, follow: true },
  icons: { icon: "/showcase/nomad/icon.png", apple: "/showcase/nomad/apple-icon.png" },
};
export const viewport: Viewport = { themeColor: "#5f6b7e" };

/** Sets the visitor's day or night colours and their motion choice before the first paint. */
const EARLY = `try{var d=document.documentElement,l=localStorage;d.dataset.nmLight=l.getItem("nomad-light")==="night"?"night":"day";if(l.getItem("nomad-calm")==="1")d.dataset.nmCalm="1"}catch(e){}`;

export default function NomadLayout({ children }: { children: ReactNode }) {
  return (
    <div className={nmFace.variable}>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      <NomadShell>{children}</NomadShell>
    </div>
  );
}
