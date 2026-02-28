import { PhoneCall, MapPin, Mail } from "lucide-react";
import { Link } from "wouter";

export default function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="text-lg font-extrabold">EXPRESS CARGO UG</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Shipping laptops, phones and accessories from Dubai to Uganda.
          </p>
          <div className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} EXPRESS CARGO UG. All rights reserved.
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold">Services</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/calculator" className="hover:text-primary transition-colors">
                Shipping Calculator
              </Link>
            </li>
            <li>Dubai purchasing assistance (optional)</li>
            <li>Safe packaging + handling for electronics</li>
            <li>Kampala office pickup (fast dispatch)</li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold">Contact (Edit as needed)</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4" />
              +256 708 425 064
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              lexyoddity@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Kampala, Uganda
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
