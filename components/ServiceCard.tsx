import Link from "next/link";

interface ServiceCardProps {
  title: string;
  slug: string;
}

export default function ServiceCard({ title, slug }: ServiceCardProps) {
  return (
    <Link
      href={`/hizmetler/${slug}`}
      className="border p-6 rounded-lg shadow-sm hover:shadow-md transition"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">Detaylı bilgi için tıklayın.</p>
    </Link>
  );
}

