import Container from "@/components/layout/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeading from "@/components/ui/SectionHeading";
import TextLink from "@/components/ui/TextLink";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <Container className="contact-content">
        <SectionHeading
          label="07 / Contact"
          title="Let’s talk about a working-student role"
          description={`${profile.availability}. ${profile.availabilityDetails}.`}
        />
        <div className="contact-actions">
          <ButtonLink href={`mailto:${profile.email}`} className="contact-primary">
            Email Morci
          </ButtonLink>
          <TextLink href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </TextLink>
          <TextLink href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </TextLink>
          <ButtonLink href={profile.links.cvRequest} variant="secondary">
            Request CV by email
          </ButtonLink>
        </div>
        <p className="contact-location">{profile.location}</p>
      </Container>
    </section>
  );
}
