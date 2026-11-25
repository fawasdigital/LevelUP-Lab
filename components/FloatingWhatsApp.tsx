import { WhatsAppLink } from "@/components/ContactLinks";
import { WhatsAppIcon } from "@/components/Icons";

export function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      label="WhatsApp LevelUP Lab, opens in a new tab"
      className="fixed right-4 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg hover:bg-whatsapp-dark md:flex"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </WhatsAppLink>
  );
}
