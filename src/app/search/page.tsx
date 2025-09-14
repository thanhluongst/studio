import { PostCard } from '@/components/post-card';
import { getPosts, Post } from '@/lib/data';
import { Search } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kết quả tìm kiếm',
  description: 'Tìm kiếm bài viết trong blog ITStudyVN.',
};

export default function SearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q : undefined;
  const allPosts = getPosts();

  let filteredPosts: Post[] = [];
  if (query) {
    const lowerCaseQuery = query.toLowerCase();
    filteredPosts = allPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(lowerCaseQuery) ||
        post.content.toLowerCase().includes(lowerCaseQuery) ||
        post.excerpt.toLowerCase().includes(lowerCaseQuery)
    );
  } else {
    filteredPosts = allPosts;
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-center">Tìm kiếm bài viết</h1>
        {query && (
            <p className="mt-2 text-lg text-muted-foreground text-center">
                Kết quả cho: <span className="font-semibold text-accent">{query}</span>
            </p>
        )}
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center bg-card border rounded-lg p-12">
          <Search className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-2xl font-semibold">Không tìm thấy kết quả</h2>
          <p className="mt-2 text-muted-foreground">
            Rất tiếc, chúng tôi không tìm thấy bài viết nào phù hợp với từ khóa của bạn.
          </p>
        </div>
      )}
    </div>
  );
}
