import Link from 'next/link';
import { Laptop } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Laptop className="h-6 w-6 text-accent" />
      <span className="text-xl font-bold text-foreground tracking-tight">ITStudyVN</span>
    </Link>
  );
}
