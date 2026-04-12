"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "@/lib/utils";

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
        ? defaultValue
        : [min, max],
    [value, defaultValue, min, max]
  );

  return (
    <SliderPrimitive.Root
      {...props}
      className={cn(
        "relative flex w-full touch-none items-center select-none",
        className as string
      )}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
    >
      <SliderPrimitive.Control className="relative flex w-full grow items-center select-none h-5">
        {/* FORCED FIX: Added 'h-1.5' and 'w-full' directly. 
          Changed 'bg-slate-200' to 'bg-gray-200' (more universal).
        */}
        <SliderPrimitive.Track
          className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-gray-200"
        >
          {/* FORCED FIX: Added 'absolute inset-y-0 left-0' and 'bg-black'.
          */}
          <SliderPrimitive.Indicator
            className="absolute inset-y-0 left-0 bg-black"
          />
        </SliderPrimitive.Track>

        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            className="block size-4 rounded-full border border-black bg-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };