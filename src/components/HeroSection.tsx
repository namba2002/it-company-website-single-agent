import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
      {/* 背景の装飾 */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          {/* バッジ */}
          <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/20">
            🚀 2024年 Forbes グローバルIT企業ランキング第3位
          </Badge>

          {/* メインタイトル */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            未来を{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              テクノロジー
            </span>
            {' '}で
            <br />
            切り拓く
          </h1>

          {/* サブタイトル */}
          <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
            NexaTechは、クラウド・AI・セキュリティの力で、
            世界中の企業のデジタルトランスフォーメーションを加速します。
            150カ国以上、50,000社超の企業が私たちを選んでいます。
          </p>

          {/* CTAボタン */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-6 h-auto"
            >
              無料トライアルを始める
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6 h-auto"
            >
              <Play className="mr-2 h-5 w-5" />
              デモ動画を見る
            </Button>
          </div>

          {/* 実績数字 */}
          <div className="flex flex-wrap gap-12 mt-16 pt-12 border-t border-white/10">
            {[
              { value: '50,000+', label: '導入企業数' },
              { value: '150+', label: '対応国数' },
              { value: '99.99%', label: '稼働率' },
              { value: '24/7', label: 'サポート体制' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
