
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Send, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

type FormStatus = "idle" | "submitting" | "success";

export function ContactForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<FormStatus>("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setStatus("submitting");

    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log(values);
    
    setStatus("success");
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. We'll get back to you shortly.",
    });

    setTimeout(() => {
        form.reset();
        setStatus("idle");
    }, 2000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 glass-card p-6 rounded-lg">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="form-group">
              <FormControl>
                <Input placeholder=" " {...field} className="form-input peer" />
              </FormControl>
              <label className="form-label peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-primary peer-focus:bg-card peer-focus:px-1 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-1">Full Name</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="form-group">
              <FormControl>
                <Input placeholder=" " {...field} className="form-input peer" />
              </FormControl>
              <label className="form-label peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-primary peer-focus:bg-card peer-focus:px-1 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-1">Email Address</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="form-group">
              <FormControl>
                <Textarea
                  placeholder=" "
                  className="form-input peer"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <label className="form-label peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-primary peer-focus:bg-card peer-focus:px-1 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-1">Your Message</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button 
            type="submit" 
            size="lg" 
            className={cn(
                "w-full bg-gradient-to-r from-primary to-accent text-accent-foreground font-bold text-lg",
                "hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:-translate-y-1",
                status === "success" && "bg-green-500/80 hover:bg-green-500"
            )}
            disabled={status !== 'idle'}
        >
          {status === 'submitting' && <Loader2 className="mr-2 h-5 w-5 animate-spin-fast" />}
          {status === 'success' && <Check className="mr-2 h-5 w-5 animate-checkmark" />}
          {status === 'idle' && <Send className="mr-2 h-5 w-5" />}
          {status === 'submitting' ? "Sending..." : status === 'success' ? "Sent!" : "Send Inquiry"}
        </Button>
      </form>
    </Form>
  );
}
