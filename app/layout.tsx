import type { Metadata } from "next";
import "./globals.css";
import "./addresses.css";
import "./daily-work.css";
import "./crud.css";
import "./card-pages.css";
import "./auth.css";
export const metadata:Metadata={title:"আইডি কার্ড ম্যানেজমেন্ট",description:"আইডি কার্ড ও সংশ্লিষ্ট উপকরণের বিতরণ এবং স্টক ব্যবস্থাপনা",other:{"codex-preview":"development"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bn"><body>{children}</body></html>}
