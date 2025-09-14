import Link from 'next/link';
import { getTopics } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Học theo lớp',
    description: 'Khám phá các bài học tin học THCS theo từng khối lớp.',
};


export default function TopicsPage() {
  const topics = getTopics();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-headline">Học theo lớp</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Chọn một khối lớp để bắt đầu hành trình học tập của bạn.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {topics.map((topic) => (
          <Link key={topic.id} href={`/topics/${topic.slug}`} className="group block">
            <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-accent group-hover:shadow-lg group-hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-2xl text-accent">
                  {topic.name}
                  <ArrowRight className="h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </CardTitle>
              </CardHeader>
              <CardDescription className="px-6 pb-6">
                {topic.description}
              </CardDescription>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
