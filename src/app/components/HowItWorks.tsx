import { Smartphone, Search, Calendar, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "Download App",
    description: "Get started by downloading our app or visit our website",
    step: "01",
  },
  {
    icon: Search,
    title: "Choose Service",
    description:
      "Select from medicine delivery, consultation, lab tests, or emergency services",
    step: "02",
  },
  {
    icon: Calendar,
    title: "Book & Schedule",
    description: "Book your service and schedule at your convenience",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Get Care",
    description:
      "Receive quality healthcare service from verified professionals",
    step: "04",
  },
];

export function HowItWorks() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600">
            Getting healthcare has never been this easy. Follow these simple
            steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-teal-300 to-cyan-300 z-0" />
              )}

              {/* Step Card */}
              <div className="relative bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-teal-300 hover:shadow-lg transition-all duration-300 z-10">
                <div className="flex flex-col items-center text-center">
                  {/* Step Number */}
                  <div className="text-6xl font-bold text-teal-100 mb-4">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 -mt-12">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
