export const revalidate = 300;

import { getPosts } from "@/app/get-posts";
import commaNumber from "comma-number";
import { readFileSync } from "fs";
import { ImageResponse } from "next/og";
import { join } from "path";

const servroxPhoto = toArrayBuffer(
  readFileSync(join(process.cwd(), "public/images/mm.jpg")),
);

const fontsDir = join(process.cwd(), "fonts");

const geistSans = readFileSync(join(fontsDir, "geist-regular.ttf"));
const geistSansMedium = readFileSync(join(fontsDir, "geist-medium.ttf"));
const geistMono = readFileSync(join(fontsDir, "geist-mono-regular.ttf"));

export async function GET() {
  const posts = await getPosts();
  const viewsSum = posts.reduce((sum, post) => sum + post.views, 0);

  return new ImageResponse(
    (
      <div tw="flex p-10 h-full w-full bg-[#f6f8fb] flex-col" style={font("Geist")}
      >
        <main tw="flex grow w-full justify-between items-center">
          <div tw="flex items-center gap-10">
            <div tw="rounded-full overflow-hidden h-[220px] w-[220px] bg-[#e2e8f0] border-4 border-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                tw="h-full w-full object-cover"
                alt="Marcel Mayer"
                // @ts-ignore
                src={servroxPhoto}
              />
            </div>

            <div tw="flex flex-col text-[#0f172a]">
              <span tw="text-[60px] leading-none" style={font("Geist Medium")}>
                Marcel Mayer
              </span>
              <span tw="text-[30px] text-[#0ea5e9] mt-3" style={font("Geist Medium")}>
                Entrepreneur · AI Architect · Engineering Leader
              </span>
              <span tw="text-[26px] text-[#334155] mt-2" style={font("Geist")}
              >
                CV — Panana & servrox solutions
              </span>
            </div>
          </div>
        </main>

        <footer
          tw="flex w-full justify-between text-3xl text-[#475569] mt-6"
          style={font("Geist Mono")}
        >
          <span>Experience · Web3 · AI Systems</span>
          <span>
            {posts.length} posts · {commaNumber(viewsSum)} views
          </span>
        </footer>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Geist",
          data: geistSans,
          weight: 400,
        },
        {
          name: "Geist Medium",
          data: geistSansMedium,
          weight: 500,
        },
        {
          name: "Geist Mono",
          data: geistMono,
          weight: 400,
        },
      ],
    },
  );
}

function font(fontFamily: string) {
  return { fontFamily };
}

function toArrayBuffer(buffer: Buffer) {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  );
}
