import { notFound } from 'next/navigation';
import { getTopicBySlug, getPostsByTopic } from '@/lib/data';
import { PostCard } from '@/components/post-card';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopicBySlug(params.slug);

  if (!topic) {
    return {
        title: 'Không tìm thấy chủ đề'
    }
  }

  return {
    title: topic.name,
    description: `Các bài viết thuộc chủ đề ${topic.name}`,
  }
}

export default function TopicPage({ params }: { params: { slug:string } }) {
  const topic = getTopicBySlug(params.slug);

  if (!topic) {
    notFound();
  }

  const posts = getPostsByTopic(topic.id);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-headline">{topic.name}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{topic.description}</p>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center bg-card border rounded-lg p-12">
          <h2 className="text-2xl font-semibold">Chưa có bài viết</h2>
          <p className="mt-2 text-muted-foreground">
            Hiện tại chưa có bài viết nào trong chủ đề này. Vui lòng quay lại sau!
          </p>
        </div>
      )}
    </div>
  );
}
