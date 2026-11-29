import { Link } from "react-router-dom";
import "./styles/footer.css";

const NAME = "Liezel";
const DESCRIPTION =
  "A full-stack developer focused on building modern, minimal, and thoughtful digital experiences.";
const EMAIL = "liezelannbcardente@gmail.com";

const gmailLink =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}` +
  `&su=${encodeURIComponent("Greetings, Liezel!")}`;

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const GithubIcon = () => (
  <svg {...iconProps}>
    <path d="M9 19c-4 1.2-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1-.3-3.400 1.300a11.700 11.700 0 0 0-6.200 0C6.600 2.800 5.600 3.100 5.600 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.200 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" />
  </svg>
);

const WhatsappIcon = () => (
  <svg {...iconProps}>
    <path d="M3 21l1.650-3.800a9 9 0 1 1 3.400 2.900L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const XIcon = () => (
  <svg {...iconProps}>
    <path d="M4 4l11.733 16H20L8.267 4z" />
    <path d="m4 20 6.768-6.768m2.460-2.460L20 4" />
  </svg>
);

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="6" width="18" height="13" rx="3" />
    <path d="m3.500 8.500 8.500 6 8.500-6" />
  </svg>
);

const ArrowOutward = () => (
  <svg {...iconProps} strokeWidth={2}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/Liezel-bot", Icon: GithubIcon },
  { name: "WhatsApp", href: "https://wa.me/639611265820", Icon: WhatsappIcon },
  { name: "X", href: "https://x.com/sevirouze", Icon: XIcon },
  { name: "Email", href: gmailLink, Icon: MailIcon },
];

const FOOTER_CONTENTS = [
  {
    title: "Me",
    links: [
      { text: "About", href: "#hero" },
      { text: "Projects", href: "#projects" },
      { text: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      {
        text: "GitHub",
        href: "https://github.com/Liezel-bot",
        inNewTab: true,
        withIcon: true,
      },
      {
        text: "WhatsApp",
        href: "https://wa.me/639611265820",
        inNewTab: true,
        withIcon: true,
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-separator" />

      <div className="footer-content">
        <div className="footer-inner">
          {/* Left: brand + socials */}
          <div className="footer-left">
            <div className="footer-brand">
              <p className="footer-name">{NAME}</p>
              <p className="footer-desc">{DESCRIPTION}</p>
            </div>

            <div className="footer-meta">
              <ul className="footer-socials">
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="footer-copy">
                &copy; {new Date().getFullYear()} {NAME}. All rights reserved.
              </p>
            </div>
          </div>

          {/* Right: link columns */}
          <div className="footer-right">
            <div className="footer-columns">
              {FOOTER_CONTENTS.map(({ title, links }) => (
                <div key={title} className="footer-column">
                  <p className="footer-column-title">{title}</p>
                  <ul>
                    {links.map(({ text, href, withIcon, inNewTab }) => (
                      <li key={text}>
                        {href.startsWith("#") ? (
                          <Link to={`/${href}`}>
                            <span>{text}</span>
                          </Link>
                        ) : (
                          <a
                            href={href}
                            target={inNewTab ? "_blank" : "_self"}
                            rel={inNewTab ? "noopener noreferrer" : undefined}
                          >
                            <span>{text}</span>
                            {withIcon && <ArrowOutward />}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}