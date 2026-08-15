import "./globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: "KUESA | Kenyatta University Economics Students Association",
  description:
    "KUESA fosters economic leadership, equipping Kenyatta University students with the knowledge, networks and opportunities to lead in economics, business and public policy.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
