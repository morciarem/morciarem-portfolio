import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export default function Introduction() {
  return (
    <section className="section intro-section" id="introduction">
      <Container className="intro-layout">
        <SectionHeading label="01 / Introduction" title="A clear engineering focus" />
        <div className="intro-details">
          <p className="intro-location">{profile.location}</p>
          <p className="intro-education">
            {profile.degree} · {profile.semester}
            <br />
            {profile.university}
          </p>
          <p className="intro-copy">
            I am looking for a Werkstudent Softwareentwicklung or Cybersecurity role where I can
            contribute to backend and full-stack development while continuing
            my Computer Science studies.
          </p>
        </div>
      </Container>
    </section>
  );
}
