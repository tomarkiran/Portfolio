export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <p className="text-gray-400 mb-6">
        Interested in working together? Let’s talk.
      </p>

      <div className="space-y-2 text-lg">
        <p>
          Email:{" "}
          <a
            href="mailto:tomarkiran559@gmail.com"
            className="text-blue-400 hover:underline"
          >
            tomarkiran559@gmail.com
          </a>
        </p>

        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/kiran-tomar-1a6672223/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            linkedin.com/in/kiran-tomar
          </a>
        </p>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/tomarkiran"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            github.com/tomarkiran
          </a>
        </p>
      </div>
    </section>
  );
}
