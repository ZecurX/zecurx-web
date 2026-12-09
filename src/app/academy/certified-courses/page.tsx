"use client";

import React, { useState, useEffect } from "react";
import CreativeNavBar from "@/components/landing/CreativeNavBar";
import Footer from "@/components/landing/Footer";
import CourseCard from "@/components/academy/CourseCard";
import { courses } from "@/lib/courses";

export default function CertifiedCoursesPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background flex flex-col font-sans text-foreground">
      <CreativeNavBar expanded={!scrolled} />
      <section className="flex-1 py-20 px-4 sm:px-6 lg:px-8 max-w-[1320px] mx-auto w-full">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Certification Courses
        </span>
        <h1 className="mt-3 text-3xl md:text-5xl font-manrope font-bold text-foreground">
          Certified Courses
        </h1>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
          Career-ready certification programs with live labs and guided practice.
        </p>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {courses.map((course, i) => (
            <CourseCard key={course.id} {...course} delay={i * 0.06} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
