import { WhatsAppLink } from "@/components/ContactLinks";
import { WhatsAppIcon } from "@/components/Icons";

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <WhatsAppLink className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white">
        <WhatsAppIcon />
        WhatsApp
      </WhatsAppLink>
    </div>
  );
}
