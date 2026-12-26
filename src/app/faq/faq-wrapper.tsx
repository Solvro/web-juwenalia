"use client";

import type { StaticImageData } from "next/image";
import Image from "next/image";

import branchImage from "@/../public/no-map-info/branch_br.svg";
import leavesImage from "@/../public/schedule-leaves/leaves-3.svg";
import { LeafComponent } from "@/components/leaf-component";
import { PaddingWrapper } from "@/components/padding-wrapper";

export function FaqWrapper({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative -bottom-32 mt-28 sm:mt-36">
      <h1 className="overflow-wrap w-10/12 pb-3 text-3xl leading-10 font-semibold sm:pb-8 sm:text-3xl sm:leading-9 sm:font-extrabold md:text-4xl md:leading-10 lg:text-5xl lg:leading-none xl:text-6xl">
        <PaddingWrapper>Najczęściej zadawane pytania</PaddingWrapper>
      </h1>

      <PaddingWrapper className="border-t border-gray-300 pt-8 pb-32 sm:pb-40 md:pt-16">
        {children}
      </PaddingWrapper>

      <LeafComponent className="absolute top-[-120px] right-0 z-1 flex sm:top-[-130px]">
        <Image
          src={leavesImage as StaticImageData}
          alt="dekoracyjne liście"
          width={144}
          height={150}
          className="w-20 scale-x-[-1] scale-y-[-1] sm:w-24 md:w-28 lg:w-32 xl:w-36"
        />
      </LeafComponent>
      <LeafComponent className="absolute right-2/3 bottom-0 z-1 flex justify-end">
        <Image
          src={branchImage as StaticImageData}
          alt="dekoracyjne liście"
          width={224}
          height={80}
          className="w-32 sm:w-40 md:w-44 lg:w-52 xl:w-56"
        />
      </LeafComponent>
    </section>
  );
}
