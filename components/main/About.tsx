import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <Container className="about-layout">
        <SectionHeading label="06 / About" title="Backend-minded, full-stack capable" />
        <div className="about-copy">
          <p>{profile.introduction}</p>
          <p>
            My project work includes Python API development, a business
            management platform, and security testing in isolated labs.
          </p>
        </div>
      </Container>
    </section>
  );
}
