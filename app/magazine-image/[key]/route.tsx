import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";
import { getPublishedPost } from "../../../lib/blog";
import { defaultMagazineCategory, magazineCover, magazineName, postPhoto, shopCover } from "../../../lib/magazine.mjs";
import { blogDescription, homeShareTitle, magazineShareTitle } from "../../../lib/seo";

export const runtime = "nodejs";

const font = () => readFile(join(process.cwd(), "assets/fonts/Jua-Regular.ttf"));
const navy = "#14245C";
const cream = "#F3EFE4";
const yellow = "#FFD84D";

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const post = key.startsWith("post-") ? await getPublishedPost(key.slice(5)) : undefined;
  const cover = key === "home" ? {
    title: homeShareTitle, category: "빗발상회", description: "", photo: shopCover,
  } : key === "index" ? {
    title: magazineShareTitle, category: "매거진", description: blogDescription, photo: magazineCover,
  } : post ? {
    title: post.title, category: post.category || defaultMagazineCategory, description: "", photo: postPhoto(post),
  } : null;
  if (!cover) return new Response(null, { status: 404 });

  const file = basename(cover.photo.src).replace(/\.webp$/, ".png");
  const [typeface, photo] = await Promise.all([
    font(), readFile(join(process.cwd(), "photos", file)),
  ]);
  const titleSize = cover.title.length <= 24 ? 70 : cover.title.length <= 42 ? 62 : cover.title.length <= 75 ? 49 : 30;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", padding: 46, gap: 40, background: cream, color: navy, fontFamily: "Jua", border: `10px solid ${navy}` }}>
      <div style={{ display: "flex", flex: 1, minWidth: 0, flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, paddingBottom: 18, marginBottom: 24, width: "100%", borderBottom: `3px solid ${navy}` }}>
          <div style={{ width: 19, height: 19, background: "#E8492F", transform: "rotate(45deg)", marginLeft: 4 }} />
          {magazineName}
        </div>
        <div style={{ display: "flex", background: yellow, borderRadius: 12, border: `3px solid ${navy}`, padding: "7px 15px 4px", fontSize: 26 }}>
          {cover.category}
        </div>
        <div style={{ marginTop: 21, fontSize: titleSize, lineHeight: 1.1, letterSpacing: "-0.04em", wordBreak: "keep-all", overflowWrap: "break-word" }}>
          {cover.title}
        </div>
        {cover.description && <div style={{ fontSize: 27, marginTop: 20, lineHeight: 1.3 }}>{cover.description}</div>}
      </div>
      <div style={{ display: "flex", alignSelf: "center", width: 510, height: 510, borderRadius: 28, overflow: "hidden", border: `5px solid ${navy}`, boxShadow: `10px 10px 0 ${navy}` }}>
        {/* ImageResponse renders the embedded photo bytes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${photo.toString("base64")}`} alt={cover.photo.alt} width={500} height={500} style={{ objectFit: "cover" }} />
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Jua", data: typeface, weight: 400, style: "normal" }],
    },
  );
}
