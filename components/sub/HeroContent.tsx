import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import TextLink from "@/components/ui/TextLink";
import { profile } from "@/data/profile";

const HeroContent = () => {
  return (
    <div className="hero-content">
      <div className="hero-copy">
        <p className="hero-kicker">
          {profile.availability} · {profile.location} · Up to 20h/week during semester
        </p>
        <h1 className="hero-title">{profile.name}</h1>
        <p className="hero-role">Backend &amp; Full-Stack Software Engineer</p>
        <p className="hero-description">
          {profile.degree} student ({profile.semester.toLowerCase()}) at{" "}
          {profile.university}, Germany. Focused on backend development,
          full-stack applications, and secure software engineering.
        </p>
        <div className="hero-stack">
          <span className="eyebrow">Core stack</span>
          <span>React · TypeScript · Node.js · Python · SQL · Java · C · C++</span>
        </div>
        <div className="hero-actions">
          <ButtonLink href="#projects">View selected projects</ButtonLink>
          <ButtonLink href={profile.links.cvRequest} variant="secondary">
            Request CV by email
          </ButtonLink>
          <TextLink href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </TextLink>
          <TextLink href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </TextLink>
        </div>
      </div>

      <div className="hero-portrait">
        <Image
          src="/portfolio.png"
          alt={`Portrait of ${profile.name}`}
          height={650}
          width={650}
          loading="eager"
          sizes="(max-width: 767px) 128px, 224px"
        />
      </div>
    </div>
  );
};

export default HeroContent;