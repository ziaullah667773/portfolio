// Runs before every CSS Lab design page (/css-lab/<slug>).
// On the live site a design with ready: false (data/lab.js) shows the 404 page.
// In development every design opens, so you can check it before you set ready: true.
import { NextResponse } from "next/server";
import { getDesign } from "./data/lab";

export default function proxy(request) {
  if (process.env.NODE_ENV === "development") return NextResponse.next();
  const slug = request.nextUrl.pathname.split("/")[2];
  const design = getDesign(slug);
  if (design && !design.ready) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/css-lab/:slug+",
};
