import type { Metadata, Viewport } from "next";
import { Footer, Header } from "../../components/store";
import { SupportChat } from "../../components/support-chat";
import { brand } from "../../lib/brand";
import { pageMetadata, siteUrl, storeIcons } from "../../lib/seo";
import { chatCopy } from "../../lib/chat-policy";
import "./globals.css";
import "./support-chat.css";

export const metadata: Metadata = {
  ...pageMetadata({ title: brand.name, description: brand.description }),
  metadataBase: siteUrl,
  icons: storeIcons,
};

export const viewport: Viewport = { themeColor: "#F3EFE4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko">
    <head>
      <link href="https://fonts.googleapis.com/css2?family=Jua&family=Gaegu:wght@400;700&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap" />
    </head>
    <body>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <SupportChat copy={chatCopy} />
    </body>
  </html>;
}
