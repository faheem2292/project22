"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-extrabold text-blue-600">EduPro</h1>
          <nav className="space-x-6">
            <a href="#" className="hover:text-blue-600">Home</a>
            <a href="#" className="hover:text-blue-600">Courses</a>
            <a href="#" className="hover:text-blue-600">About</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 pt-32 pb-20 bg-gradient-to-r from-blue-50 to-blue-100">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-700">
          Learn New Skills Anytime, Anywhere
        </h2>
        <p className="max-w-2xl text-lg text-gray-600 mb-8">
          Join thousands of students around the world already learning with EduPro.  
          Build your career with expert-led online courses.
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            Browse Courses
          </button>
          <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 py-16">
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
          <p className="text-gray-600">
            Learn from professionals with real-world experience.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
          <p className="text-gray-600">
            Study at your own pace, anytime and anywhere.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Certifications</h3>
          <p className="text-gray-600">
            Earn certificates to boost your professional profile.
          </p>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Popular Courses</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://picsum.photos/400/250?random=10"
                alt="Course"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Web Development Bootcamp</h3>
                <p className="text-gray-600 mb-4">
                  Learn full-stack web development from scratch.
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Enroll Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://picsum.photos/400/250?random=11"
                alt="Course"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Digital Marketing Mastery</h3>
                <p className="text-gray-600 mb-4">
                  Master SEO, social media, and content marketing.
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Enroll Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition">
              <img
                src="https://picsum.photos/400/250?random=12"
                alt="Course"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Graphic Design Basics</h3>
                <p className="text-gray-600 mb-4">
                  Learn design principles and popular tools.
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Students Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 mb-4">
              “EduPro helped me switch careers into tech. The instructors were
              amazing, and I got hired within 3 months of completing the
              program.”
            </p>
            <h4 className="font-semibold">- Sarah Johnson</h4>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <p className="text-gray-600 mb-4">
              “The flexible learning style allowed me to study while working
              full-time. Highly recommend EduPro to anyone serious about growth.”
            </p>
            <h4 className="font-semibold">- David Lee</h4>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p>© 2025 EduPro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
