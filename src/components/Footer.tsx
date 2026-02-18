import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github, Youtube } from 'lucide-react';

// フッターリンク
const footerLinks = {
  サービス: [
    { label: 'NexaCloud', href: '#' },
    { label: 'NexaAI', href: '#' },
    { label: 'NexaSecure', href: '#' },
    { label: 'NexaData', href: '#' },
    { label: 'NexaConnect', href: '#' },
    { label: 'NexaAutomate', href: '#' },
  ],
  会社情報: [
    { label: '企業概要', href: '#' },
    { label: '経営陣', href: '#' },
    { label: 'ニュース', href: '#' },
    { label: 'IR情報', href: '#' },
    { label: 'CSR・サステナビリティ', href: '#' },
    { label: 'パートナー', href: '#' },
  ],
  サポート: [
    { label: 'ドキュメント', href: '#' },
    { label: 'ヘルプセンター', href: '#' },
    { label: 'コミュニティ', href: '#' },
    { label: 'ステータスページ', href: '#' },
    { label: 'お問い合わせ', href: '#' },
    { label: 'SLA・利用規約', href: '#' },
  ],
  開発者向け: [
    { label: 'APIドキュメント', href: '#' },
    { label: 'SDK', href: '#' },
    { label: 'GitHubリポジトリ', href: '#' },
    { label: 'テックブログ', href: '#' },
    { label: '採用情報', href: '#' },
  ],
};

// SNSリンク
const socialLinks = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 上部：ロゴ + リンク */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* ロゴ・説明 */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">NX</span>
              </div>
              <span className="text-xl font-bold text-white">NexaTech</span>
            </Link>
            <p className="text-sm leading-relaxed mb-4 text-gray-400">
              テクノロジーで世界を変える。
              クラウド・AI・セキュリティで
              企業のDXを加速します。
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* リンクグループ */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* 下部：コピーライト */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2024 NexaTech Corporation. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['プライバシーポリシー', '利用規約', 'クッキーポリシー', 'セキュリティ'].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
