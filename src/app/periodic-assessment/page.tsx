import { Metadata } from 'next';
import { PeriodicAssessmentList } from './periodic-assessment-list';

export const metadata: Metadata = {
  title: 'Kiểm tra định kỳ',
  description: 'Xem lại các bài viết quan trọng đã ghim để chuẩn bị cho kỳ kiểm tra.',
};

export default function PeriodicAssessmentPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Kiểm tra định kỳ</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Nơi tổng hợp các bài viết bạn đã ghim để ôn tập.
        </p>
      </div>
      <PeriodicAssessmentList />
    </div>
  );
}
