import { useState } from "react";
import { useLang } from "../i18n.jsx";
import { LINKS } from "../site.js";

const MAIL = "biagio.scaglia01@gmail.com";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [copied, setCopied] = useState("");
  const slots = [
    ["GitHub", "github.com/biagio-scaglia", "https://github.com/biagio-scaglia"],
    ["LinkedIn", "linkedin.com/in/biagio-scaglia", "https://www.linkedin.com/in/biagio-scaglia"],
    [c.blog, "biagiocyberspace.it", "https://biagiocyberspace.it"],
    ["Fiverr", "@biagio_scaglia", LINKS.fiverr],
    [c.donate, "paypal.me/BiagioScaglia", LINKS.paypal],
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MAIL);
      setCopied(c.copied);
    } catch {
      setCopied(c.manual);
    }
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <section className="band alt" id="contact">
      <div className="wrap save">
        <div>
          <h2>{c.title}</h2>
          <p className="lede">{c.lede}</p>
          <div className="mail">
            <code>{MAIL}</code>
            <button type="button" className="btn" onClick={copy}>{copied || c.copy}</button>
            <a className="btn main" href={`mailto:${MAIL}`}>{c.write}</a>
          </div>
        </div>
        <div className="slots">
          {slots.map(([name, label, href], i) => (
            <a className="win" href={href} key={href}>
              <span className="n">{i + 1}</span>
              <strong>{name}</strong>
              <em>{label}</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
