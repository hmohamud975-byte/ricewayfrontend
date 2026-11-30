function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        Rise<span className="text-red-600">way</span>
      </h1>

      <div className="flex items-center gap-6">
        <a href="#courses" className="hover:text-red-600">Courses</a>
        <a href="#about" className="hover:text-red-600">About</a>
        <a href="#contact" className="hover:text-red-600">Contact</a>
     <a href="#contact" className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded">
  Enroll Now
</a>
      </div>
    </nav>
  );
}

export default Navbar;