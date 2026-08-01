import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { profile } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  message: z.string().trim().min(10, "Message is too short").max(1500),
});
type FormData = z.infer<typeof schema>;

export function Contact() {
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    setSending(true);
    const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
    const body = encodeURIComponent(
      `${data.message}\n\n— ${data.name}\n${data.email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast.success("Opening your email client…", {
        description: "Your message is prefilled and ready to send.",
      });
      reset();
      setSending(false);
    }, 400);
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Have a role, project, or idea in mind? I'd love to hear from you."
        />
        <div className="grid gap-6 md:grid-cols-[1fr,1.3fr]">
          <Reveal>
            <div className="glass flex h-full flex-col justify-between rounded-2xl p-6 md:p-8">
              <div className="space-y-6">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-start gap-3 text-sm hover:text-foreground"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Email
                    </p>
                    <p className="font-medium text-foreground">
                      {profile.email}
                    </p>
                  </div>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-3 text-sm hover:text-foreground"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Phone
                    </p>
                    <p className="font-medium text-foreground">
                      {profile.phone}
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-3 text-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Location
                    </p>
                    <p className="font-medium text-foreground">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass space-y-4 rounded-2xl p-6 md:p-8"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" {...register("name")} />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about the opportunity or project…"
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-gradient-to-r from-brand to-brand-2 text-primary-foreground hover:opacity-90"
              >
                {sending ? "Sending…" : (
                  <>
                    Send message <Send className="ml-1.5 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
