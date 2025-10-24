// pages/index.js
import Head from "next/head";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// Exemple de profile par défaut
const defaultProfile = {
  name: "ANAGUE Yves San-nong",
  bio: "Développeur Full Stack.",
  photoUrl: "/placeholder/profile.png",
  cvUrl: "#",
};

export default function Home() {
  return (
    <>
      <Head>
        <title>{defaultProfile.name} — Portfolio</title>
        <meta
          name="description"
          content={`Portfolio de ${defaultProfile.name} — Développeur Full Stack`}
        />
        <meta
          name="keywords"
          content="portfolio, développeur, react, nextjs, node"
        />
        <meta property="og:title" content={`${defaultProfile.name} — Portfolio`} />
        <meta
          property="og:description"
          content={`Portfolio de ${defaultProfile.name} — Développeur Full Stack`}
        />
      </Head>

      <SiteHeader />
      <main className="pt-20">
        <HeroSection profile={defaultProfile} />
        <AboutSection profile={defaultProfile} />
        <SkillsSection skills={[]} />
        <ProjectsSection projects={[]} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
