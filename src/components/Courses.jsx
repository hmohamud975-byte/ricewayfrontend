import CourseCard from "./CourseCard";

const courses = [
  {
    title: "English",
    desc: "Improve your reading, writing, and speaking.",
    items: [
      { name: "Level 1: Beginner", text: "Alphabet, greetings, simple sentences, everyday vocabulary and basic grammar." },
      { name: "Level 2: Intermediate", text: "Tenses, conversation practice, paragraph writing, reading and listening skills." },
      { name: "Level 3: Advanced", text: "Fluent speaking, essay and report writing, public speaking and professional English." },
    ],
  },
  {
    title: "French",
    desc: "Learn to speak and write French with confidence.",
    items: [
      { name: "Level 1: Beginner", text: "Greetings, numbers, pronunciation, simple phrases and basic grammar." },
      { name: "Level 2: Intermediate", text: "Past and future tenses, daily conversations, reading and writing short texts." },
      { name: "Level 3: Advanced", text: "Fluent conversation, formal writing, comprehension and exam preparation." },
    ],
  },
  {
    title: "Swahili",
    desc: "Learn Swahili for work, travel, and daily life.",
    items: [
      { name: "Level 1: Beginner", text: "Greetings, basic words, numbers, simple sentences and everyday phrases." },
      { name: "Level 2: Intermediate", text: "Sentence structure, verb forms, conversations and reading short passages." },
      { name: "Level 3: Advanced", text: "Fluent speech, writing letters and essays, proverbs and professional Swahili." },
    ],
  },
  {
    title: "Computer",
    desc: "From computer basics to software and networking.",
    items: [
      { name: "Basic Computer Skills", text: "Using a computer, Microsoft Word, Excel, PowerPoint, internet and email." },
      { name: "Software Development", text: "HTML, CSS, JavaScript and programming basics, building simple websites and apps." },
      { name: "Networking", text: "How networks work, setting up routers and Wi-Fi, troubleshooting connections." },
      { name: "Graphic Design", text: "Designing posters, logos and social media graphics." },
      { name: "Computer Maintenance", text: "Installing software, fixing common problems, hardware basics and staying safe online." },
    ],
  },
  {
    title: "Barista",
    desc: "Learn to make great coffee and work in a cafe.",
    items: [
      { name: "Coffee Basics", text: "Types of coffee beans, roasting, brewing methods and equipment." },
      { name: "Espresso and Milk Drinks", text: "Making espresso, cappuccino, latte and steaming milk properly." },
      { name: "Latte Art", text: "Pouring techniques and simple designs like hearts and rosettas." },
      { name: "Cafe Skills", text: "Customer service, hygiene, cleaning machines and running a coffee station." },
    ],
  },
];

function Courses() {
  return (
    <section id="courses" className="py-16 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">Our Courses</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.title}
            title={course.title}
            desc={course.desc}
            items={course.items}
          />
        ))}
      </div>
    </section>
  );
}

export default Courses;