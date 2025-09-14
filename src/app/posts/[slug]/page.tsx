import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPostBySlug, getTopicBySlug } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { FavoriteButton } from '@/components/favorite-button';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import { Quiz } from '@/components/quiz';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Không tìm thấy bài viết'
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const topic = getTopicBySlug(post.topicId);

  return (
    <article className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-6">
        <Link href={`/topics/${topic?.slug}`} className="inline-flex items-center text-accent hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Trở về {topic?.name}
        </Link>
      </div>

      <header className="mb-8">
        {topic && (
          <Link href={`/topics/${topic.slug}`}>
            <Badge variant="outline" className="text-accent border-accent mb-2 hover:bg-accent/10 transition-colors">{topic.name}</Badge>
          </Link>
        )}
        <h1 className="text-4xl md:text-5xl font-bold font-headline leading-tight">{post.title}</h1>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg text-muted-foreground">{post.excerpt}</p>
          <FavoriteButton postId={post.id} />
        </div>
      </header>

      <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={post.imageUrl}
          alt={post.title}
          width={1200}
          height={675}
          className="w-full object-cover"
          priority
          data-ai-hint={post.imageHint}
        />
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert prose-p:leading-relaxed prose-headings:font-headline mb-10">
        {post.content.split('\\n\\n').map((paragraph, index) => (
          <p key={index}>{paragraph.replace(/\\n/g, ' ')}</p>
        ))}
      </div>
      
      {post.keyConcepts && post.keyConcepts.length > 0 && (
          <section className="bg-primary/10 border-l-4 border-primary p-6 rounded-md mb-10">
            <h2 className="text-2xl font-bold font-headline mb-4 text-primary-foreground/90">Lý thuyết trọng tâm</h2>
            <ul className="space-y-3">
              {post.keyConcepts.map((concept, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                  <span className="text-foreground/90">{concept}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {post.quiz && post.quiz.length > 0 && (
            <section className="mt-12">
                 <h2 className="text-3xl font-bold font-headline mb-6 text-center">Câu hỏi trắc nghiệm</h2>
                <Quiz questions={post.quiz} />
            </section>
        )}
    </article>
  );
}
