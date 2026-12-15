import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Mail,
  Send,
  UserRound,
  MapPin,
  Copy,
  Linkedin,
  ArrowUpRight,
  MessageSquareText,
} from "lucide-react";
import { sections, linkedin } from "./content";
import "./contact.css";

const address = "connectshovit@gmail.com";
export function Contact({ links }: { links: ReactNode }) {
  const [status, setStatus] = useState<
    "ready" | "sending" | "accepted" | "error"
  >("ready");
  useEffect(() => {
    if (status !== "accepted") return;
    const timer = window.setTimeout(() => setStatus("ready"), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);
  const busy = status === "sending";
  const [length, count] = useState(0);
  const [copy, setCopy] = useState("");
  const [manual, setManual] = useState("");
  const form = useRef<HTMLFormElement>(null);
  function values() {
    const fields = new FormData(form.current!);
    const field = (key: string) => String(fields.get(key) ?? "").trim();
    return {
      name: field("Name"),
      email: field("Email"),
      subject: field("Subject"),
      message: field("Message"),
      _honey: field("_honey"),
    };
  }
  async function copyDraft() {
    const { name, email, subject, message } = values();
    const draft = subject + "\n\n" + message + "\n\n" + name + "\n" + email;
    try {
      await navigator.clipboard.writeText(draft);
      setCopy("Copied");
    } catch {
      setManual(draft);
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || status === "accepted") return;
    const data = values();
    if (data._honey) return;
    setStatus("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "omit",
        signal: controller.signal,
        body: JSON.stringify({
          access_key: "1cb34a17-3964-4a10-a179-bd38865206ce",
          name: data.name,
          email: data.email,
          subject: "Portfolio enquiry | " + data.subject,
          message: data.message,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw Error("Rejected");
      form.current?.reset();
      count(0);
      setStatus("accepted");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }
  const { label, title, accent } = sections.find((s) => s.id === "contact")!;
  return (
    <section id="contact">
      <div className="rule" />
      <div className="split contact-layout">
        <div className="contact-info">
          <small>{label}</small>
          <h2>
            {title} <span className="accent-text">{accent}</span>
          </h2>
          <p>
            Have something interesting in mind? Whether it's a conversation
            about security, a new opportunity or an idea worth exploring, I'd
            love to hear from you.
          </p>
          <strong>Drop me a line.</strong>
          <a className="direct" href={"mailto:" + address}>
            <Mail />
            {address}
            <ArrowUpRight />
          </a>
          <strong>Find me on LinkedIn.</strong>
          <a className="direct" href={linkedin}>
            <Linkedin aria-hidden /> linkedin.com/in/connectshovit{" "}
            <ArrowUpRight />
          </a>
          <strong>Currently based in</strong>
          <div className="city">
            <MapPin />
            Bengaluru, India
          </div>
          <div className="actions">{links}</div>
        </div>
        <form
          id="contactForm"
          ref={form}
          onSubmit={submit}
          onInput={() => {
            setStatus("ready");
            setCopy("");
            setManual("");
          }}
        >
          <h3>
            <MessageSquareText />
            Say hello.
          </h3>
          <input hidden name="_honey" tabIndex={-1} autoComplete="off" />
          <div className="paired">
            <label>
              Full name
              <span className="with-icon">
                <UserRound />
                <input
                  readOnly={busy}
                  name="Name"
                  autoComplete="name"
                  placeholder="Your name"

                  required
                  pattern=".*\S.*"
                  maxLength={100}
                />
              </span>
            </label>
            <label>
              Email address
              <span className="with-icon">
                <Mail />
                <input
                  readOnly={busy}
                  name="Email"
                  autoComplete="email"
                  type="email"
                  placeholder="Where can I reach you?"

                  required
                  maxLength={200}
                />
              </span>
            </label>
          </div>
          <label>
            Subject
            <input
              readOnly={busy}
              name="Subject"
              placeholder="What's on your mind?"

              required
              pattern=".*\S.*"
              maxLength={150}
            />
          </label>
          <label className="message-label">
            Message<span aria-hidden>{length} / 3000</span>
            <textarea
              readOnly={busy}
              name="Message"

              placeholder="Tell me a little more."
              rows={5}
              required
              maxLength={3000}
              onChange={(e) => {
                count(e.target.value.length);
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Please enter a message.",
                );
              }}
            />
          </label>
          <button
            className="send"
            type="submit"
            disabled={busy || status === "accepted"}
          >
            {status === "accepted" ? (
              <>
                <svg className="flight" viewBox="0 0 300 52" aria-hidden="true">
                  <path
                    d="M-10 40 Q52 -4 115 28 T310 6"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                  />
                </svg>
                <Send className="plane" aria-hidden />
                <span className="sent-label">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <circle cx="13" cy="13" r="11" />
                    <path pathLength="1" d="m8 13 3.5 3.5 6.5-7" />
                  </svg>
                  Message sent
                </span>
              </>
            ) : (
              <>
                {busy ? "Sending…" : "Send message"}
                <Send aria-hidden />
              </>
            )}
          </button>
          <output
            aria-live="polite"
            className={status === "accepted" ? "sent-status" : undefined}
          >
            {status === "accepted"
              ? "Message sent."
              : status === "error"
                ? "Submission could not be confirmed. Your draft is still in this tab."
                : ""}
          </output>
          {status === "error" && (
            <div className="recovery">
              <a href={"mailto:" + address}>Email directly ↗</a>
              <button type="button" onClick={copyDraft}>
                <Copy /> {copy || "Copy draft"}
              </button>
            </div>
          )}
          {manual && (
            <textarea
              readOnly
              aria-label="Copy this draft"
              value={manual}
              onFocus={(e) => e.target.select()}
            />
          )}
        </form>
      </div>
    </section>
  );
}
