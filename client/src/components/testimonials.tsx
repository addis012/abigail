import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Meron Tadesse",
    role: "Office Manager",
    rating: 5,
    text: "ABIGAIL cleaned our office building and did an outstanding job. The team was professional, punctual, and thorough. Our workspace has never looked better!",
    initial: "M",
    delay: 0.1
  },
  {
    name: "Daniel Bekele",
    role: "Homeowner",
    rating: 5,
    text: "My couch looked hopeless before ABIGAIL's team worked on it. Now it looks brand new! Their attention to detail and use of quality products is impressive.",
    initial: "D",
    delay: 0.2
  },
  {
    name: "Sara Alemayehu",
    role: "Business Owner",
    rating: 5,
    text: "Reliable, affordable, and excellent results. ABIGAIL has been cleaning our warehouse for months and we couldn't be happier with their service.",
    initial: "S",
    delay: 0.3
  },
  {
    name: "Tsehay Worku",
    role: "Property Manager",
    rating: 5,
    text: "Fast response for emergency cleaning after a water damage incident. The team worked efficiently and restored our space quickly. Highly recommended!",
    initial: "T",
    delay: 0.4
  },
  {
    name: "Kidist Hailu",
    role: "Homeowner",
    rating: 5,
    text: "Professional carpet cleaning service that exceeded expectations. The stains I thought were permanent are completely gone. Amazing work!",
    initial: "K",
    delay: 0.5
  },
  {
    name: "Abebe Getachew",
    role: "Restaurant Owner",
    rating: 5,
    text: "The fumigation service was thorough and effective. Our pest problem was solved completely, and the team explained everything clearly.",
    initial: "A",
    delay: 0.6
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? "fill-current" : ""}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-light">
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
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Don't just take our word for it. Here's what our satisfied customers
            have to say about our services.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: testimonial.delay }}
              viewport={{ once: true }}
              className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center mb-6">
                <StarRating rating={testimonial.rating} />
                <span className="text-muted-foreground font-medium ml-4">
                  {testimonial.rating}.0
                </span>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.initial}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
