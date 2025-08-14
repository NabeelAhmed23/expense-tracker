"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { forgotPasswordSchema } from "@/schemas/auth";
import { z } from "zod";
import Link from "next/link";

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    // Replace with real forgot password call
    await new Promise((r) => setTimeout(r, 400));
    console.log("forgot password submitted", values);
  }

  return (
    <div className="min-h-[100svh] flex bg-background">
      <section className="w-full lg:w-2/5 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="mb-6 flex items-center gap-2">
              <div className="size-9 rounded-md bg-primary/15 grid place-items-center">
                <span className="text-primary font-bold">ET</span>
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Expense Tracker
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Reset your password
            </h1>
            <p className="text-muted-foreground mt-1">
              Enter your email address and we&apos;ll send you a reset link
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting
                  ? "Sending reset link…"
                  : "Send reset link"}
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Remember your password?{" "}
              <Link
                href="/login"
                className="text-primary hover:underline font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>

      <aside className="hidden lg:flex lg:w-3/5 bg-muted/40 items-center justify-center p-8">
        <div className="w-full max-w-3xl">
          <Image
            src="/login-illustration.png"
            alt="Person working on a laptop with a coffee mug on the table"
            width={1200}
            height={900}
            priority
            className="w-full h-auto"
          />
        </div>
      </aside>
    </div>
  );
}
