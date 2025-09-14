"use client";

import { useFavorites } from "@/hooks/use-favorites";
import { getPosts, getTopics, Post, Topic } from "@/lib/data";
import { PostCard } from "@/components/post-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText } from "lucide-react";

export function PeriodicAssessmentList() {
  const { favorites } = useFavorites();
  const allPosts = getPosts();
  const topics = getTopics();

  const favoritePosts = favorites
    .map((id) => allPosts.find((post) => post.id === id))
    .filter((post): post is Post => post !== undefined);
    
  const postsByTopic = topics.map(topic => ({
    ...topic,
    posts: favoritePosts.filter(post => post.topicId === topic.id).reverse()
  })).filter(topic => topic.posts.length > 0);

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
     <Accordion type="multiple" defaultValue={postsByTopic.map(t => t.id)} className="w-full space-y-4">
      {postsByTopic.map((topic) => (
        <AccordionItem value={topic.id} key={topic.id} className="border rounded-lg bg-card">
          <AccordionTrigger className="p-6 text-xl font-semibold hover:no-underline">
            {topic.name} ({topic.posts.length} bài)
          </AccordionTrigger>
          <AccordionContent className="p-6 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {topic.posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
