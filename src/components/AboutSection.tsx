import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Users, TrendingUp, Globe } from 'lucide-react';

// 会社の実績データ
const stats = [
  { icon: Users, value: '50,000+', label: '導入企業数', description: '世界中の企業が利用' },
  { icon: Globe, value: '150+', label: '対応国・地域', description: 'グローバルに展開' },
  { icon: TrendingUp, value: '¥8,200億', label: '年間売上高', description: '前年比+32%成長' },
  { icon: Award, value: '500+', label: '受賞歴', description: '業界での高い評価' },
];

// 経営陣データ
const executives = [
  {
    name: '田中 誠一',
    role: '代表取締役CEO',
    bio: '元Google副社長。シリコンバレーと東京を拠点に20年以上のIT業界経験を持つ。',
    initials: 'TK',
    color: 'bg-blue-600',
  },
  {
    name: 'Sarah Johnson',
    role: 'CTO',
    bio: 'MIT卒業。AI・クラウドアーキテクチャの第一人者として、NexaTechの技術革新を牽引。',
    initials: 'SJ',
    color: 'bg-indigo-600',
  },
  {
    name: '山田 花子',
    role: 'CFO',
    bio: '元Goldman Sachs。IPOおよびM&Aを多数経験し、グローバルな財務戦略を担当。',
    initials: 'YH',
    color: 'bg-violet-600',
  },
  {
    name: 'Michael Chen',
    role: 'COO',
    bio: 'Harvard MBA取得。グローバルオペレーションと事業拡大を統括する戦略家。',
    initials: 'MC',
    color: 'bg-cyan-600',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 会社概要 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">会社情報</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              テクノロジーで
              <br />
              世界を変える
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              NexaTechは2005年に東京で創業。「テクノロジーで社会課題を解決する」という
              ミッションのもと、クラウド・AI・セキュリティ分野でイノベーションを続けています。
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              現在、グローバルで15,000名以上の従業員を擁し、Fortune 500企業の
              70%以上がNexaTechのソリューションを採用しています。
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              会社概要を見る
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* グラフィック要素 */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
              <div className="text-sm font-medium text-blue-200 mb-2">企業ビジョン</div>
              <h3 className="text-2xl font-bold mb-4">
                「デジタルの力で、すべての組織の可能性を最大化する」
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                私たちは単なるIT企業ではありません。お客様のビジネスパートナーとして、
                共に未来を創り上げていくことを使命としています。
              </p>
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="text-xs text-blue-200">2024年度 ESG評価</div>
                <div className="text-xl font-bold mt-1">AA+ 格付け取得</div>
              </div>
            </div>
          </div>
        </div>

        {/* 実績数字 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-base font-medium text-gray-800 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            );
          })}
        </div>

        {/* 経営陣 */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">経営陣</h3>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              業界を牽引するリーダーシップチームが、
              NexaTechの成長と革新を推進しています。
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executives.map((exec) => (
              <div
                key={exec.name}
                className="text-center p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
              >
                <div
                  className={`w-20 h-20 ${exec.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <span className="text-white font-bold text-xl">{exec.initials}</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{exec.name}</h4>
                <div className="text-sm text-blue-600 font-medium mb-3">{exec.role}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{exec.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
