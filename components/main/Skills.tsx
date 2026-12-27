import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";
import { profile } from "@/data/profile";

const Skills = () => {
  return (
    <section className="section" id="skills">
      <Container>
        <SectionHeading
          label="03 / Technical skills"
          title="Tools and technologies"
          description="Grouped by area; no proficiency ratings or unsupported claims."
        />
        <div className="skill-groups">
          {profile.skillGroups.map((group) => (
            <section className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <TechTag>{skill}</TechTag>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;