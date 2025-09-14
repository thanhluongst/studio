import { Metadata } from 'next';
import { RecommendationsClient } from './recommendations-client';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Đề xuất ôn tập',
  description: 'Nhận lộ trình ôn tập được cá nhân hóa dựa trên trình độ và tiến độ của bạn.',
};

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <Sparkles className="mx-auto h-12 w-12 text-accent animate-pulse" />
        <h1 className="mt-4 text-4xl font-bold font-headline">Đề xuất ôn tập</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Hãy để AI giúp bạn xây dựng một kế hoạch học tập hiệu quả!
        </p>
      </div>
      <RecommendationsClient />
    </div>
  );
}
