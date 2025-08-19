// pages/index.jsx
import React from "react";
import Nav from "@components/Nav";
import Link from "next/link";

const Homepage = () => {
  const features = [
    {
      title: "8AM Verified Alerts",
      description:
        "Daily push notifications or SMS with court status delivered to subscribed lawyers before daily commute.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Live Status Board",
      description:
        "Real-time court updates posted by clerks, viewable by lawyers like a live bulletin board.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Calendar Sync",
      description:
        "Automatically sync court session updates to your Google Calendar, reducing manual entry.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Telegram Bot",
      description:
        "Command-based interface to get court status with emoji and time via Telegram.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      ),
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Sign Up",
      description: "Create your lawyer account",
    },
    {
      number: "2",
      title: "Choose Courts",
      description: "Select courts you practice at",
    },
    {
      number: "3",
      title: "Get Notified",
      description: "Receive daily updates at 8AM",
    },
    {
      number: "4",
      title: "Stay Updated",
      description: "Check live status anytime",
    },
  ];

  return (
    <div className="min-h-screen bg-court-darkest text-white">
      <Nav />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-court-darkest to-court-base">
        <div className="container mx-auto px-6 py-24 md:py-32 text-center">
          <h1 className="text-5xl md:text-6xl font-bold max-w-3xl mx-auto leading-tight">
            Know Your Court Session Before You Go
          </h1>
          <p className="text-lg md:text-xl text-court-light max-w-2xl mx-auto mt-6 mb-10">
            Daily verified court status updates delivered at 8AM so you never
            waste time commuting to adjourned courts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link href={"/login"}>
              <button className="bg-court-base hover:bg-court-dark text-white font-bold rounded-full px-8 py-3 transition-colors duration-300">
                Get Started Today
              </button>
            </Link>
            <a
              href="#"
              className="text-court-light hover:text-white hover:underline transition-colors"
            >
              Watch Demo Video
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-court-darker">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Simplify Your Court Practice
            </h2>
            <p className="text-court-light max-w-2xl mx-auto">
              Powerful features designed specifically for Nigerian legal
              professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-court-muted rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-court-base mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-base text-court-light">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-court-dark">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How CourtCalendar Works</h2>
            <p className="text-court-light max-w-2xl mx-auto">
              Get verified court status updates in just 4 simple steps
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center mb-12 md:mb-0 relative w-full md:w-auto"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-court-base flex items-center justify-center text-white text-xl font-bold mb-4 z-10">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-court-light text-center max-w-[150px]">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-1/2 h-1 bg-court-base">
                    <div className="absolute top-1/2 right-0 w-4 h-4 border-t-2 border-r-2 border-court-base transform -translate-y-1/2 rotate-45"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-court-darkest py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to streamline your court practice?
          </h2>
          <p className="text-court-light max-w-2xl mx-auto mb-8">
            Join thousands of Nigerian lawyers saving time and reducing stress
            with CourtCalendar.ng
          </p>
          <button className="bg-court-base hover:bg-court-dark text-white font-bold rounded-full px-8 py-3 transition-colors duration-300">
            Create Free Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-court-darker text-court-light py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <div className="text-white font-bold text-xl mb-2">
                CourtCalendar<span className="text-court-base">.ng</span>
              </div>
              <p className="max-w-xs">
                Verified court status updates for Nigerian legal professionals.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
              <div>
                <h4 className="text-white font-bold mb-3">Product</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Download
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3">Company</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Careers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3">Support</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3">Legal</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Terms
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white hover:underline">
                      Cookies
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-court-muted mt-12 pt-8 text-center text-sm">
            <p>
              © {new Date().getFullYear()} CourtCalendar.ng. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
