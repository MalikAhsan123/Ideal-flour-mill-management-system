// Root application layout.
// Add shared layout components (e.g., Navbar, Sidebar) here.

import "@/styles/globals.css";

export const metadata = {
  title: "Ideal Flour Mill Management",
  description: "Base shell for the Ideal Flour Mill management system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

