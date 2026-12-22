import Image from "next/image";

const MAIN_IMAGE_SIZES = "(max-width: 1024px) 80vw, 22rem";
const ACCENT_IMAGE_SIZES = "(max-width: 1024px) 40vw, 12rem";
const MAIN_IMAGE_SHAPE_CLASSES =
  "rounded-ss-[clamp(1.5rem,6vw,3.1rem)] rounded-se-[clamp(2.5rem,12vw,7.5rem)] rounded-ee-[clamp(2.5rem,12vw,7.5rem)] rounded-es-[clamp(2.5rem,12vw,7.5rem)]";

export default function AboutImages() {
  return (
    <div className="mx-auto w-full max-w-140 shrink-0">
      <div className="relative aspect-560/390 w-full">
        <div
          aria-hidden="true"
          className={`border-maroon-600 absolute inset-s-[1%] top-[1%] h-[93%] w-[48%] rotate-[-3.09deg] border-4 rtl:rotate-[3.09deg] ${MAIN_IMAGE_SHAPE_CLASSES}`}
        />
        <div
          className={`absolute inset-s-[7%] top-[6%] h-[88%] w-[54%] overflow-hidden ${MAIN_IMAGE_SHAPE_CLASSES}`}
        >
          <Image
            src="/images/violet-figt.png"
            alt=""
            fill
            sizes={MAIN_IMAGE_SIZES}
            className="object-cover"
          />
        </div>
        <div className="absolute inset-e-0 top-[5%] aspect-square w-[34.5%] overflow-hidden rounded-full">
          <Image
            src="/images/orange-gift.png"
            alt=""
            fill
            sizes={ACCENT_IMAGE_SIZES}
            className="object-cover"
          />
        </div>
        <div className="absolute inset-e-0 bottom-[6%] h-[37%] w-[34.5%] overflow-hidden rounded-ss-[clamp(1.25rem,5vw,3.1rem)] rounded-se-[clamp(2rem,10vw,6.25rem)] rounded-ee-[clamp(2rem,10vw,6.25rem)] rounded-es-[clamp(1.25rem,5vw,3.1rem)]">
          <Image
            src="/images/ballon-gift.png"
            alt=""
            fill
            sizes={ACCENT_IMAGE_SIZES}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
