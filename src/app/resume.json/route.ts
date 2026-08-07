import { contentFr } from "@/data/content.fr";
import { contentEn } from "@/data/content.en";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    generator: "https://github.com/dlrwtul/portofolio",
    url: "https://dlrwtul.github.io/portofolio/",
    locales: {
      fr: contentFr,
      en: contentEn,
    },
  });
}
