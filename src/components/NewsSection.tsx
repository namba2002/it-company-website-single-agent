import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

// ニュース一覧データ
const newsItems = [
  {
    category: 'プレスリリース',
    categoryColor: 'bg-blue-100 text-blue-700',
    date: '2024年12月15日',
    title: 'NexaTech、次世代AIプラットフォーム「NexaAI 3.0」を発表。業界最高水準の推論精度を実現',
    summary: '当社は本日、エンタープライズ向けAIプラットフォームの最新版「NexaAI 3.0」を発表しました。GPT-4を超える推論性能と、日本語に特化したファインチューニング機能を搭載しています。',
    featured: true,
  },
  {
    category: '導入事例',
    categoryColor: 'bg-green-100 text-green-700',
    date: '2024年12月8日',
    title: '三菱商事グループがNexaCloudを全社導入。コスト40%削減を達成',
    summary: '三菱商事グループ各社がNexaCloudへの完全移行を完了し、インフラコストの40%削減と開発速度の3倍向上を実現したと発表しました。',
    featured: false,
  },
  {
    category: '受賞',
    categoryColor: 'bg-yellow-100 text-yellow-700',
    date: '2024年11月22日',
    title: 'Forbes「世界で最も革新的な企業100社」に3年連続選出',
    summary: 'Forbes誌が発表した「世界で最も革新的な企業100社」に、NexaTechが3年連続で選出されました。AI・クラウド分野での継続的な技術革新が高く評価されています。',
    featured: false,
  },
  {
    category: '決算情報',
    categoryColor: 'bg-purple-100 text-purple-700',
    date: '2024年11月10日',
    title: '2024年第3四半期決算：売上高2,150億円、前年同期比+38%の過去最高を記録',
    summary: '2024年第3四半期の連結業績を発表。売上高は前年同期比38%増の2,150億円となり、四半期ベースで過去最高を更新しました。クラウド部門とAI部門が牽引しています。',
    featured: false,
  },
  {
    category: 'パートナーシップ',
    categoryColor: 'bg-orange-100 text-orange-700',
    date: '2024年10月30日',
    title: 'NTTドコモとの戦略的提携を締結。5G×AIソリューションを共同開発',
    summary: 'NTTドコモとの包括的な戦略的提携契約を締結しました。5GネットワークとNexaAIを組み合わせた産業向けソリューションを共同開発・提供します。',
    featured: false,
  },
  {
    category: 'イベント',
    categoryColor: 'bg-red-100 text-red-700',
    date: '2024年10月15日',
    title: '年次カンファレンス「NexaTech World 2025」の開催を発表。東京・幕張で来年2月に開催',
    summary: '最大規模の年次技術カンファレンス「NexaTech World 2025」を2025年2月20〜22日に幕張メッセで開催します。基調講演ではCEOと著名ゲストが登壇予定です。',
    featured: false,
  },
];

export default function NewsSection() {
  const featuredNews = newsItems.find((n) => n.featured);
  const regularNews = newsItems.filter((n) => !n.featured);

  return (
    <section id="news" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションヘッダー */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">ニュース</Badge>
            <h2 className="text-4xl font-bold text-gray-900">最新情報</h2>
          </div>
          <Button variant="outline" className="mt-4 sm:mt-0">
            すべてのニュースを見る
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* 注目ニュース + リスト */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 注目ニュース（大きいカード） */}
          {featuredNews && (
            <Card className="lg:col-span-2 hover:shadow-lg transition-shadow cursor-pointer border-gray-200 bg-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Badge className={`text-xs ${featuredNews.categoryColor} border-0`}>
                    {featuredNews.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500 gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {featuredNews.date}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
                  {featuredNews.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">{featuredNews.summary}</p>
                <Button variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent font-medium">
                  続きを読む
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* サイドニュースリスト */}
          <div className="flex flex-col gap-4">
            {regularNews.slice(0, 3).map((news) => (
              <Card
                key={news.title}
                className="hover:shadow-md transition-shadow cursor-pointer border-gray-200 bg-white"
              >
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={`text-xs ${news.categoryColor} border-0`}>
                      {news.category}
                    </Badge>
                    <span className="text-xs text-gray-400">{news.date}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
                    {news.title}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 下部ニュースリスト */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {regularNews.slice(3).map((news) => (
            <Card
              key={news.title}
              className="hover:shadow-md transition-shadow cursor-pointer border-gray-200 bg-white"
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`text-xs ${news.categoryColor} border-0`}>
                    {news.category}
                  </Badge>
                  <span className="text-xs text-gray-400">{news.date}</span>
                </div>
                <h4 className="text-sm font-semibold text-gray-800 leading-tight">
                  {news.title}
                </h4>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
