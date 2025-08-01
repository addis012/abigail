import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  const whatsappMessage = encodeURIComponent(
    "Hello! I'm interested in your cleaning services."
  );

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, delay: 1 }}
      className="fixed bottom-20 right-20 z-50"
    >
      <Button
        asChild
        size="lg"
        className="w-16 h-16 p-0 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:scale-110 transition-all duration-300"
      >
        <a
          href={`https://wa.me/251977674057?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="h-8 w-8 text-white" />
        </a>
      </Button>
    </motion.div>
  );
}
