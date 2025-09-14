import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PostCard } from '@/components/post-card';
import { getPosts, getTopics } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const latestPosts = getPosts().slice(0, 4);
  const topics = getTopics().slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center rounded-lg bg-primary/20 p-8 md:p-16 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground">
          Chào mừng đến với ITStudyVN
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
          Nguồn tài liệu tin cậy giúp bạn nắm vững kiến thức tin học THCS một cách dễ dàng và hiệu quả.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/topics">Khám phá chủ đề</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-background">
            <Link href="/recommendations">Nhận đề xuất</Link>
          </Button>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Chủ đề nổi bật</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <Link key={topic.id} href={`/topics/${topic.slug}`} className="group block">
              <div className="p-6 bg-card border rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <h3 className="text-xl font-semibold text-accent group-hover:underline">{topic.name}</h3>
                <p className="mt-2 text-muted-foreground">{topic.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Bài viết mới nhất</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="text-center mt-8">
            <Button asChild variant="link" className="text-accent text-lg">
                <Link href="/topics">Xem tất cả bài viết <ArrowRight className="ml-2 h-5 w-5"/></Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
