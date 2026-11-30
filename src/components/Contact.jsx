import { useState } from "react";

const API_URL =
  process.env.REACT_APP_API_URL || "https://YOUR-RENDER-ADDRESS.onrender.com";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
const res = await fetch(`${API_URL}/api/messages`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, message }),
});

      if (!res.ok) throw new Error("Failed");

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");

      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border p-3 rounded"
        />
        <textarea
          placeholder="Your message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="border p-3 rounded"
        ></textarea>

        <button
          type="submit"
          disabled={status === "sending" || status === "sent"}
          className={`text-white py-3 rounded transition ${
            status === "sent"
              ? "bg-green-600"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {status === "sending"
            ? "Sending..."
            : status === "sent"
            ? "Message sent successfully!"
            : "Send Message"}
        </button>

        {status === "error" && (
          <p className="text-red-600 text-center">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;