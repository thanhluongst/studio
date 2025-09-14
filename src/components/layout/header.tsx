import Link from 'next/link';
import { BookOpen, FileText, Sparkles, Menu } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/search-input';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

const navItems = [
  { href: '/topics', label: 'Lớp học', icon: BookOpen },
  { href: '/periodic-assessment', label: 'Kiểm tra định kỳ', icon: FileText },
  { href: '/recommendations', label: 'Đề xuất', icon: Sparkles },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="flex items-center md:hidden">
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Mở menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
              <div className="p-6 pt-12">
                 <Logo />
              </div>
              <div className="mt-4 flex flex-col gap-2 p-4">
                 {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg p-3 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                      prefetch={false}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
          <div className="ml-4 md:hidden">
            <Logo />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <SearchInput />
          </div>
          <nav className="hidden md:flex items-center gap-4 text-sm">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant="ghost">
                <Link
                  href={item.href}
                  className="text-foreground/80 transition-colors hover:text-foreground"
                  prefetch={false}
                >
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
