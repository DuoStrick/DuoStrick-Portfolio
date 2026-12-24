/** Where next/image finds a picture at a given width: /i/640/games/islemend/wide.webp. tools/pictures.mjs makes the files after the build. */
export default function picture({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV === "development" || !src.startsWith("/")) return src;
  return `/i/${width}${src.replace(/\.(png|jpe?g|webp)$/, "")}.webp`;
}
