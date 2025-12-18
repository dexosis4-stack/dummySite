import BespokeGifting from "./components/BeSpokeGifting";
import FinalCTA from "./components/CTA";
import Hero from "./components/Hero";
import InstagramProof from "./components/InstagramProof";
import Navbar from "./components/Navbar";
import Philosophy from "./components/Philosophy";
import SignatureCollections from "./components/SignatureCollections";
import Testimonials from "./components/Testimonials";


export default function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Philosophy/>
      <SignatureCollections/>
      <BespokeGifting/>
      <Testimonials/>
      <InstagramProof/>
      <FinalCTA/>
    </>
  );
}
