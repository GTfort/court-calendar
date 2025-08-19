"use client";
import React, { useState } from "react";
import Link from "next/link";

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "lawyer",
    termsAccepted: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.termsAccepted)
      newErrors.termsAccepted = "You must accept the terms";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, you would handle signup here
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-court-darkest to-court-darker flex flex-col">
      {/* Navbar */}
      <nav className="bg-court-darkest py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="text-white font-bold text-xl">
            CourtCalendar<span className="text-court-base">.ng</span>
          </Link>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-court-light">Already have an account?</span>
            <Link href="/login" className="text-court-base hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-court-muted rounded-2xl p-8 shadow-xl">
          <div>
            <div className="mx-auto h-16 w-16 rounded-full bg-court-base flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
              Create your account
            </h2>
            <p className="mt-2 text-center text-sm text-court-light">
              Join thousands of legal professionals using CourtCalendar
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="name" className="sr-only">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={`appearance-none rounded-t-lg relative block w-full px-4 py-3 bg-court-dark border ${
                    errors.name ? "border-red-500" : "border-court-base"
                  } placeholder-court-light text-white focus:outline-none focus:ring-court-base focus:border-court-base focus:z-10 sm:text-sm`}
                  placeholder="Full Name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`appearance-none relative block w-full px-4 py-3 bg-court-dark border ${
                    errors.email
                      ? "border-t-red-500 border-red-500"
                      : "border-t-0 border-court-base"
                  } placeholder-court-light text-white focus:outline-none focus:ring-court-base focus:border-court-base focus:z-10 sm:text-sm`}
                  placeholder="Email address"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`appearance-none relative block w-full px-4 py-3 bg-court-dark border ${
                    errors.password
                      ? "border-t-red-500 border-red-500"
                      : "border-t-0 border-court-base"
                  } placeholder-court-light text-white focus:outline-none focus:ring-court-base focus:border-court-base focus:z-10 sm:text-sm`}
                  placeholder="Password (min 8 characters)"
                />
                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                )}
              </div>
              <div>
                <label htmlFor="confirmPassword" className="sr-only">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`appearance-none rounded-b-lg relative block w-full px-4 py-3 bg-court-dark border ${
                    errors.confirmPassword
                      ? "border-t-red-500 border-red-500"
                      : "border-t-0 border-court-base"
                  } placeholder-court-light text-white focus:outline-none focus:ring-court-base focus:border-court-base focus:z-10 sm:text-sm`}
                  placeholder="Confirm Password"
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-court-light mb-2">
                I am a:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input
                    type="radio"
                    id="lawyer"
                    name="userType"
                    value="lawyer"
                    checked={formData.userType === "lawyer"}
                    onChange={handleChange}
                    className="hidden peer"
                  />
                  <label
                    htmlFor="lawyer"
                    className={`block text-center py-2 px-4 rounded-lg cursor-pointer ${
                      formData.userType === "lawyer"
                        ? "bg-court-base text-white"
                        : "bg-court-dark text-court-light hover:bg-court-dark/50"
                    } transition-colors`}
                  >
                    Lawyer
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="clerk"
                    name="userType"
                    value="clerk"
                    checked={formData.userType === "clerk"}
                    onChange={handleChange}
                    className="hidden peer"
                  />
                  <label
                    htmlFor="clerk"
                    className={`block text-center py-2 px-4 rounded-lg cursor-pointer ${
                      formData.userType === "clerk"
                        ? "bg-court-base text-white"
                        : "bg-court-dark text-court-light hover:bg-court-dark/50"
                    } transition-colors`}
                  >
                    Court Clerk
                  </label>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="termsAccepted"
                  type="checkbox"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className="focus:ring-court-base h-4 w-4 text-court-base border-court-light rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-court-light">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="font-medium text-court-base hover:underline"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="font-medium text-court-base hover:underline"
                  >
                    Privacy Policy
                  </a>
                </label>
                {errors.termsAccepted && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.termsAccepted}
                  </p>
                )}
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-full ${
                  isLoading
                    ? "bg-court-dark"
                    : "bg-court-base hover:bg-court-dark"
                } text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-court-base transition-colors`}
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-court-dark"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-court-muted text-court-light">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div>
                <a
                  href="#"
                  className="w-full inline-flex justify-center py-2 px-4 border border-court-dark rounded-md shadow-sm bg-court-dark text-sm font-medium text-court-light hover:bg-court-base/20 transition-colors"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
                  </svg>
                </a>
              </div>
              <div>
                <a
                  href="#"
                  className="w-full inline-flex justify-center py-2 px-4 border border-court-dark rounded-md shadow-sm bg-court-dark text-sm font-medium text-court-light hover:bg-court-base/20 transition-colors"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center md:hidden">
            <p className="text-sm text-court-light">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-court-base hover:text-court-light"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-court-darker text-court-light py-6">
        <div className="container mx-auto px-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} CourtCalendar.ng. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SignupPage;
