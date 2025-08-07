type Props = {
  label: string;
  value: string;
};

export default function StatsSection({ label, value }: Props) {
  return (
    <div>
      <h3>{label}</h3>
      <p>{value}</p>
    </div>
  );
}
