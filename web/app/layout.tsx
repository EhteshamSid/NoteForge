import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Noteforge – collaborative notebooks",
  description: "Docs-like collaboration meets GitHub-grade control.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* apply saved theme before hydration to avoid flicker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){
  try{
    var t = localStorage.getItem('nf-theme');
    var d = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if(d) document.documentElement.classList.add('dark');
  }catch(e){}
})();
          `,
          }}
        />
      </head>
      {/* Inter gives a clean sans-serif; Tailwind Preflight will inherit this */}
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
