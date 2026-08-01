import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Education } from "@/components/portfolio/Education";
import { Certifications } from "@/components/portfolio/Certifications";
import { Profiles } from "@/components/portfolio/Profiles";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CommandMenu } from "@/components/portfolio/CommandMenu";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Md Shabaz Ansari — Software Engineer & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Md Shabaz Ansari, a B.Tech ECE graduate and full-stack developer building MERN apps, REST APIs, and IoT projects from Kolkata, India.",
      },
      { property: "og:title", content: "Md Shabaz Ansari — Software Engineer" },
      {
        property: "og:description",
        content:
          "Full-stack developer specializing in React, Node.js, Express, MongoDB, and problem solving with C++.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Md Shabaz Ansari — Software Engineer" },
      {
        name: "twitter:description",
        content:
          "React · Node.js · MongoDB · C++ · Building fast, elegant full-stack products.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Md Shabaz Ansari",
          jobTitle: "Software Engineer",
          email: "mailto:mdshabazansari835@gmail.com",
          telephone: "+91 6296150726",
          address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
          sameAs: [
            "https://github.com/ShabazAnsari",
            "https://in.linkedin.com/in/shabaz-ansari-94603a208",
            "https://leetcode.com/u/SHABAZANSARI",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-dvh">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Education />
      <Certifications />
      <Profiles />
      <Contact />
      <Footer />
      <CommandMenu />
      <Toaster richColors position="top-right" />
    </main>
  );
}
