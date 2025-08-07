type Props = {
  text: string;
};

export default function TextSection({ text }: Props) {
  return <p className="text-lg">{text}</p>;
}
