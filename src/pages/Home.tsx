import { Hero } from "@/components/Home/Hero";
import { Highlight } from "@/components/Home/Highlight";
import { PopularBowl } from "@/components/Home/PopularBowl";
import { Testimonials } from "@/components/Home/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <PopularBowl />
      <Highlight />
      <Testimonials />
    </>
  );
}

export default Home;
