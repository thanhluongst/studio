"use client";

import { useFavorites } from "@/hooks/use-favorites";
import { getPosts, Post } from "@/lib/data";
import { PostCard } from "@/components/post-card";
import { FileText } from "lucide-react";

export function PeriodicAssessmentList() {
  const { favorites } = useFavorites();
  const allPosts = getPosts();
  
  const favoritePosts: Post[] = favorites
    .map((id) => allPosts.find((post) => post.id === id))
    .filter((post): post is Post => post !== undefined)
    .reverse();

  if (favoritePosts.length === 0) {
    return (
      <div className="text-center bg-card border rounded-lg p-12">
        <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-semibold">Chưa có bài viết nào được ghim</h2>
        <p className="mt-2 text-muted-foreground">
          Ghim các bài viết quan trọng để chuẩn bị cho kỳ kiểm tra.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {favoritePosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
