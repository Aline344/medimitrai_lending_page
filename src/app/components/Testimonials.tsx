import { Star, Quote } from "lucide-react";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Working Professional",
    image: "SJ",
    rating: 5,
    text: "The 15-minute medicine delivery is a game-changer! I got my prescription filled and delivered during my lunch break. Absolutely incredible service.",
  },
  {
    name: "Michael Chen",
    role: "Parent",
    image: "MC",
    rating: 5,
    text: "Video consultation with pediatricians has made caring for my kids so much easier. The subscription plan saves me money and time. Highly recommend!",
  },
  {
    name: "Priya Sharma",
    role: "Senior Citizen",
    image: "PS",
    rating: 5,
    text: "The AI symptom checker helped me understand my condition before visiting the doctor. The emergency ambulance feature gives me peace of mind.",
  },
  {
    name: "David Rodriguez",
    role: "Fitness Enthusiast",
    image: "DR",
    rating: 5,
    text: "Lab test booking is so convenient! Home sample collection and quick digital reports make it easy to track my health regularly.",
  },
  {
    name: "Emily Watson",
    role: "Business Owner",
    image: "EW",
    rating: 5,
    text: "Finding and booking hospitals is now as easy as booking a hotel. The platform shows everything - facilities, ratings, and availability.",
  },
  {
    name: "Raj Patel",
    role: "Student",
    image: "RP",
    rating: 5,
    text: "As a student, the subscription-based doctor consultation is perfect for my budget. I can consult doctors anytime without worrying about costs.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Loved by Thousands
          </h2>
          <p className="text-lg text-gray-600">
            See what our users have to say about their healthcare experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 border-2 border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-teal-200 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
