import React, { useState } from "react";
import { CgCPlusPlus } from "react-icons/cg";
import { DiJavascript1, DiReact, DiNodejs, DiMongodb, DiPython, DiGit, DiJava } from "react-icons/di";
import {
  SiRedis,
  SiPostgresql,
  SiMysql,
  SiAmazondynamodb,
  SiTypescript,
  SiDocker,
  SiKubernetes,
  SiGraphql,
  SiApachekafka,
  SiNestjs,
  SiExpress,
  SiSpring,
  SiAngular,
  SiDjango,
  SiFlask,
  SiJest,
  SiHelm,
  SiAmazonaws,
  SiTerraform,
  SiGithubactions,
  SiJenkins,
  SiPrometheus,
  SiGrafana,
  SiPostman,
  SiJira,
  SiVisualstudiocode,
} from "react-icons/si";

const SKILLS = [
  { label: "Python", Icon: DiPython, group: "Languages" },
  { label: "JavaScript", Icon: DiJavascript1, group: "Languages" },
  { label: "TypeScript", Icon: SiTypescript, group: "Languages" },
  { label: "Java", Icon: DiJava, group: "Languages" },
  { label: "C++", Icon: CgCPlusPlus, group: "Languages" },

  { label: "Node.js", Icon: DiNodejs, group: "Backend" },
  { label: "NestJS", Icon: SiNestjs, group: "Backend" },
  { label: "Express.js", Icon: SiExpress, group: "Backend" },
  { label: "Spring Boot", Icon: SiSpring, group: "Backend" },
  { label: "Django", Icon: SiDjango, group: "Backend" },
  { label: "Flask", Icon: SiFlask, group: "Backend" },
  { label: "GraphQL", Icon: SiGraphql, group: "Backend" },
  { label: "Kafka", Icon: SiApachekafka, group: "Backend" },

  { label: "React", Icon: DiReact, group: "Frontend" },
  { label: "Angular", Icon: SiAngular, group: "Frontend" },

  { label: "MongoDB", Icon: DiMongodb, group: "Data" },
  { label: "PostgreSQL", Icon: SiPostgresql, group: "Data" },
  { label: "MySQL", Icon: SiMysql, group: "Data" },
  { label: "DynamoDB", Icon: SiAmazondynamodb, group: "Data" },
  { label: "Redis", Icon: SiRedis, group: "Data" },

  { label: "AWS", Icon: SiAmazonaws, group: "Cloud & DevOps" },
  { label: "Docker", Icon: SiDocker, group: "Cloud & DevOps" },
  { label: "Kubernetes", Icon: SiKubernetes, group: "Cloud & DevOps" },
  { label: "Helm", Icon: SiHelm, group: "Cloud & DevOps" },
  { label: "Terraform", Icon: SiTerraform, group: "Cloud & DevOps" },
  { label: "GitHub Actions", Icon: SiGithubactions, group: "Cloud & DevOps" },
  { label: "Jenkins", Icon: SiJenkins, group: "Cloud & DevOps" },
  { label: "Prometheus", Icon: SiPrometheus, group: "Cloud & DevOps" },
  { label: "Grafana", Icon: SiGrafana, group: "Cloud & DevOps" },

  { label: "Git", Icon: DiGit, group: "Tooling" },
  { label: "Jest", Icon: SiJest, group: "Tooling" },
  { label: "Postman", Icon: SiPostman, group: "Tooling" },
  { label: "Jira", Icon: SiJira, group: "Tooling" },
  { label: "VS Code", Icon: SiVisualstudiocode, group: "Tooling" },
];

const GROUPS = ["All", "Languages", "Backend", "Frontend", "Data", "Cloud & DevOps", "Tooling"];

function Skills() {
  const [group, setGroup] = useState("All");
  const visible = group === "All" ? SKILLS : SKILLS.filter((skill) => skill.group === group);

  return (
    <div className="skills">
      <div className="skills-head">
        <h3 className="block-title">Skills and tools</h3>
        <div className="filter" role="group" aria-label="Filter skills by category">
          {GROUPS.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter-chip${group === name ? " is-active" : ""}`}
              onClick={() => setGroup(name)}
              aria-pressed={group === name}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <ul className="skill-grid" key={group}>
        {visible.map(({ label, Icon }) => (
          <li className="skill" key={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
