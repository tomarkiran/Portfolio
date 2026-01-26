export default function Skills() {
  const skills = [
    // Programming
    "C++",
    "JavaScript (ES6+)",
    "Python",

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
    "Power BI Service",
    "SQL Workbench",
    "AWS / GCP (Basic exposure)",

    //Data Analytics & Visualization
    "Python (Pandas, NumPy)",
    "Exploratory Data Analysis (EDA)",
    "Data Cleaning & Preprocessing",
    "Excel (Advanced analytics)",
    "Power BI (Dashboards, DAX basics)",
    "Tableau",
    "Plotly",
    "Business Analytics",

    //Machine Learning & Analytics Tools
    "Python (Streamlit for ML dashboards)",
    "Data pipelines (Basic exposure)",
    "Statistical analysis (descriptive insights)",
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
