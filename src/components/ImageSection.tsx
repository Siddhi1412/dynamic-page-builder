type Props = {
  src: string;
  alt: string;
};

export default function ImageSection({ src, alt }: Props) {
  return <img src={src} alt={alt} className="w-full h-auto" />;
}
