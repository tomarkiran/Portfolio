export default function Skills() {
  const skills = [
    // Programming
    "C++",
    "JavaScript (ES6+)",

    // Frontend
    "React.js (Hooks, Context API)",
    "HTML5",
    "CSS3",
    "Tailwind CSS",

    // Backend
    "Node.js",
    "Express.js",
    "REST API",
    "MongoDB",
    "SQL",

    // Software Engineering
    "OOPS",
    "DBMS",
    "SDLC",
    "Agile & Scrum",

    // Tools
    "Git",
    "GitHub",
    "Postman",
    "JIRA",
    "Figma",
    "VS Code",
  ];

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="px-5 py-2 bg-[#11162a] rounded-full text-sm hover:bg-[#1a2040] transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
