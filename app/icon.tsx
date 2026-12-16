import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const size = { width: 96, height: 96 };
export const contentType = "image/png";
export const alt = "לויתן הנדסה";

export default async function Icon() {
  const logo = await readFile(path.join(process.cwd(), "public/assets/img/logo.jpeg"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
      <img src={`data:image/jpeg;base64,${logo.toString("base64")}`} width="92" height="79" alt="" />
    </div>,
    size
  );
}
