import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Home, 
  Building, 
  Sofa, 
  Warehouse, 
  Settings, 
  BadgeRussianRuble,
  Bug,
  AlertTriangle,
  ArrowRight,
  Calendar,
  Phone
} from "lucide-react";

const services = [
  {
    id: "house",
    title: "House Cleaning",
    description: "Complete residential cleaning services for your home, ensuring every corner is spotless and fresh.",
    icon: Home,
    color: "bg-primary",
    delay: 0.1
  },
  {
    id: "office",
    title: "Office Cleaning",
    description: "Professional commercial cleaning for offices, ensuring a productive and healthy work environment.",
    icon: Building,
    color: "bg-secondary",
    delay: 0.2
  },
  {
    id: "couch",
    title: "Couch Cleaning",
    description: "Deep cleaning and sanitization of sofas, chairs, and upholstery using advanced techniques.",
    icon: Sofa,
    color: "bg-accent",
    delay: 0.3
  },
  {
    id: "warehouse",
    title: "Warehouse Cleaning",
    description: "Industrial cleaning services for warehouses and large commercial spaces with professional equipment.",
    icon: Warehouse,
    color: "bg-purple-500",
    delay: 0.4
  },
  {
    id: "roto",
    title: "Roto Cleaning",
    description: "Specialized rotary cleaning services for deep sanitation and maintenance of various surfaces.",
    icon: Settings,
    color: "bg-orange-500",
    delay: 0.5
  },
  {
    id: "carpet",
    title: "Carpet Cleaning", 
    description: "Professional carpet cleaning and stain removal services using eco-friendly products and methods.",
    icon: BadgeRussianRuble,
    color: "bg-red-500",
    delay: 0.6
  },
  {
    id: "fumigation",
    title: "Fumigation",
    description: "Safe and effective pest control and fumigation services for homes and commercial properties.",
    icon: Bug,
    color: "bg-pink-500",
    delay: 0.7
  },
  {
    id: "emergency",
    title: "Emergency Cleaning",
    description: "24/7 emergency cleaning services for unexpected situations and urgent cleaning needs.",
    icon: AlertTriangle,
    color: "bg-yellow-500",
    delay: 0.8
  }
];

export default function Services() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Professional Services
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From residential cleaning to commercial maintenance, we offer
            comprehensive cleaning solutions tailored to your specific needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: service.delay }}
                viewport={{ once: true }}
                className="service-card bg-light rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="text-white text-2xl" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <Button
                  variant="ghost"
                  className="text-primary font-semibold hover:text-blue-700 p-0"
                >
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Need a Custom Cleaning Solution?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Contact us for personalized cleaning packages tailored to your
              specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollToSection("contact")}
                className="bg-white text-primary hover:bg-gray-100"
              >
                Get Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-2 border-white text-white hover:bg-white hover:text-primary"
              >
                <a href="tel:+251977674057">Call Now</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
