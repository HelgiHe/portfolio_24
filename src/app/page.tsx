import { Hero } from "@/components/home/Hero";
import { IndependentWork } from "@/components/home/IndependentWork";
import { Intro } from "@/components/home/Intro";
import { MoreWork } from "@/components/home/MoreWork";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <SelectedWork />
        <IndependentWork />
        <MoreWork />
      </main>
      <Footer />
    </>
  );
}
