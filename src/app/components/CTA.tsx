import { ArrowRight, Smartphone, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 via-teal-700 to-cyan-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Healthcare Experience?
            </h2>
            <p className="text-lg text-teal-100 mb-8 leading-relaxed">
              Join thousands of happy users who trust us for their healthcare
              needs. Download our app today and get access to all premium
              features.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-lg">
                  Free consultation for first-time users
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-lg">24/7 customer support</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-lg">Secure and private health data</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-lg">Money-back guarantee</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-teal-700 hover:bg-gray-100 px-8 py-6 text-lg rounded-lg">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-lg"
              >
                <Smartphone className="mr-2 w-5 h-5" />
                Download App
              </Button>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border-2 border-white/20">
              <div className="bg-gradient-to-br from-white to-teal-50 rounded-2xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-teal-600 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Medimitrai
                      </h3>
                      <p className="text-gray-600">
                        All-in-One Health Platform
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-teal-50 rounded-xl p-4 border-2 border-teal-100">
                      <div className="text-3xl font-bold text-teal-600">
                        4.9★
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        App Rating
                      </div>
                    </div>
                    <div className="bg-cyan-50 rounded-xl p-4 border-2 border-cyan-100">
                      <div className="text-3xl font-bold text-cyan-600">
                        50K+
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        Downloads
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                      "This app has completely changed how I manage my family's
                      health. Everything I need in one place!"
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        JD
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          John Doe
                        </div>
                        <div className="text-xs text-gray-600">
                          Verified User
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg font-semibold transform rotate-12">
              🎉 Free Trial
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
