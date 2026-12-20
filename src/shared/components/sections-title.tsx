import PopularLabel from "./popular-label";
import { cn } from "cn";
interface PropsTitles {
  mainTitle: string;
  sideTitle?: string;
  className?: string;
}

export default function SectionsTitle({
  mainTitle,
  sideTitle,
  className,
}: PropsTitles) {
  return (
    <div>
      <div
        className={cn(
          "text-text-maroon flex flex-col items-start justify-center gap-4 text-start md:items-center",
          className,
        )}
      >
        {sideTitle && (
          <p className="text-text-soft-pink-500 text-start leading-relaxed font-bold tracking-[0.25em] uppercase rtl:tracking-normal">
            {sideTitle}
          </p>
        )}
        <h2 className="leading-none">
          <PopularLabel className="font-primary text-bg-primary-saturated align-middle text-4xl leading-none font-bold tracking-normal">
            {mainTitle}
          </PopularLabel>
        </h2>
      </div>
    </div>
  );
}
