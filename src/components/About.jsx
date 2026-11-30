function About() {
  return (
    <section id="about" className="bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          Why <span className="text-red-600">Riseway?</span>
        </h2>
        <p className="text-gray-700 mb-10 max-w-2xl mx-auto">
          We help students learn languages and computer skills in a friendly,
          practical way.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-xl mb-2 text-blue-600">Good Teachers</h3>
            <p className="text-gray-600">Learn from experienced and caring tutors.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-xl mb-2 text-blue-600">Flexible Classes</h3>
            <p className="text-gray-600">Choose a schedule that fits your life.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-xl mb-2 text-blue-600">Certificates</h3>
            <p className="text-gray-600">Get a certificate when you finish your course.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;