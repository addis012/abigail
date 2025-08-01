import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Award, Leaf, Users } from "lucide-react";

export default function About() {
  const [stats, setStats] = useState({ clients: 0, experience: 0, satisfaction: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  const animateCounters = () => {
    if (hasAnimated) return;
    setHasAnimated(true);

    const targets = { clients: 500, experience: 5, satisfaction: 99 };
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const increments = {
      clients: targets.clients / steps,
      experience: targets.experience / steps,
      satisfaction: targets.satisfaction / steps,
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step <= steps) {
        setStats({
          clients: Math.floor(increments.clients * step),
          experience: Math.floor(increments.experience * step),
          satisfaction: Math.floor(increments.satisfaction * step),
        });
      } else {
        setStats(targets);
        clearInterval(timer);
      }
    }, stepTime);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                About ABIGAIL Cleaning Services
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                With years of experience in the cleaning industry, ABIGAIL
                Cleaning Services has become Addis Ababa's trusted partner for
                professional cleaning solutions. We pride ourselves on
                delivering exceptional results with every service.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              onViewportEnter={animateCounters}
              className="grid sm:grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">
                  {stats.clients}+
                </div>
                <div className="text-muted-foreground font-medium">
                  Happy Clients
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">
                  {stats.experience}
                </div>
                <div className="text-muted-foreground font-medium">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">
                  {stats.satisfaction}%
                </div>
                <div className="text-muted-foreground font-medium">
                  Satisfaction
                </div>
              </div>
            </motion.div>

            {/* Values */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Award className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Quality Guarantee
                  </h3>
                  <p className="text-muted-foreground">
                    We stand behind our work with a 100% satisfaction guarantee
                    on every service we provide.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Leaf className="text-secondary text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Eco-Friendly Approach
                  </h3>
                  <p className="text-muted-foreground">
                    We use environmentally safe products and methods that
                    protect your family and the planet.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="text-accent text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Professional Team
                  </h3>
                  <p className="text-muted-foreground">
                    Our trained and insured cleaning professionals are committed
                    to exceeding your expectations.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="px-8"
              >
                <Users className="mr-3 h-5 w-5" />
                Work With Us
              </Button>
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500"
              alt="Professional cleaning team in action"
              className="rounded-xl shadow-lg w-full h-64 object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
              alt="Modern cleaning equipment and supplies"
              className="rounded-xl shadow-lg w-full h-40 object-cover mt-6"
            />

            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
              alt="Satisfied customer in clean environment"
              className="rounded-xl shadow-lg w-full h-40 object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500"
              alt="Before after cleaning transformation"
              className="rounded-xl shadow-lg w-full h-64 object-cover mt-6"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
