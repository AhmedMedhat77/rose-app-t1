import Image from "next/image";
import imageOne from "@/assets/7.png";
import imageTwo from "@/assets/8.png";
import imageThree from "@/assets/9.png";
import imageFour from "@/assets/10.png";
import imageFive from "@/assets/11.png";
import imageSix from "@/assets/12.png";

const LOGOS = [
  { src: imageOne, alt: "Coconut" },
  { src: imageTwo, alt: "Ginyard" },
  { src: imageThree, alt: "Ingoude" },
  { src: imageFour, alt: "Velvet" },
  { src: imageFive, alt: "Ingoude" },
  { src: imageSix, alt: "Habous" },
] as const;

const LOGO_SIZES = "(max-width: 640px) 40vw, (max-width: 1024px) 30vw, 146px";

export default function CompaniesImages() {
  return (
    <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-8 py-6 sm:grid-cols-3 lg:grid-cols-6 lg:py-10">
      {LOGOS.map((logo) => (
        <li key={logo.alt + logo.src.src} className="relative h-12">
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            sizes={LOGO_SIZES}
            className="object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
