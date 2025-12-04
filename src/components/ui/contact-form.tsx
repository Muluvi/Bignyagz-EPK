
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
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
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    setStatus("submitting");

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log(values);
    
    setStatus("success");
     if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. We'll get back to you soon.",
    });

    setTimeout(() => {
        form.reset();
        setStatus("idle");
    }, 3000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 glass-card p-6 rounded-lg">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="relative">
              <FormControl>
                <Input placeholder=" " {...field} className="peer" />
              </FormControl>
               <label className="absolute pointer-events-none text-muted-foreground bg-transparent left-4 top-3 transition-all duration-300 peer-focus:-translate-y-[1.1rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-focus:bg-card peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-[1.1rem] peer-[:not(:placeholder-shown)]:scale-[0.8] peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-2">Full Name</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="relative">
              <FormControl>
                <Input placeholder=" " {...field} className="peer" />
              </FormControl>
              <label className="absolute pointer-events-none text-muted-foreground bg-transparent left-4 top-3 transition-all duration-300 peer-focus:-translate-y-[1.1rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-focus:bg-card peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-[1.1rem] peer-[:not(:placeholder-shown)]:scale-[0.8] peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-2">Email Address</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="relative">
              <FormControl>
                <Textarea
                  placeholder=" "
                  className="peer"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <label className="absolute pointer-events-none text-muted-foreground bg-transparent left-4 top-3 transition-all duration-300 peer-focus:-translate-y-[1.1rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-focus:bg-card peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-[1.1rem] peer-[:not(:placeholder-shown)]:scale-[0.8] peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-card peer-[:not(:placeholder-shown)]:px-2">Your Message</label>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button 
            type="submit" 
            size="lg" 
            className={cn(
                "w-full bg-gradient-to-r from-primary to-accent text-accent-foreground font-bold text-lg h-12",
                "hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:-translate-y-1",
                status === "success" && "bg-green-500/80 hover:bg-green-500"
            )}
            disabled={status !== 'idle'}
        >
          {status === 'submitting' && <Loader2 className="mr-2 h-5 w-5 animate-spin-fast" />}
          {status === 'success' && (
             <div className="relative h-5 w-5 mr-2">
                <CheckCircle2 className="w-full h-full text-white" />
             </div>
          )}
          {status === 'idle' && <Send className="mr-2 h-5 w-5" />}
          {status === 'submitting' ? "Sending..." : status === 'success' ? "Sent!" : "Send Inquiry"}
        </Button>
      </form>
    </Form>
  );
}

    
    