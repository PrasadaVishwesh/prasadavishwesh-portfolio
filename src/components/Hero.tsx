import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileDown } from "lucide-react";
import profileImage from "@/assets/prasada-profile.jpg";
import { Button } from "@/components/ui/button";

const revealEase = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const reveal = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: revealEase } },
  };

  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="container mx-auto grid min-h-[calc(100svh-6.5rem)] max-w-6xl grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-7 px-4 py-10 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] sm:gap-x-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:px-8 lg:py-20">
        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: revealEase }}
          className="relative order-1 col-start-2 row-span-2 mx-auto w-full max-w-[120px] sm:max-w-[170px] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-w-sm"
        >
          <div className="relative border border-border bg-card/60 p-1.5 sm:p-2">
            <img src={profileImage} alt="Prasada Vishwesh wearing blue-framed glasses and a light-blue shirt" className="aspect-[4/5] w-full object-cover object-[center_30%]" />
            <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-3 w-3 border-2 border-background bg-primary" />
          </div>
          <figcaption className="mt-2 hidden items-center justify-between border-t border-border pt-2 text-xs text-muted-foreground sm:flex">
            <span>Prasada Vishwesh</span><span>AI / ML · 2026</span>
          </figcaption>
        </motion.figure>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="order-2 col-start-1 row-start-1 min-w-0 lg:row-start-1"
        >
          <motion.p variants={reveal} className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase text-primary sm:mb-5 sm:text-xs">
            <span className="h-px w-5 bg-primary sm:w-7" /> Jatangi Y D M V <span className="text-muted-foreground">/ AI Engineer</span>
          </motion.p>
          <motion.h1 variants={reveal} aria-label="Jatangi Y D M V Prasada Vishwesh" className="text-3xl font-semibold leading-[1.04] text-foreground sm:text-5xl lg:text-7xl">
            <span className="block">Prasada</span>
            <span className="block text-primary">Vishwesh<span className="text-foreground">.</span></span>
          </motion.h1>
          <motion.p variants={reveal} className="mt-3 max-w-xl text-xs leading-5 text-muted-foreground sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
            I build practical AI products with generative models, computer vision, and thoughtful engineering.
          </motion.p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{ visible: { transition: { delayChildren: 0.2, staggerChildren: 0.1 } } }}
          className="order-3 col-span-2 row-start-3 lg:col-span-1 lg:col-start-1 lg:row-start-2"
        >
          <motion.div variants={reveal} className="flex flex-wrap gap-2.5 sm:gap-3">
            <Button asChild size="lg" variant="hero"><a href="#projects">View projects <ArrowDown className="h-4 w-4" /></a></Button>
            <Button asChild variant="outline" size="lg"><a href="/resume/PrasadaVishwesh_SDE.pdf" download="PrasadaVishwesh_SDE.pdf">Download resume <FileDown className="h-4 w-4" /></a></Button>
          </motion.div>
          <motion.div variants={reveal} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground sm:mt-8 sm:gap-x-6 sm:pt-5 sm:text-sm">
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 bg-primary" /> Open to opportunities</span>
            <span>B.Tech · AI &amp; ML</span>
            <a className="inline-flex items-center gap-1 hover:text-foreground" href="https://github.com/PrasadaVishwesh" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;