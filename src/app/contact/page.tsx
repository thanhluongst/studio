import { Metadata } from 'next';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Liên hệ',
  description: 'Thông tin liên hệ của NTL.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Liên hệ</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Chúng tôi luôn sẵn sàng lắng nghe ý kiến từ bạn.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin liên hệ</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Email</h3>
              <p className="text-muted-foreground">
                Hãy gửi email cho chúng tôi để nhận được sự hỗ trợ nhanh nhất.
              </p>
              <a
                href="mailto:contact@ntl-study.com"
                className="text-accent hover:underline"
              >
                contact@ntl-study.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
             <div className="bg-primary/10 p-3 rounded-full">
                <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Điện thoại</h3>
              <p className="text-muted-foreground">
                Đường dây nóng hỗ trợ các vấn đề chung.
              </p>
              <a href="tel:+84123456789" className="text-accent hover:underline">
                (+84) 123 456 789
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Địa chỉ</h3>
              <p className="text-muted-foreground">
                Trụ sở chính của chúng tôi.
              </p>
              <p className="text-foreground/90">
                123 Đường ABC, Quận 1, Thành phố Hồ Chí Minh, Việt Nam
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
