"use client";
import React, { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "../ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";
import useGeneratedStore from "@/store/useGeneratedStore";
import { Tables } from "@database.types";
import { SelectPortal } from "@/components/ui/select";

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

  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "model") {
        let newSteps;

        if (value.model === "black-forest-labs/flux-schnell") {
          newSteps = 4;
        } else {
          newSteps = 28;
        }

        if (newSteps !== undefined) {
          form.setValue("num_inference_steps", newSteps);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [form]);

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof ImageGenerationFormSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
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
              (model) => model.model_id === modelId
            );

            return `photo of a ${selectedModel?.trigger_word || "ohwx"} ${
              selectedModel?.gender
            }, ${values.prompt}`;
          })()
        : values.prompt,
    };
    await generateImage(newValues);
  }

  return (
    <TooltipProvider>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <fieldset className="grid gap-6 p-4 bg-background rounded-lg border">
            <legend className="text-sm -ml-1 px-1 font-medium">Settings</legend>

            {/* Model Field */}
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    Model
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>You can select any model from the dropdown menu.</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model" />
                      </SelectTrigger>
                    </FormControl>
                    {/* Added bg-white, text-black, and border */}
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
              {/* Aspect Ratio Field */}
              <FormField
                control={form.control}
                name="aspect_ratio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Aspect Ratio
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Aspect ratio for the generated image.</p>
                        </TooltipContent>
                      </Tooltip>
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an aspect ratio" />
                        </SelectTrigger>
                      </FormControl>
                      {/* Added bg-white, text-black, and border */}
                      <SelectContent className="z-50 bg-white text-black border border-slate-200 shadow-md">
                        <SelectItem value="1:1">1:1</SelectItem>
                        <SelectItem value="16:9">16:9</SelectItem>
                        <SelectItem value="9:16">9:16</SelectItem>
                        <SelectItem value="21:9">21:9</SelectItem>
                        <SelectItem value="9:21">9:21</SelectItem>
                        <SelectItem value="4:5">4:5</SelectItem>
                        <SelectItem value="5:4">5:4</SelectItem>
                        <SelectItem value="4:3">4:3</SelectItem>
                        <SelectItem value="3:4">3:4</SelectItem>
                        <SelectItem value="2:3">2:3</SelectItem>
                        <SelectItem value="3:2">3:2</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="num_outputs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Number of outputs
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Total number of output images to generate.</p>
                        </TooltipContent>
                      </Tooltip>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        max={4}
                        {...field}
                        onChange={(event) =>
                          field.onChange(+event.target.value)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Guidance Field */}
            <FormField
              control={form.control}
              name="guidance"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  {" "}
                  {/* Added consistent spacing */}
                  <FormLabel className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      Guidance
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Prompt guidance for generated image.</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value ?? 0]}
                      min={0}
                      max={10}
                      step={0.5}
                      onValueChange={(value) =>
                        field.onChange(Array.isArray(value) ? value[0] : value)
                      }
                      // Removed py-4 to match others
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Number of Inference Steps Field */}
            <FormField
              control={form.control}
              name="num_inference_steps"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  {" "}
                  {/* Added consistent spacing */}
                  <FormLabel className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      Number of Inference Steps
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            Number of denoising steps. Recommended range is
                            28-50 for dev model and 1-4 for schnell model.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value ?? 1]}
                      min={1}
                      max={
                        form.getValues("model") ===
                        "black-forest-labs/flux-schnell"
                          ? 4
                          : 50
                      }
                      step={1}
                      onValueChange={(value) =>
                        field.onChange(Array.isArray(value) ? value[0] : value)
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Output Quality Field */}
            <FormField
              control={form.control}
              name="output_quality"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  {" "}
                  {/* Added consistent spacing */}
                  <FormLabel className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      Output Quality
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            Quality when saving the output image, from 0 to 100.
                            100 is best quality, 0 is lowest quality.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <span className="text-sm font-medium">{field.value}</span>
                  </FormLabel>
                  <FormControl>
                    <Slider
                      value={[field.value ?? 0]}
                      min={50}
                      max={100}
                      step={1}
                      onValueChange={(value) =>
                        field.onChange(Array.isArray(value) ? value[0] : value)
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="output_format"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex itemce-center gap-2">
                    Output Format
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Format of the output images.</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an output format" />
                      </SelectTrigger>
                    </FormControl>

                    {/* Wrap SelectContent in SelectPortal */}
                    <SelectPortal>
                      <SelectContent
                        side="bottom"
                        align="start"
                        className="z-50 bg-white text-black border border-slate-200 shadow-md"
                      >
                        <SelectItem
                          value="webp"
                          className="focus:bg-slate-100 focus:text-black"
                        >
                          WebP
                        </SelectItem>
                        <SelectItem
                          value="png"
                          className="focus:bg-slate-100 focus:text-black"
                        >
                          PNG
                        </SelectItem>
                        <SelectItem
                          value="jpg"
                          className="focus:bg-slate-100 focus:text-black"
                        >
                          JPG
                        </SelectItem>
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex itemce-center gap-2">
                    Prompt
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Prompt for generated images.</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={6} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="font-medium bg-black text-white hover:bg-black/90"
            >
              Generate
            </Button>
          </fieldset>
        </form>
      </Form>
    </TooltipProvider>
  );
};

export default Configurations;
