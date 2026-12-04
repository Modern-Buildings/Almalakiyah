import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Opportunities from "@/components/site/Opportunities";
import Process from "@/components/site/Process";
import About from "@/components/site/About";
import InstagramSection from "@/components/site/InstagramSection";
import Footer from "@/components/site/Footer";
import { getInstagramFeed } from "@/lib/instagram";

// Re-generate at most once an hour so new Instagram posts appear without a redeploy.
export const revalidate = 3600;

export default async function Home() {
  const feed = await getInstagramFeed(6);
  return (
    <main>
      <Hero />
      <Services />
      <Opportunities />
      <Process />
      <About />
      <InstagramSection feed={feed} />
      <Footer />
    </main>
  );
}
