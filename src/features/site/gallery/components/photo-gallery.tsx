import Image from "next/image";
import { useTranslations } from "next-intl";
import imageOne from "@/assets/1.png";
import imageTwo from "@/assets/2.png";
import imageThree from "@/assets/3.png";
import imageFour from "@/assets/4.png";
import imageFive from "@/assets/5.png";
import imageSix from "@/assets/6.png";

const PHOTO_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

const PHOTOS = [
  {
    src: imageOne,
    number: 1,
    className: "sm:col-span-1 sm:row-span-2",
  },
  { src: imageThree, number: 3, className: "sm:col-span-1" },
  { src: imageFive, number: 5, className: "sm:col-span-1" },
  {
    src: imageFour,
    number: 4,
    className: "sm:col-span-1 sm:row-span-2",
  },
  { src: imageSix, number: 6, className: "sm:col-span-1 sm:row-span-2" },
  { src: imageTwo, number: 2, className: "sm:col-span-1" },
] as const;

export default function PhotoGallery() {
  const t = useTranslations("Gallery");

  return (
    <section className="mx-auto w-full py-6 md:py-10">
      <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
        {PHOTOS.map((photo) => (
          <div
            key={photo.number}
            className={`relative h-full min-h-45 overflow-hidden ${photo.className}`}
          >
            <Image
              src={photo.src}
              alt={t("imageAlt", { number: photo.number })}
              fill
              sizes={PHOTO_SIZES}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
