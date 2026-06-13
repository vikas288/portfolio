import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_q8372iw",
        "template_z70mti1",
        form.current,
        "qwBh2ljyWnPfvpYA-"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message.");
          console.log(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-3xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-12"
        >
          Contact Me
        </motion.h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            p-8
            space-y-6
          "
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              border
              border-white/10
            "
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              border
              border-white/10
            "
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              border
              border-white/10
            "
          />

          <button
            type="submit"
            className="
              w-full
              py-4
              rounded-xl
              bg-cyan-500
              text-black
              font-bold
              hover:scale-[1.02]
              transition
            "
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contact;