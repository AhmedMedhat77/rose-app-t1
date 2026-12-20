import Image from "next/image";

const PHOTO_SIZES = "(max-width: 1024px) 80vw, 22rem";

export default function AboutImages() {
  return (
    <div className="mx-auto w-full max-w-140 shrink-0">
      <div className="relative aspect-[560/390] w-full">
        <div
          aria-hidden="true"
          className="border-maroon-600 absolute start-[1%] top-[1%] h-[93%] w-[48%] rotate-[-3.09deg] rounded-ss-[clamp(1.5rem,6vw,3.1rem)] rounded-se-[clamp(2.5rem,12vw,7.5rem)] rounded-ee-[clamp(2.5rem,12vw,7.5rem)] rounded-es-[clamp(2.5rem,12vw,7.5rem)] border-4 rtl:rotate-[3.09deg]"
        />
        <div className="absolute start-[7%] top-[6%] h-[88%] w-[54%] overflow-hidden rounded-ss-[clamp(1.5rem,6vw,3.1rem)] rounded-se-[clamp(2.5rem,12vw,7.5rem)] rounded-ee-[clamp(2.5rem,12vw,7.5rem)] rounded-es-[clamp(2.5rem,12vw,7.5rem)]">
          <Image
            src="/images/violet-figt.png"
            alt=""
            fill
            sizes={PHOTO_SIZES}
            className="object-cover"
          />
        </div>
        <div className="absolute end-0 top-[5%] aspect-square w-[34.5%] overflow-hidden rounded-full">
          <Image
            src="/images/orange-gift.png"
            alt=""
            fill
            sizes="(max-width: 1024px) 40vw, 12rem"
            className="object-cover"
          />
        </div>
        <div className="absolute end-0 bottom-[6%] h-[37%] w-[34.5%] overflow-hidden rounded-ss-[clamp(1.25rem,5vw,3.1rem)] rounded-se-[clamp(2rem,10vw,6.25rem)] rounded-ee-[clamp(2rem,10vw,6.25rem)] rounded-es-[clamp(1.25rem,5vw,3.1rem)]">
          <Image
            src="/images/ballon-gift.png"
            alt=""
            fill
            sizes="(max-width: 1024px) 40vw, 12rem"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
