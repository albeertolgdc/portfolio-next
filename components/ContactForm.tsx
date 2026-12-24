"use client";
import { useState } from "react";
import { isMobile } from "@/components/ContactLink";

export default function ContactForm({ lang }: { lang: string }) {
  const es = lang === "es";
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(es ? "Contacto desde tu portfolio" : "Contact from your portfolio");
    const body = encodeURIComponent(`${msg}\n\n— ${name}`);
    if (isMobile()) {
      window.location.href = `mailto:alberto.lopezgdc@gmail.com?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=alberto.lopezgdc@gmail.com&su=${subject}&body=${body}`, "_blank", "noopener,noreferrer");
    }
  };
  return (
    <section id="contact" data-reveal><div className="container"><div className="about">
      <h2 style={{ fontSize: "2.4rem" }}>{es ? "Contacto" : "Contact"}</h2>
      <p>{es ? "¿Buscas un Technical UI Artist para prácticas o un proyecto? Escríbeme." : "Looking for a Technical UI Artist for an internship or a project? Write to me."}</p>
      <form className="contact-form" onSubmit={submit}>
        <label>{es ? "Tu nombre" : "Your name"}<input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></label>
        <label>{es ? "Mensaje" : "Message"}<textarea value={msg} onChange={(e) => setMsg(e.target.value)} required rows={5} /></label>
        <button className="btn solid" type="submit">{es ? "Enviar correo" : "Send email"}</button>
      </form>
    </div></div></section>
  );
}
