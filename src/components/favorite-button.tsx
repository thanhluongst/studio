"use client";

import { Pin } from "lucide-react";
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
      aria-label={favorite ? "Bỏ ghim" : "Ghim bài viết"}
    >
      <Pin
        className={cn(
          "h-6 w-6 transition-all duration-300",
          favorite
            ? "fill-primary text-primary"
            : "text-muted-foreground hover:text-primary"
        )}
      />
    </Button>
  );
}
