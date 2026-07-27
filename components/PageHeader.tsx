export default function PageHeader({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-8 pb-6 border-b border-[#e0cd9e]">
      <p className="text-sm font-semibold tracking-[0.2em] text-amber-600 uppercase mb-2">
        Part {number}
      </p>
      <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0a1f3d] leading-tight">
        {title}
      </h1>
      <p className="mt-2 text-lg text-[#5c4b32] max-w-2xl">{description}</p>
    </header>
  );
}
