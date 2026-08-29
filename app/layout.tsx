import type { Metadata } from "next";
import "./styles.css";
export const metadata: Metadata = { title: "MK REALTORS | Invoice Generator", description: "Private invoice generator", icons: { icon: "/icon.svg" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
