import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppButton() {
  // Replace with actual phone number in international format (no + or spaces)
  // e.g. 256700123456
  const phoneNumber = "256708425064"; 
  const message = encodeURIComponent("Hello Express Cargo UG, I would like to inquire about shipping.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
    >
      <Button
        size="icon"
        className="h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg border-4 border-background"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
        <span className="sr-only">Chat on WhatsApp</span>
      </Button>
    </a>
  );
}
