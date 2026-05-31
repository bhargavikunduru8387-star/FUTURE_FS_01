import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/lib/theme";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Resume from "@/components/portfolio/Resume";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import BackToTop from "@/components/portfolio/BackToTop";
import Loader from "@/components/portfolio/Loader";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bhargavi Kunduru",
  jobTitle: "AI Product Builder, Software Engineer, AIML Student",
  description: "B.Tech CSE (AIML) student building intelligent products with AI and software engineering.",
  url: "/",
  sameAs: [
    "https://github.com/",
    "https://linkedin.com/",
    "https://leetcode.com/",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhargavi Kunduru — AI Product Builder & Software Engineer" },
      { name: "description", content: "Portfolio of Bhargavi Kunduru — B.Tech CSE (AIML) student building intelligent products with AI and software engineering." },
      { name: "keywords", content: "Bhargavi Kunduru, AI engineer, AIML, portfolio, React, software engineer, machine learning" },
      { property: "og:title", content: "Bhargavi Kunduru — AI Product Builder & Software Engineer" },
      { property: "og:description", content: "Portfolio showcasing AI, web, and product engineering projects." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personJsonLd) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <Loader />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Resume />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
