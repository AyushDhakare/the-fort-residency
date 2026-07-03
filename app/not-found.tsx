import { Button } from "@/components/ui";
import { HomeIcon } from "lucide-react";

export const metadata = {
  title: "Page Not Found - The Fort Residency",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-white px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-6xl sm:text-8xl font-black text-amber-600 mb-4">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has
            been moved. Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" variant="primary" size="lg">
            <HomeIcon className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
          <Button href="/#contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
              Need help? Contact us at{" "}
              <a
                href="tel:+918796092288"
                className="text-amber-600 hover:text-amber-700 font-semibold"
              >
                +91 8796092288
              </a>
            </p>
        </div>
      </div>
    </div>
  );
}
