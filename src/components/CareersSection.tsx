import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react';

// 求人一覧データ
const jobListings = [
  {
    title: 'シニアエンジニア（バックエンド）',
    department: 'NexaCloud事業部',
    location: '東京・リモート可',
    type: '正社員',
    level: 'シニア',
    tags: ['Go', 'Kubernetes', 'AWS'],
  },
  {
    title: 'AIリサーチエンジニア',
    department: 'NexaAI研究所',
    location: '東京・大阪',
    type: '正社員',
    level: 'リサーチャー',
    tags: ['Python', 'PyTorch', 'LLM'],
  },
  {
    title: 'プロダクトマネージャー',
    department: 'NexaSecure事業部',
    location: 'フルリモート',
    type: '正社員',
    level: 'マネージャー',
    tags: ['セキュリティ', 'BtoB SaaS', 'アジャイル'],
  },
  {
    title: 'フロントエンドエンジニア',
    department: 'プロダクトデザイン本部',
    location: '東京・リモート可',
    type: '正社員',
    level: 'ミドル〜シニア',
    tags: ['React', 'TypeScript', 'Next.js'],
  },
  {
    title: 'セキュリティアナリスト',
    department: 'グローバルSOC',
    location: '東京・大阪・福岡',
    type: '正社員',
    level: 'ミドル',
    tags: ['SIEM', 'インシデント対応', 'CISSP'],
  },
  {
    title: 'エンタープライズ営業',
    department: '大手法人営業本部',
    location: '東京・名古屋・大阪',
    type: '正社員',
    level: 'ミドル〜シニア',
    tags: ['SaaS営業', 'エンタープライズ', 'クラウド'],
  },
];

// 福利厚生一覧
const benefits = [
  { emoji: '💰', title: '競争力ある報酬', desc: '市場最高水準の給与＋ストックオプション' },
  { emoji: '🌍', title: 'グローバル環境', desc: '150カ国のチームメンバーと協働' },
  { emoji: '🎓', title: '学習支援', desc: '年間50万円の学習費用補助' },
  { emoji: '🏡', title: 'フレキシブルワーク', desc: 'フルリモート・フレックスタイム完備' },
  { emoji: '🏥', title: '充実した福利厚生', desc: '健康保険・育児支援・メンタルヘルスケア' },
  { emoji: '🚀', title: 'キャリア成長', desc: '半期ごとのキャリアレビューと昇進機会' },
];

export default function CareersSection() {
  return (
    <section id="careers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションヘッダー */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">採用情報</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            共に未来を創る
            <br />
            仲間を求めています
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            NexaTechでは、世界を変えるテクノロジーを一緒に開発する
            情熱あるエンジニア・ビジネスパーソンを募集しています。
          </p>
        </div>

        {/* 福利厚生 */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors"
            >
              <span className="text-2xl">{benefit.emoji}</span>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{benefit.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{benefit.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 求人一覧 */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">募集中のポジション</h3>
          <div className="space-y-4">
            {jobListings.map((job) => (
              <Card
                key={job.title}
                className="hover:shadow-md transition-all border-gray-200 hover:border-blue-200 cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-900 text-lg">{job.title}</h4>
                        <Badge variant="outline" className="text-xs">{job.level}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {job.type}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <Badge
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-600 border-0 hover:bg-gray-100"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white shrink-0">
                      応募する
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            すべての求人を見る（42件）
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
