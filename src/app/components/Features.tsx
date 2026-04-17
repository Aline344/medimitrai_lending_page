import {
  Package,
  Video,
  FlaskConical,
  Building2,
  Brain,
  Ambulance,
  Clock,
  Shield,
  Star,
} from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: Package,
    title: "15-Minute Medicine Delivery",
    description:
      "Get your prescribed medicines delivered to your doorstep in just 15 minutes. Fast, reliable, and available 24/7.",
    color: "bg-teal-100 text-teal-600",
    image:
      "https://images.unsplash.com/photo-1646392206581-2527b1cae5cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMHBoYXJtYWN5JTIwcGlsbHN8ZW58MXx8fHwxNzc2MjY2MDA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "Lightning Fast",
  },
  {
    icon: Video,
    title: "Doctor Video Consultation",
    description:
      "Connect with certified doctors via video call. Subscription-based plans for unlimited consultations and priority scheduling.",
    color: "bg-cyan-100 text-cyan-600",
    image:
      "https://images.unsplash.com/photo-1576669801945-7a346954da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwZG9jdG9yJTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc3NjI3Mjk1NHww&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "Subscription Available",
  },
  {
    icon: FlaskConical,
    title: "Lab Test Booking",
    description:
      "Book lab tests from certified labs near you. Home sample collection available with quick report delivery.",
    color: "bg-emerald-100 text-emerald-600",
    image:
      "https://images.unsplash.com/photo-1581594549595-35f6edc7b762?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeSUyMHRlc3QlMjB0dWJlc3xlbnwxfHx8fDE3NzYzNDcxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "Home Collection",
  },
  {
    icon: Building2,
    title: "Hospital Search & Booking",
    description:
      "Find and book hospitals just like booking a hotel. Compare facilities, read reviews, and reserve beds instantly.",
    color: "bg-sky-100 text-sky-600",
    image:
      "https://images.unsplash.com/photo-1769147555720-71fc71bfc216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NjMxMzUyOXww&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "Easy Booking",
  },
  {
    icon: Brain,
    title: "AI Symptom Checker",
    description:
      "Advanced AI-powered dashboard to check your symptoms and get preliminary health insights before consulting a doctor.",
    color: "bg-violet-100 text-violet-600",
    image:
      "https://images.unsplash.com/photo-1674544362969-a4269ef0ea69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neSUyMGhlYWx0aHxlbnwxfHx8fDE3NzYzNTA0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "AI Powered",
  },
  {
    icon: Ambulance,
    title: "Emergency Ambulance SOS",
    description:
      "One-tap emergency ambulance service with real-time tracking. Get help when you need it most, available 24/7.",
    color: "bg-rose-100 text-rose-600",
    image:
      "https://images.unsplash.com/photo-1603561093485-1b3a25b2731a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBlbWVyZ2VuY3klMjB2ZWhpY2xlfGVufDF8fHx8MTc3NjM1MDQ1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    highlight: "Life Saving",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need for Better Health
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive healthcare solutions designed to make your life easier
            and healthier
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-2 border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-900">
                    {feature.highlight}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.color} mb-4`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                <button className="mt-4 text-teal-600 font-semibold hover:text-teal-700 flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <span className="text-xl">→</span>
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl text-white">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6" />
              <span className="font-semibold">24/7 Available</span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6" />
              <span className="font-semibold">100% Secure</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6" />
              <span className="font-semibold">Trusted by 50K+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
