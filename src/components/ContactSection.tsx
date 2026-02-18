import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, MessageSquare, Users, BookOpen } from 'lucide-react';

// お問い合わせ窓口
const contactOptions = [
  {
    icon: MessageSquare,
    title: '営業・導入相談',
    description: '製品・サービスの導入検討、価格相談はこちら。専任の営業担当がご対応します。',
    action: '相談する',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Users,
    title: 'テクニカルサポート',
    description: '製品の技術的なご質問・トラブルはこちら。24時間365日対応しています。',
    action: 'サポートを依頼',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: BookOpen,
    title: 'パートナー申請',
    description: '販売代理店・技術パートナーとしての提携をご希望の方はこちらから。',
    action: '申請する',
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションヘッダー */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">お問い合わせ</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            お気軽にご相談ください
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            導入のご相談から技術的なご質問まで、
            専任のチームが迅速・丁寧にご対応します。
          </p>
        </div>

        {/* お問い合わせ選択肢 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Card
                key={option.title}
                className="text-center hover:shadow-lg transition-all hover:-translate-y-1 border-gray-200 bg-white"
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${option.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{option.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {option.description}
                  </p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* フォーム + 連絡先情報 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* お問い合わせフォーム */}
          <Card className="border-gray-200 bg-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">メッセージを送る</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      お名前 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="山田 太郎"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      会社名
                    </label>
                    <input
                      type="text"
                      placeholder="株式会社〇〇"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="taro.yamada@example.com"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    お問い合わせ種別 <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-600">
                    <option value="">選択してください</option>
                    <option>製品・サービスの導入相談</option>
                    <option>価格・見積もりの問い合わせ</option>
                    <option>技術的なサポート</option>
                    <option>パートナーシップのご相談</option>
                    <option>その他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    お問い合わせ内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="ご質問やご要望をご記入ください..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 h-auto text-base">
                  送信する
                </Button>
                <p className="text-xs text-gray-400 text-center">
                  送信することで、
                  <span className="underline cursor-pointer">プライバシーポリシー</span>
                  に同意したものとみなします。
                </p>
              </form>
            </CardContent>
          </Card>

          {/* 連絡先情報 */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">お問い合わせ先</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">メール</div>
                    <div className="text-blue-600 text-sm">info@nexatech.co.jp</div>
                    <div className="text-gray-500 text-xs mt-0.5">通常1営業日以内にご返信します</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">電話</div>
                    <div className="text-blue-600 text-sm">0120-XXX-XXX（無料）</div>
                    <div className="text-gray-500 text-xs mt-0.5">平日 9:00〜18:00</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">本社</div>
                    <div className="text-gray-700 text-sm">〒100-0001</div>
                    <div className="text-gray-700 text-sm">東京都千代田区丸の内1丁目1番1号</div>
                    <div className="text-gray-700 text-sm">NexaTowerビル 20F</div>
                  </div>
                </div>
              </div>
            </div>

            {/* グローバルオフィス */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">グローバルオフィス</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { city: 'サンフランシスコ', country: 'USA' },
                  { city: 'ロンドン', country: 'UK' },
                  { city: 'シンガポール', country: 'Singapore' },
                  { city: 'ベルリン', country: 'Germany' },
                  { city: 'ソウル', country: 'Korea' },
                  { city: 'シドニー', country: 'Australia' },
                ].map((office) => (
                  <div
                    key={office.city}
                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div>
                      <div className="text-sm font-medium text-gray-800">{office.city}</div>
                      <div className="text-xs text-gray-500">{office.country}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
