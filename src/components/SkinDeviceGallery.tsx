import Image from "next/image";
import Link from "next/link";
import { deviceImage, SKIN_DEVICES } from "@/lib/skin-devices";

export default function SkinDeviceGallery() {
  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {SKIN_DEVICES.map((device) => (
        <figure key={device.id} className="flex w-[calc(50%_-_0.375rem)] flex-col overflow-hidden sm:w-[calc(50%_-_0.5rem)] md:w-[calc((100%_-_2rem)/3)] lg:w-[calc((100%_-_3rem)/4)] rounded-2xl border border-line bg-white">
          <Image src={deviceImage(device.id)} alt={`${device.name} ${device.type} 장비`}
            width={720} height={720} sizes="(min-width: 1024px) 280px, (min-width: 640px) 240px, 42vw"
            className="h-36 w-full object-contain sm:h-52" />
          <figcaption className="flex flex-1 flex-col items-start px-3 pb-2 sm:px-5 sm:pb-4">
            <p className="text-sm leading-snug text-muted">{device.type}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink">{device.name}</h3>
            <p className="mb-1 mt-2 text-base leading-snug text-muted">{device.description}</p>
            <Link href={device.href} className="mt-auto inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4">{device.name} 안내</Link>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
