import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export default function EducationLanguages() {
  return (
    <section className="section background-section" aria-label="Education and languages">
      <Container className="background-grid">
        <section id="education" aria-labelledby="education-heading">
          <SectionHeading
            label="04 / Education"
            title="Education"
            id="education-heading"
          />
          <div className="education-list">
            {profile.education.map((edu) => (
              <article className="education-card" key={edu.degree}>
                <div className="education-card__header">
                  <p className="eyebrow">
                    {edu.semester ? "Current studies" : "Previous education"}
                  </p>
                  <p className="education-card__year">{edu.year}</p>
                </div>
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
                {edu.semester && (
                  <p className="education-meta">{edu.semester}</p>
                )}
                <p className="education-meta">{edu.location}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="languages" aria-labelledby="languages-heading">
          <SectionHeading
            label="05 / Languages"
            title="Languages"
            id="languages-heading"
          />
          <dl className="language-list">
            {profile.languages.map((language) => (
              <div className="language-row" key={language.name}>
                <dt>{language.name}</dt>
                <dd>{language.level}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </section>
  );
}
