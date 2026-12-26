import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "./data";
import { btnPrimary, externalLink } from "./ui";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Section from "./Section";

// Paste a Formspree endpoint to post the form without opening an email app:
// const FORMSPREE_ENDPOINT = "https://formspree.io/f/xxxxxxxx";
const FORMSPREE_ENDPOINT: string = "";

const fieldClass =
  "mt-2 w-full rounded-xl border border-border bg-transparent px-3 py-2.5 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground focus:border-primary";

export default function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (FORMSPREE_ENDPOINT) return;
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with this message addressed to Vijay.");
  }

  return (
    <Section id="contact" index="06" title="Contact">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="reveal space-y-4">
          <p className="max-w-md leading-relaxed text-muted-foreground">
            For roles in software engineering, full-stack development, or cloud infrastructure.
          </p>
          <ul className="glass divide-y divide-border rounded-3xl">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 px-5 py-4 transition hover:text-accent-text">
                <Mail className="size-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="flex items-center gap-3 px-5 py-4 transition hover:text-accent-text">
                <Phone className="size-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>
            </li>
            <li className="flex items-center gap-3 px-5 py-4">
              <MapPin className="size-4 shrink-0 text-accent-text" aria-hidden="true" />
              <span>{profile.location}</span>
            </li>
            <li>
              <a href={profile.linkedin} {...externalLink} className="flex items-center gap-3 px-5 py-4 transition hover:text-accent-text">
                <LinkedinIcon className="size-4 shrink-0 text-accent-text" />
                <span>linkedin.com/in/vijay-m-h</span>
              </a>
            </li>
            <li>
              <a href={profile.github} {...externalLink} className="flex items-center gap-3 px-5 py-4 transition hover:text-accent-text">
                <GithubIcon className="size-4 shrink-0 text-accent-text" />
                <span>github.com/vijaymh041-jpg</span>
              </a>
            </li>
          </ul>
        </div>

        <form
          className="reveal glass rounded-3xl p-6 sm:p-7"
          action={FORMSPREE_ENDPOINT || undefined}
          method="POST"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={fieldClass} />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea id="message" name="message" required rows={6} placeholder="What would you like to work on?" className={fieldClass} />
          </div>
          <input type="hidden" name="_subject" value="Portfolio inquiry — Vijay M H" />
          <button type="submit" className={`${btnPrimary} mt-5`}>
            Send Message
          </button>
          <p className="mt-3 min-h-5 text-sm text-muted-foreground" role="status">
            {status}
          </p>
        </form>
      </div>
    </Section>
  );
}
