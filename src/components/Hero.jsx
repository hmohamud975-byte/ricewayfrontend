function Hero() {
  return (
    <section className="bg-black text-white text-center py-24 px-4">
      <h2 className="text-4xl md:text-6xl font-bold mb-4">
        Learn. Grow. <span className="text-red-600">Rise.</span>
      </h2>
      <p className="text-gray-300 text-lg mb-8">
        French, English, Swahili and Computer classes at Riseway Training College.
      </p>

      <div className="flex justify-center gap-4">
        <a href="#contact" className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded">
  Enroll Now
</a>
        <a href="#courses" className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded">
  View Courses
</a>
      </div>
    </section>
  );
}

export default Hero;