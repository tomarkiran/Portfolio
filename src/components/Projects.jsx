export default function Projects() {
  const projects = [
    {
      title: "Merchant Operations Dashboard",
      desc: "Merchant Operations Dashboard built with React, Vite, and Tailwind CSS, featuring KPI cards, risk-based analytics, theme switching, and a clean, modern UI.",
      github: "https://github.com/tomarkiran/merchant-ops-dashboard",
      live: "https://merchant-ops-dashboard.vercel.app",
    },
    {
      title: "Frontend Web Project",
      desc: "Responsive frontend website built using HTML, CSS, Bootstrap, and JavaScript with modern UI sections, smooth navigation, and reusable components.",
      github: "https://github.com/tomarkiran/Frontend-Web",
      live: "https://frontend-qrg43lh84-kirans-projects-e5e54723.vercel.app",
    },
    {
      title: "Retail Customer Behavior Analysis",
      desc: "Analyzed retail data using Python (Pandas) and SQL to identify customer trends and built an interactive Power BI dashboard for business insights.",
      github: "https://github.com/tomarkiran/Retail_Customer_Behavior_Analysis",
    },
    {
      title: "E-commerce Frontend",
      desc: "Modern React-based e-commerce storefront with API integration, cart functionality, and responsive product listings.",
      github: "https://github.com/tomarkiran/ecommerce-frontend",
    },
    {
      title: "Fintech Dashboard",
      desc: "Digital payments and expense analytics dashboard built with React, featuring charts, filters, and financial insights.",
      github: "https://github.com/tomarkiran/fintech-dashboard",
    },
    {
      title: "Collaby (Full Stack App)",
      desc: "A full-stack collaboration platform enabling users to connect, manage projects, and collaborate efficiently using modern web technologies.",
      github: "https://github.com/tomarkiran/Collaby",
    },
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-[#11162a] p-6 rounded-xl hover:scale-[1.03] transition"
          >
            <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

            <div className="flex gap-3 flex-wrap">
              {/* GitHub Button */}
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm bg-gray-800 rounded-lg hover:bg-gray-700 transition"
              >
                GitHub
              </a>

            
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-500 transition"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

