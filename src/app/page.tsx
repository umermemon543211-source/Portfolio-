import About from "@/components/About";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Particles from "@/components/Particles";
import SmoothScroll from "@/components/SmoothScroll";
import Story from "@/components/Story";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Particles />
      <Header />
      {/* Order matters: scroll animations must mount from top to bottom. */}
      <main>
        <Story />
        <Work />
        <About />
        <Contact />
      </main>
      <Cursor />
    </>
  );
}
