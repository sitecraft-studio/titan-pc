interface ImageLoaderProps {
  src: string;
}

export default function imageLoader({ src }: ImageLoaderProps) {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
