import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SocialDock } from "@/components/SocialDock";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Field = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => {
  const [focused, setFocused] = useState(false);
  return (
    <label className="block relative">
      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}</span>
      <input
        {...props}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-input/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none transition-all"
      />
      <motion.span
        className="absolute left-0 right-0 -bottom-px h-0.5 bg-gradient-purple origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </label>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Tell me your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email please";
    if (form.message.trim().length < 10) e.message = "A bit more detail?";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      const { error } = await supabase.functions.invoke("submit-contact", { body: form });
      if (error) throw error;
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent — I'll get back to you soon.");
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      toast.error("Something went wrong. Try again?");
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title={<>Let's <span className="text-gradient">talk</span></>}
        description="Got a project, question, or just want to say hi? Drop me a line."
      />

      <section className="container pb-20 grid lg:grid-cols-5 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 glass-strong rounded-3xl p-8 space-y-6"
        >
          <h3 className="font-display text-2xl font-bold">Reach out</h3>
          <p className="text-muted-foreground text-sm">Connect with Ranjith Kumar V through any of these channels.</p>

          {[
            { icon: MapPin, head: "Name", body: "Ranjith Kumar V", href: undefined },
            { icon: Mail, head: "Email", body: "v.ranjithkumar.cs@gmail.com", href: "mailto:v.ranjithkumar.cs@gmail.com" },
            { icon: Phone, head: "Phone", body: "+91 9345813559", href: "tel:+919345813559" },
          ].map((c, i) => (
            <motion.div
              key={c.head}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 grid place-items-center text-primary">
                <c.icon size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.head}</div>
                {c.href ? (
                  <a href={c.href} className="font-medium hover:text-primary transition-colors">
                    {c.body}
                  </a>
                ) : (
                  <div className="font-medium">{c.body}</div>
                )}
              </div>
            </motion.div>
          ))}

          <div className="pt-4 border-t border-white/10">
            <SocialDock />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={submit}
          className="lg:col-span-3 glass-strong rounded-3xl p-8 space-y-5"
        >
          <Field label="Name" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          {errors.name && <p className="text-xs text-destructive -mt-3">{errors.name}</p>}

          <Field label="Email" type="email" placeholder="you@domain.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          {errors.email && <p className="text-xs text-destructive -mt-3">{errors.email}</p>}

          <label className="block">
            <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Message</span>
            <textarea
              rows={6}
              placeholder="Tell me what you're building..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-input/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
          </label>
          {errors.message && <p className="text-xs text-destructive -mt-3">{errors.message}</p>}

          <motion.button
            type="submit"
            disabled={sending || sent}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-purple text-primary-foreground font-semibold disabled:opacity-80 overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.span key="sent" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                  <Check size={18} /> Sent — talk soon!
                </motion.span>
              ) : sending ? (
                <motion.span key="sending" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                  Sending...
                </motion.span>
              ) : (
                <motion.span key="idle" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                  Send Message <Send size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.form>
      </section>
    </div>
  );
};

export default Contact;
