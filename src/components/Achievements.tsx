import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Star, Target, Sparkles, Code2 } from "lucide-react";

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Award,
      category: "Professional Membership",
      title: "IEEE Student Member",
      description: "Active member of IEEE (Institute of Electrical and Electronics Engineers), the world's largest technical professional organization advancing technology for humanity",
      date: "2023 - Present",
      highlights: [
        "Access to cutting-edge research publications",
        "Networking with global tech professionals",
        "Participation in IEEE conferences and workshops",
      ],
      color: "accent",
    },
    {
      icon: Trophy,
      category: "Academic Excellence",
      title: "AI/ML Specialization Scholar",
      description: "Pursuing B.Tech in Computer Science with AI/ML specialization at Bennett University, demonstrating strong academic performance in advanced AI coursework",
      date: "2022 - Present",
      highlights: ["Core: DSA, OOP, DBMS", "Advanced: Generative AI, Transformers", "Research: Vision Transformers, GPT-2 Integration"],
      color: "primary",
    },
    {
      icon: Award,
      category: "Professional Certifications",
      title: "7 Industry-Recognized Certifications",
      description: "Completed comprehensive certification programs from AWS, Google Cloud, IBM, and Edge Impulse covering Generative AI, Machine Learning, and Computer Vision",
      date: "2023 - 2024",
      highlights: [
        "AWS - Generative AI with LLMs",
        "Google Cloud - Intro to Generative AI",
        "IBM - Machine Learning & EDA",
        "Edge Impulse - CV with Embedded ML",
      ],
      color: "accent",
    },
    {
      icon: Code2,
      category: "Research & Development",
      title: "Vision-GPT2 Hybrid Model",
      description: "Developed advanced image captioning system combining Vision Transformer and GPT-2, achieving BLEU-4 score of 0.32 and ROUGE-L of 0.54",
      date: "2024",
      highlights: [
        "Custom cross-attention mechanisms",
        "End-to-end training pipelines",
        "State-of-the-art performance metrics",
      ],
      color: "primary",
    },
    {
      icon: Target,
      category: "Full-Stack Development",
      title: "Smart Chief AI Application",
      description: "Independently designed and developed AI-powered recipe and nutrition application with real-time API integration and interactive data visualizations",
      date: "2024",
      highlights: [
        "React.js + Edamam APIs integration",
        "Real-time nutritional analysis",
        "Chart.js data visualization",
      ],
      color: "accent",
    },
    {
      icon: Sparkles,
      category: "Technical Expertise",
      title: "Multi-Domain AI Proficiency",
      description: "Demonstrated expertise across Generative AI, Deep Learning, NLP, and Computer Vision with hands-on projects and research",
      date: "2022 - Present",
      highlights: [
        "PyTorch, TensorFlow, Keras mastery",
        "Transformers & Hugging Face",
        "Full-stack development capabilities",
      ],
      color: "primary",
    },
    {
      icon: Star,
      category: "Community & Growth",
      title: "Continuous Learning Advocate",
      description: "Active in AI research reading, public speaking, and tackling programming challenges to stay at the forefront of AI innovation",
      date: "Ongoing",
      highlights: [
        "AI research and technical publications",
        "Public speaking engagements",
        "Open-source contributions",
      ],
      color: "accent",
    },
  ];

  return (
    <section id="achievements" ref={ref} className="border-b border-border py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-10 max-w-3xl sm:mb-14">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-xs font-semibold uppercase text-primary"
            >
              Milestones & Recognition
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="mt-3 text-3xl font-semibold sm:text-4xl"
            >
              Achievements & Awards
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base"
            >
              Recognitions and accomplishments that showcase my dedication to AI innovation and excellence
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-0 border-y border-border lg:grid-cols-2 lg:gap-x-10">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  delay: 0.5 + idx * 0.1,
                  type: "spring",
                  stiffness: 100 
                }}
              >
                <Card className="group relative h-full overflow-hidden rounded-none border-x-0 border-t-0 border-border bg-transparent p-5 shadow-none transition-colors duration-300 hover:bg-card/70 sm:p-7 lg:even:border-l">
                  <motion.div
                    className="absolute inset-y-0 left-0 w-px bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    initial={false}
                  />
                  <div className="flex items-start gap-4 mb-4 relative z-10">
                    <motion.div
                      className="border border-border bg-secondary p-3 text-primary transition-colors group-hover:border-primary/40"
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    >
                      <achievement.icon className="h-6 w-6 text-primary-foreground" />
                    </motion.div>
                    <div className="flex-1">
                      <Badge
                        variant="secondary"
                        className={`mb-3 ${
                          achievement.color === "accent"
                            ? "bg-accent/10 text-accent border-accent/20"
                            : "bg-primary/10 text-primary border-primary/20"
                        } border`}
                      >
                        {achievement.category}
                      </Badge>
                      <motion.h3 
                        className="text-xl font-bold mb-2 group-hover:text-primary transition-colors"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {achievement.title}
                      </motion.h3>
                    </div>
                  </div>

                  <motion.p 
                    className="text-sm text-muted-foreground mb-4 leading-relaxed relative z-10 group-hover:text-foreground transition-colors duration-300"
                  >
                    {achievement.description}
                  </motion.p>

                  <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground relative z-10">
                    <motion.div 
                    className="h-1 w-1 bg-primary"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    {achievement.date}
                  </div>

                  <div className="space-y-2 relative z-10">
                    {achievement.highlights.map((highlight, highlightIdx) => (
                      <motion.div
                        key={highlightIdx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.7 + idx * 0.1 + highlightIdx * 0.05 }}
                        className="flex items-start gap-2 group/item"
                        whileHover={{ x: 5 }}
                      >
                        <motion.div 
                          className="h-1 w-1 rounded-full bg-accent mt-2 flex-shrink-0"
                          whileHover={{ scale: 2 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        />
                        <p className="text-xs text-muted-foreground leading-relaxed group-hover/item:text-foreground transition-colors">{highlight}</p>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
