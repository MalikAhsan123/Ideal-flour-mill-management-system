// Root application layout with providers
import { Providers } from "@/components/providers/Providers";
import "@/styles/globals.css";

export const metadata = {
  title: "Ideal Flour Mill Management",
  description: "Base shell for the Ideal Flour Mill management system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

