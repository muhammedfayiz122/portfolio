import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiSharp,
  SiFastapi,
  SiDjango,
  SiRedis,
  SiCelery,
  SiPostgresql,
  SiDocker,
  SiGithubactions,
  SiStreamlit,
  SiOpencv,
  SiScikitlearn,
  SiLangchain,
} from "react-icons/si";
import {
  FaJava,
  FaDatabase,
  FaBrain,
  FaRobot,
  FaCogs,
  FaCloud,
} from "react-icons/fa";
import { IconType } from "react-icons";

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "C#", icon: SiSharp },
    ],
  },
  {
    title: "AI / ML",
    skills: [
      { name: "LangGraph", icon: FaBrain },
      { name: "Autogen", icon: FaRobot },
      { name: "LangChain", icon: SiLangchain },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "OpenCV", icon: SiOpencv },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Django", icon: SiDjango },
      { name: "Celery", icon: SiCelery },
      { name: "Redis", icon: SiRedis },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Azure", icon: FaCloud },
      { name: "Docker", icon: SiDocker },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Container Apps", icon: FaCloud },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Azure Doc Intelligence", icon: FaCogs },
      { name: "Blob Storage", icon: FaDatabase },
      { name: "Streamlit", icon: SiStreamlit },
    ],
  },
];
