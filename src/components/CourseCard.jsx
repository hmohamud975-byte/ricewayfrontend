import { useState } from "react";

function CourseCard({ title, desc, items }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-black text-white p-6 rounded-lg border-t-4 border-red-600 hover:scale-105 transition">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-300 mb-4">{desc}</p>
        <button
          onClick={() => setOpen(true)}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          Learn More
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white text-black p-8 rounded-lg max-w-lg w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4">
              {title} <span className="text-red-600">Course</span>
            </h3>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.name} className="border-l-4 border-blue-500 pl-3">
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Enroll Now
              </a>
              <button
                onClick={() => setOpen(false)}
                className="border border-black px-4 py-2 rounded hover:bg-black hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CourseCard;