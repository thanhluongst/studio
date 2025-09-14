import { Metadata } from 'next';
import { FavoritesList } from './favorites-list';

export const metadata: Metadata = {
  title: 'Bài viết yêu thích',
  description: 'Xem lại các bài viết tin học bạn đã lưu.',
};

export default function FavoritesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Bài viết yêu thích</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Nơi lưu trữ những bài học bạn quan tâm nhất.
        </p>
      </div>
      <FavoritesList />
    </div>
  );
}
