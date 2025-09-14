"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  postId: string;
}

export function FavoriteButton({ postId }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(postId);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => toggleFavorite(postId)}
      aria-label={favorite ? "Xóa khỏi yêu thích" : "Lưu vào yêu thích"}
    >
      <Star
        className={cn(
          "h-6 w-6 transition-all duration-300",
          favorite
            ? "fill-yellow-400 text-yellow-400"
            : "text-muted-foreground hover:text-yellow-400"
        )}
      />
    </Button>
  );
}
