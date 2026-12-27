import HeroContent from "../sub/HeroContent";
import Container from "@/components/layout/Container";

const Hero = () => {
  return (
    <section className="section hero-section-wrapper" id="home" aria-label="Introduction">
      <Container className="hero-section">
        <HeroContent />
      </Container>
    </section>
  );
};

export default Hero;