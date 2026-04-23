import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PageHeader } from "@/components/PageHeader";
import heroPortrait from "@/assets/hero-portrait.jpg";
import { GraduationCap, Code2, Lightbulb, Rocket } from "lucide-react";

const facts = [
  { icon: GraduationCap, title: "Education", body: "B.E. student at R.M.K College of Engineering and Technology." },
  { icon: Code2, title: "Languages", body: "Java, Python, JavaScript, HTML & CSS." },
  { icon: Lightbulb, title: "Strengths", body: "Problem solving, clean UI, fast learning, attention to detail." },
  { icon: Rocket, title: "Goal", body: "Ship products that feel cinematic and run buttery smooth." },
];

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  return (
    <div className="relative">
      <PageHeader
        eyebrow="About"
        title={<>The dev behind <span className="text-gradient">the devil</span></>}
        description="A short story of code, curiosity and constant iteration."
      />

      <section ref={ref} className="container grid lg:grid-cols-5 gap-12 items-start py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="lg:col-span-2 relative"
        >
          <div className="absolute -inset-4 bg-gradient-purple opacity-30 blur-3xl rounded-3xl" />
          <div className="relative glass-strong rounded-3xl overflow-hidden aspect-[4/5]">
            <img src={heroPortrait} alt="Ranjith Kumar V portrait" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs uppercase tracking-[0.3em] text-primary">Developer</div>
              <div className="font-display text-2xl font-bold mt-1">Ranjith Kumar V</div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-3 space-y-6">
          {[
            "I'm a student at R.M.K College of Engineering and Technology with a deep interest in software development.",
            "I have hands-on experience with Java and Python and I build responsive web interfaces using HTML and CSS — and increasingly with React, Tailwind and motion.",
            "I love solving problems, picking up new tools, and continuously sharpening my craft. Each project is a chance to make something feel a little more alive.",
          ].map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              {p}
            </motion.p>
          ))}

          <div className="grid sm:grid-cols-2 gap-4 pt-6">
            {facts.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                className="glass-strong rounded-2xl p-5 hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/15 grid place-items-center text-primary mb-3">
                  <f.icon size={18} />
                </div>
                <div className="font-display font-semibold">{f.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{f.body}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
