import { useState } from "react";

export default function ContactForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
    subject: "",     // optional (PHP has a default if empty)
    message: "",
    website: "",     // honeypot (must remain empty)
  });

  const [sending, setSending] = useState(false);
  const [note, setNote] = useState({ type: "", text: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setData((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setNote({ type: "", text: "" });

    // basic validation
    if (!data.name.trim()) return setNote({ type: "err", text: "Please enter your name." });
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return setNote({ type: "err", text: "Enter a valid email." });
    if (!data.message.trim()) return setNote({ type: "err", text: "Please write your message." });
    if (data.website) return; // honeypot tripped → silently ignore

    try {
      setSending(true);
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), // sends name, email, subject, message, website
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok) {
        setNote({ type: "ok", text: "✅ Message sent successfully!" });
        setData({ name: "", email: "", subject: "", message: "", website: "" });
      } else {
        setNote({ type: "err", text: json?.error || "❌ Failed to send message." });
      }
    } catch {
      setNote({ type: "err", text: "❌ Network error. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Honeypot (hidden) */}
      <input
        type="text"
        name="website"
        value={data.website}
        onChange={onChange}
        className="hidden"
        autoComplete="off"
        tabIndex={-1}
      />

      <div>
        <label className="block text-sm font-medium" htmlFor="name">Name*</label>
        <input
          id="name"
          name="name"
          value={data.name}
          onChange={onChange}
          className="mt-1 w-full border rounded-lg px-3 py-2"
          placeholder="Your name"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium" htmlFor="email">Email*</label>
        <input
          id="email"
          type="email"
          name="email"
          value={data.email}
          onChange={onChange}
          className="mt-1 w-full border rounded-lg px-3 py-2"
          placeholder="you@example.com"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium" htmlFor="subject">Subject (optional)</label>
        <input
          id="subject"
          name="subject"
          value={data.subject}
          onChange={onChange}
          className="mt-1 w-full border rounded-lg px-3 py-2"
          placeholder="Quote / Support / General"
        />
      </div>

      <div>
        <label className="block text-sm font-medium" htmlFor="message">Message*</label>
        <textarea
          id="message"
          name="message"
          value={data.message}
          onChange={onChange}
          rows={5}
          className="mt-1 w-full border rounded-lg px-3 py-2"
          placeholder="Write your message..."
          required
        />
      </div>

      {note.text && (
        <p className={`text-sm px-3 py-2 rounded ${note.type === "ok" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {note.text}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="bg-black text-white px-5 py-2 rounded-lg disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
