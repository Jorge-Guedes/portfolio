import { motion } from "framer-motion";
import {
  SiReact,
  SiVuedotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiGit,
  SiDocker,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { FaJava } from "react-icons/fa";
import { useLanguageData } from "../hooks/useLanguageData";

const skillIcons = {
  React: SiReact,
  Vue: SiVuedotjs,
  "React Native": TbBrandReactNative,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  Python: SiPython,
  FastAPI: SiFastapi,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  Java: FaJava,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  Docker: SiDocker,
};

const skillColors = {
  React: "#61DAFB",
  Vue: "#4FC08D",
  "React Native": "#61DAFB",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  "Tailwind CSS": "#06B6D4",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  Python: "#3776AB",
  FastAPI: "#009688",
  "Node.js": "#339933",
  Express: "#000000",
  Java: "#ED8B00",
  PostgreSQL: "#336791",
  Git: "#F05032",
  Docker: "#2496ED",
};

const SkillBadge = ({ skill, index }) => {
  const IconComponent = skillIcons[skill.name];
  const skillColor = skillColors[skill.name] || "#22c55e";

  return (
    <motion.div
      className="flex flex-col items-center justify-center p-4 bg-gray-800/60 rounded-xl border border-gray-700/50 hover:border-gray-500/50 transition-all group"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5, backgroundColor: "rgba(31, 41, 55, 0.8)" }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 260,
        damping: 20 
      }}
    >
      {IconComponent && (
        <IconComponent 
          className="text-4xl mb-3 transition-transform group-hover:rotate-12" 
          style={{ color: skillColor }} 
        />
      )}
      <span className="text-gray-300 font-medium text-xs sm:text-sm text-center">
        {skill.name}
      </span>
    </motion.div>
  );
};

export const Skills = () => {
  const { data: skillsData, loading } = useLanguageData("skills");

  if (loading || !skillsData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div id="skills" className="min-h-screen flex flex-col items-center justify-center p-4 lg:p-8">
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-2xl lg:text-3xl font-bold text-white text-center mb-8">
          {skillsData.title}
        </h2>

        <div className="space-y-16">
          {skillsData.categories.map((category) => (
            <div key={category.name} className="w-full">
              <h3 className="text-gray-400 text-sm uppercase tracking-[0.3em] mb-8 border-l-2 border-blue-500 pl-4 ml-2">
                {category.name}
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge 
                    key={skill.name} 
                    skill={skill} 
                    index={skillIndex} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
