"use client";
import React from "react";
import { Card, CardContent } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import useGeneratedStore from "@/store/useGeneratedStore";

const GeneratedImages = () => {
  const images = useGeneratedStore((state) => state.images);

  if (images.length === 0) {
    return (
      <Card className="w-full max-w-lg border-none bg-slate-100 shadow-sm">
        <CardContent className="flex aspect-square flex-col items-center justify-center p-4">
          <span className="text-center text-xl font-medium text-slate-600">
            No images generated
          </span>
          <p className="mt-2 text-center text-sm text-slate-500">
            Your creative journey starts after you click Generate.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Carousel className="w-full max-w-2xl">
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="flex relative items-center justify-center rounded-lg overflow-hidden aspect-square">
              <Image
                src={image.url}
                alt={"Generated Images using AI"}
                fill
                className="w-full h-full object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default GeneratedImages;
