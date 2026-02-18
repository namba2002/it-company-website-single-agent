import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Cloud, Shield, Brain, Database, Globe, Zap, ArrowRight } from 'lucide-react';

// サービス一覧データ
const services = [
  {
    icon: Cloud,
    title: 'NexaCloud',
    description: '企業向けクラウドインフラ。スケーラブルで安全なクラウド環境を提供し、ビジネスの成長をサポートします。',
    badge: '最人気',
    badgeColor: 'bg-blue-100 text-blue-700',
    features: ['オートスケーリング', '99.99%稼働保証', 'マルチリージョン対応'],
  },
  {
    icon: Brain,
    title: 'NexaAI',
    description: '最先端の生成AIと機械学習プラットフォーム。業務自動化からデータ分析まで、AIの力をビジネスに。',
    badge: '新登場',
    badgeColor: 'bg-green-100 text-green-700',
    features: ['GPT-4クラスのモデル', 'カスタムファインチューニング', 'API連携対応'],
  },
  {
    icon: Shield,
    title: 'NexaSecure',
    description: 'ゼロトラストセキュリティソリューション。サイバー脅威からビジネスを24時間365日守ります。',
    badge: '',
    badgeColor: '',
    features: ['リアルタイム脅威検知', 'ゼロトラスト対応', 'コンプライアンス管理'],
  },
  {
    icon: Database,
    title: 'NexaData',
    description: 'エンタープライズデータプラットフォーム。大規模データの収集・分析・活用を一元管理。',
    badge: '',
    badgeColor: '',
    features: ['リアルタイム分析', 'データレイク対応', 'BIツール連携'],
  },
  {
    icon: Globe,
    title: 'NexaConnect',
    description: 'グローバルCDNとネットワークソリューション。世界中のユーザーに高速・安定したサービスを提供。',
    badge: '',
    badgeColor: '',
    features: ['200+エッジロケーション', '低遅延配信', 'DDoS防御機能'],
  },
  {
    icon: Zap,
    title: 'NexaAutomate',
    description: 'ローコード業務自動化プラットフォーム。ITスキル不要で業務フローを自動化し、生産性を向上。',
    badge: 'ベータ',
    badgeColor: 'bg-orange-100 text-orange-700',
    features: ['ドラッグ&ドロップUI', '1000+連携アプリ', 'AI補助機能'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションヘッダー */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">サービス</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ビジネスを加速する
            <br />
            テクノロジーソリューション
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            クラウド・AI・セキュリティをはじめとする包括的なITソリューションで、
            お客様のデジタル変革を全力でサポートします。
          </p>
        </div>

        {/* サービスカードグリッド */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-gray-200 bg-white"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    {service.badge && (
                      <Badge className={`text-xs ${service.badgeColor} border-0`}>
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent font-medium text-sm"
                  >
                    詳細を見る
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
