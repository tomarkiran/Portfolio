export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-5xl md:text-6xl font-bold">
          Hi, I’m <span className="text-blue-400">Kiran Tomar</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          Passionate full-stack developer with a strong foundation in React, Node.js, and data analytics, focused on building scalable, user-centric dashboards.
          Experienced in transforming data into actionable insights using modern visualization and frontend technologies. 
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-500 text-black rounded-lg font-medium"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-600 rounded-lg"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
