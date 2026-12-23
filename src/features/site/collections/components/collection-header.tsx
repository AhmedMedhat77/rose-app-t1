import PopularLabel from "@/shared/components/popular-label";

interface CollectionHeaderProps {
  label: string;
  title: string;
  intro: string;
}

export function CollectionHeader({
  label,
  title,
  intro,
}: CollectionHeaderProps) {
  return (
    <header className="bg-bg-primary-fade dark:bg-bg-subtle rounded-xl px-6 py-10 text-center md:py-14">
      <p className="text-soft-pink-500 text-sm font-bold tracking-[0.3em] uppercase rtl:tracking-normal">
        {label}
      </p>
      <h1 className="mt-4 text-4xl md:text-5xl">
        <PopularLabel>{title}</PopularLabel>
      </h1>
      <p className="text-text-default mx-auto mt-5 max-w-xl text-base leading-7">
        {intro}
      </p>
    </header>
  );
}
