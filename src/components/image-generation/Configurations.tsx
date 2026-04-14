"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Info } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectPortal,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "../ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import useGeneratedStore from "@/store/useGeneratedStore";
import { Tables } from "@database.types";

export const ImageGenerationFormSchema = z.object({
  model: z.string().min(1, "Model is required!"),
  prompt: z.string().min(1, "Prompt is required!"),
  guidance: z.number({
    message: "Guidance scale is required!",
  }),
  num_outputs: z
    .number()
    .min(1, { message: "Number of outputs should be at least 1." })
    .max(4, { message: "Number of outputs must be less than or equal to 4." }),
  aspect_ratio: z.string().min(1, "Aspect ratio is required!"),
  output_format: z.string().min(1, "Output format is required!"),
  output_quality: z
    .number()
    .min(1, { message: "Output quality should be at least 1." })
    .max(100, {
      message: "Output quality must be less than or equal to 100.",
    }),
  num_inference_steps: z
    .number()
    .min(1, {
      message: "Number of inference steps should be at least 1.",
    })
    .max(50, {
      message: "Number of inference steps must be less than or equal to 50.",
    }),
});

interface ConfigurationsProps {
  userModels: Tables<"models">[];
  model_id?: string;
}

const Configurations = ({ userModels, model_id }: ConfigurationsProps) => {
  const [mounted, setMounted] = useState(false);
  const generateImage = useGeneratedStore((state) => state.generateImage);

  const form = useForm<z.infer<typeof ImageGenerationFormSchema>>({
    resolver: zodResolver(ImageGenerationFormSchema),
    defaultValues: {
      model: model_id
        ? `${process.env.NEXT_PUBLIC_REPLICATE_USER_NAME}/${model_id}`
        : "black-forest-labs/flux-dev",
      prompt: "",
      guidance: 3.5,
      num_outputs: 1,
      output_format: "jpg",
      aspect_ratio: "1:1",
      output_quality: 80,
      num_inference_steps: 28,
    },
  });

  // Hydration Guard to prevent "script tag" error during SSR/Hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "model") {
        const newSteps =
          value.model === "black-forest-labs/flux-schnell" ? 4 : 28;
        form.setValue("num_inference_steps", newSteps);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  async function onSubmit(values: z.infer<typeof ImageGenerationFormSchema>) {
    const newValues = {
      ...values,
      prompt: values.model.startsWith(
        `${process.env.NEXT_PUBLIC_REPLICATE_USER_NAME}/`
      )
        ? (() => {
            const modelId = values.model
              .replace(`${process.env.NEXT_PUBLIC_REPLICATE_USER_NAME}/`, "")
              .split(":")[0];
            const selectedModel = userModels.find(
              (m) => m.model_id === modelId
            );

            return `photo of a ${selectedModel?.trigger_word || "ohwx"} ${
              selectedModel?.gender || ""
            }, ${values.prompt}`;
          })()
        : values.prompt,
    };
    await generateImage(newValues);
  }

  if (!mounted) return null;

  return (
    <TooltipProvider>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <fieldset className="grid gap-6 p-4 bg-background rounded-lg border">
            <legend className="text-sm -ml-1 px-1 font-medium">Settings</legend>

            {/* Model Selection */}
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    Model
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="w-4 h-4 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Select the AI model for generation.</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="z-50 bg-white text-black border border-slate-200 shadow-md">
                      <SelectItem value="black-forest-labs/flux-dev">
                        Flux Dev
                      </SelectItem>
                      <SelectItem value="black-forest-labs/flux-schnell">
                        Flux Schnell
                      </SelectItem>
                      {userModels?.map(
                        (model) =>
                          model.training_status === "succeeded" && (
                            <SelectItem
                              key={model.id}
                              value={`${process.env.NEXT_PUBLIC_REPLICATE_USER_NAME}/${model.model_id}:${model.version}`}
                            >
                              {model.model_name}
                            </SelectItem>
                          )
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {/* Aspect Ratio */}
              <FormField
                control={form.control}
                name="aspect_ratio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Aspect Ratio
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Ratio" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white text-black border shadow-md">
                        {[
                          "1:1",
                          "16:9",
                          "9:16",
                          "21:9",
                          "9:21",
                          "4:5",
                          "5:4",
                          "4:3",
                          "3:4",
                          "2:3",
                          "3:2",
                        ].map((ratio) => (
                          <SelectItem key={ratio} value={ratio}>
                            {ratio}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Num Outputs */}
              <FormField
                control={form.control}
                name="num_outputs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Outputs</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        max={4}
                        {...field}
                        onChange={(e) => field.onChange(+e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Guidance Slider */}
            <FormField
              control={form.control}
              name="guidance"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      Guidance <Info className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      min={0}
                      max={10}
                      step={0.5}
                      onValueChange={(v) => field.onChange(v[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Inference Steps Slider */}
            <FormField
              control={form.control}
              name="num_inference_steps"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="flex items-center justify-between">
                    <span>Inference Steps</span>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      min={1}
                      max={form.getValues("model").includes("schnell") ? 4 : 50}
                      step={1}
                      onValueChange={(v) => field.onChange(v[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Output Quality Slider */}
            <FormField
              control={form.control}
              name="output_quality"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="flex items-center justify-between">
                    <span>Output Quality</span>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      min={50}
                      max={100}
                      step={1}
                      onValueChange={(v) => field.onChange(v[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Output Format Select */}
            <FormField
              control={form.control}
              name="output_format"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Output Format</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectPortal>
                      <SelectContent className="z-50 bg-white text-black border shadow-md">
                        <SelectItem value="webp">WebP</SelectItem>
                        <SelectItem value="png">PNG</SelectItem>
                        <SelectItem value="jpg">JPG</SelectItem>
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Prompt Textarea */}
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={6}
                      placeholder="Describe the image you want to generate..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full font-medium bg-black text-white hover:bg-black/90"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Generating..." : "Generate"}
            </Button>
          </fieldset>
        </form>
      </Form>
    </TooltipProvider>
  );
};

export default Configurations;
