import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Post } from '@/lib/data';
import { FavoriteButton } from './favorite-button';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
      <Link href={`/posts/${post.slug}`} className="block">
        <Image
          src={post.imageUrl}
          alt={post.title}
          width={400}
          height={250}
          className="aspect-[16/9] w-full object-cover"
          data-ai-hint={post.imageHint}
        />
      </Link>
      <CardHeader>
        <CardTitle className="leading-snug">
          <Link href={`/posts/${post.slug}`} className="hover:text-accent transition-colors">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{post.excerpt}</p>
      </CardContent>
      <CardFooter className="flex justify-end">
        <FavoriteButton postId={post.id} />
      </CardFooter>
    </Card>
  );
}
