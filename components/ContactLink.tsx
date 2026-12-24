"use client";
import { useEffect, useState } from "react";

const GMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=alberto.lopezgdc@gmail.com";
const MAILTO = "mailto:alberto.lopezgdc@gmail.com";

export function isMobile() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export default function ContactLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const [href, setHref] = useState(GMAIL);
  useEffect(() => { if (isMobile()) setHref(MAILTO); }, []);
  const mobile = href === MAILTO;
  return <a className={className} href={href} {...(mobile ? {} : { target: "_blank", rel: "noreferrer" })}>{children}</a>;
}
