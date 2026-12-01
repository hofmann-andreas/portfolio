import { BackToTop } from "@/components/back-to-top/back-to-top";
import { ScrollProgress } from "@/components/scroll-progress/scroll-progress";
import { Footer } from "@/feature/footer/components/footer/footer";
import { Header } from "@/feature/header/components/header/header";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
