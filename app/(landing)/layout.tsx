import { Bricolage_Grotesque } from "next/font/google";
import PageViewTracker from "@/components/PublicComponents/common/PageViewTracker";
import SkipLink from "@/components/PublicComponents/common/SkipLink";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Pages shared in chats: no main menu, chatbot, pop-up form or floating buttons. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} bg-(--background) text-(--text-primary)`}>
      <PageViewTracker />
      <SkipLink />
      {children}
    </div>
  );
}
