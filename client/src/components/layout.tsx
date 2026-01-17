import { Link } from "wouter";
import { Phone, Menu, X, CreditCard, Banknote } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 overflow-hidden rounded-full border-2 border-primary group-hover:scale-105 transition-transform">
                <img src="/mascot.jpg" alt="Aha Plumbing Mascot" className="object-cover w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-primary">Aha Plumbing</span>
                <span className="text-xs text-muted-foreground">& Heating Ltd.</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Button 
              onClick={() => window.location.href = 'tel:6047800790'}
              className="bg-primary hover:bg-primary/90 text-white gap-2 font-bold shadow-lg shadow-primary/20"
            >
              <Phone className="w-4 h-4" />
              (604) 780-0790
            </Button>
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <Button 
                  onClick={() => {
                    window.location.href = 'tel:6047800790';
                    setIsOpen(false);
                  }}
                  className="w-full gap-2 bg-primary text-white"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/10 p-1">
                   <img src="/mascot.jpg" alt="Logo" className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white">Aha Plumbing</h3>
              </div>
              <p className="text-primary-foreground/80 max-w-xs">
                Fast, clean, and reliable plumbing & heating solutions in Surrey and surrounding areas.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-lg text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> (604) 780-0790
                </li>
                <li>6330 134a St, Surrey, BC V3W 1J5</li>
                <li>Available 24/7</li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-lg text-white mb-4">Payment Methods</h4>
              <div className="flex flex-wrap gap-4 text-white/80">
                <div className="flex flex-col items-center gap-1">
                  <CreditCard className="w-8 h-8" />
                  <span className="text-xs">Cards</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Banknote className="w-8 h-8" />
                  <span className="text-xs">Cash</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 border-2 border-white/80 rounded flex items-center justify-center font-bold text-xs">
                    INT
                  </div>
                  <span className="text-xs">Interac</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Aha Plumbing & Heating Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}