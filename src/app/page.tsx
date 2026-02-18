import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import NewsSection from '@/components/NewsSection';
import CareersSection from '@/components/CareersSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      {/* ナビゲーション */}
      <Header />

      {/* ヒーローセクション */}
      <HeroSection />

      {/* サービス紹介 */}
      <ServicesSection />

      {/* 会社情報 */}
      <AboutSection />

      {/* ニュース */}
      <NewsSection />

      {/* 採用情報 */}
      <CareersSection />

      {/* お問い合わせ */}
      <ContactSection />

      {/* フッター */}
      <Footer />
    </main>
  );
}
