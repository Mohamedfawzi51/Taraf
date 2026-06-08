import { Header } from "@frontend/components/layout/Header";
import { Footer } from "@frontend/components/layout/Footer";
import { ScrollReveal } from "@frontend/components/ScrollReveal";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <ScrollReveal />
    </>
  );
}
