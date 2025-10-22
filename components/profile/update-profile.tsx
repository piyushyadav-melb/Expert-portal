"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Check, Copy, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  fetchProfile,
  updateProfile,
  UpdateProfileData,
} from "@/service/profile.service";
import { UserType } from "@/service/onboarding.service";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  username: z.string().min(1, "Username is required"),
  whatsapp_number: z
    .string()
    .min(10, "Phone number should be of minimum 10 digits")
    .max(15, "Phone number should be of maximum 15 digits"),
  user_type: z.string().min(1, "User type is required"),
});

type FormValues = z.infer<typeof formSchema>;

export function UpdateProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [initialData, setInitialData] = useState<FormValues | null | any>(null);
  const [isCopied, setIsCopied] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "all",
    defaultValues: {
      name: "",
      email: "",
      username: "",
      whatsapp_number: "",
      user_type: "",
    },
  });

  // Fetch initial profile data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetchProfile();
        if (response.status && response.data) {
          setInitialData(response.data);
          setValue("name", response.data.name);
          setValue("email", response.data.email);
          setValue("username", response.data.username);
          setValue("whatsapp_number", response.data.whatsapp_number);
          setValue("user_type", response.data.user_type || "");
        }
      } catch (error: any) {
        toast.error(error.message || "Failed to load profile data");
      }
    };

    loadProfile();
  }, [setValue]);

  const onSubmit = async (values: FormValues) => {
    try {
      setIsLoading(true);
      const response = await updateProfile(values);
      if (response.status) {
        toast.success(response.message);
        setInitialData(values);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };
  const handleShareClick = async () => {
    try {
      // Construct the public expert detail URL
      const baseUrl = "https://www.mindnamo.com"; // Gets http://localhost:3000
      const expertPublicUrl = `${baseUrl}/expert-detail-public/${initialData?.id}`;

      // Check if the Web Share API is supported
      if (navigator.share) {
        await navigator.share({
          title: `${initialData?.name} - Expert Profile`,
          text: `Check out ${initialData?.name}'s profile`,
          url: expertPublicUrl,
        });
      } else {
        // Fallback to clipboard API
        await navigator.clipboard.writeText(expertPublicUrl);
        setIsCopied(true);
        toast.success("Link copied to clipboard!");

        // Reset the copied state after 2 seconds
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      }
    } catch (error) {
      console.error("Error sharing:", error);
      toast.error("Failed to share profile link");
    }
  };
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card rounded-lg shadow-lg dark:shadow-white/10 p-6">
        <div>
          <Button
            size="lg"
            className="w-full"
            onClick={handleShareClick}
            disabled={isCopied}
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Share Profile
              </>
            )}
          </Button>

        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Full Name</Label>
              <Input
                placeholder="Enter your full name"
                {...register("name")}
                className={cn("", {
                  "border-destructive": errors.name,
                })}
                disabled={isLoading}
              />
              {errors.name && (
                <p className="text-sm text-destructive mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className={cn("", {
                  "border-destructive": errors.email,
                })}
                disabled={isLoading}
              />
              {errors.email && (
                <p className="text-sm text-destructive mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label>Username</Label>
              <Input
                placeholder="Choose a username"
                {...register("username")}
                className={cn("", {
                  "border-destructive": errors.username,
                })}
                disabled={isLoading}
              />
              {errors.username && (
                <p className="text-sm text-destructive mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div>
              <Label>WhatsApp Number</Label>
              <Input
                placeholder="Enter your WhatsApp number"
                {...register("whatsapp_number")}
                className={cn("", {
                  "border-destructive": errors.whatsapp_number,
                })}
                disabled={isLoading}
              />
              {errors.whatsapp_number && (
                <p className="text-sm text-destructive mt-1">
                  {errors.whatsapp_number.message}
                </p>
              )}
            </div>

            <div>
              <Label>User Type</Label>
              <select
                {...register("user_type")}
                className={cn(
                  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                  {
                    "border-destructive": errors.user_type,
                  }
                )}
              >
                <option value="">Select user type</option>
                <option value={UserType.EXPERT}>Expert</option>
                <option value={UserType.INSTITUTION}>Institution</option>
              </select>
              {errors.user_type && (
                <p className="text-sm text-destructive mt-1">
                  {errors.user_type.message}
                </p>
              )}
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update Profile"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
