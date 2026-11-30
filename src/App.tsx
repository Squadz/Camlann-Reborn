import { useState } from "react";

const navLinks = [
  ["THE WORLD", "#world"],
  ["RULESET", "#ruleset"],
  ["PVP SYSTEMS", "#pvp"],
  ["FEATURES", "#features"],
  ["GET STARTED", "#get-started"],
];

const realms = [
  {
    name: "ALBION",
    numeral: "I",
    description: "A realm of knights, old stone, and ancient power.",
  },
  {
    name: "MIDGARD",
    numeral: "II",
    description: "Northern warriors forged beneath the eyes of the gods.",
  },
  {
    name: "HIBERNIA",
    numeral: "III",
    description: "Ancient forests, hidden paths, and untamed magic.",
  },
];

const rules = [
  ["01", "OpenDAoC core", "A classic Patch 1.65-style experience."],
  ["02", "Before the trials", "No Trials of Atlantis, Master Levels, Artifacts, or Catacombs."],
  [
    "03",
    "Three classic realms",
    "Classic and Shrouded Isles races and classes are available across all realms.",
  ],
  ["04", "Shrouded Isles", "Explore its dungeons for PvE, progression, and hard-won gear."],
];

const pvpSystems = [
  [
    "BOUNTY HUNTERS",
    "Hunt marked players across the world and earn rewards for bringing them down.",
  ],
  ["RELIC TOWNS", "Capture three towns, break the enemy's hold, and steal relics for your guild."],
  [
    "ROTATING HOTSPOTS",
    "Five PvP hotspots award bonus Realm Points, XP, and Bounty Points. Bonuses disable at 50+ players.",
  ],
  [
    "ANTI-GREYKILL",
    "Unprovoked kills of lower-level players are tracked and penalised through the tax system.",
  ],
  [
    "VICTIM COMPENSATION",
    "Victims receive one-third of the killer's reward. Every act of violence carries a price.",
  ],
  [
    "DUAL-ACCOUNT BUFFBOTS",
    "PvP buffs work within 8,000 units. AFK buffbots who buffed another player appear on the map after two minutes.",
  ],
];

const features = [
  ["/camlann", "GLOBAL CHAT", "Communicate with players across the entire world."],
  [
    "/needhelp",
    "SOLO COMPANION",
    "Outside combat, summon a helper ghost for healing, endurance, and PvE stat buffs. It disappears upon entering PvP.",
  ],
  ["ROG", "MORE RANDOM DROPS", "Increased random-object drop rates keep the hunt for gear moving."],
  [
    "TOKEN",
    "TOWN MERCHANTS",
    "Town Token Merchants sell buffs weaker than those from player buffbots.",
  ],
];

const steps = [
  {
    title: "INSTALL OPENDAOC",
    body: "Install the OpenDAoC client. Camlann Reborn requires game.dll version 1.127.",
    action: "DOWNLOAD OPENDAOC CLIENT",
    href: "https://www.opendaoc.com/docs/client/",
  },
  {
    title: "GET THE CAMLANN LAUNCHER",
    body: "Get and extract CamlannReborn-Launcher.zip from the official Discord.",
    action: "GET THE LAUNCHER",
    href: "#discord",
  },
  {
    title: "CONFIGURE",
    body: "Run CamlannReborn.exe and select your installed Dark Age of Camelot folder.",
  },
  {
    title: "LOGIN & PLAY",
    body: "Enter a username and password. New credentials create an account automatically. Use letters and numbers only—no special characters.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="divider" aria-hidden="true">
        <span />
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Camlann Reborn home">
          <span className="brand-mark">
            <i>CR</i>
          </span>
          <span>
            <strong>CAMLANN</strong>
            <small>REBORN</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="header-cta" target="_blank" href="https://discord.gg/SzjVYeusHj" onClick={() => setMenuOpen(false)}>
            DISCORD
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <img
            className="hero-art"
            src="/assets/camlann-art.jpg"
            alt="Armies approach the fortress of Camlann beneath a blood-red moon"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">A FULL-PVP DAOC FREESHARD</p>
            <h1>
              NO ALLIANCES.
              <br />
              NO SAFE ROADS.
            </h1>
            <p className="hero-copy">
              Return to Camlann and Mordred: classic DAoC in a full open-world PvP environment where
              every player could be an enemy.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#get-started">
                ENTER THE FRAY
              </a>
              <a className="button button-ghost" href="#discord">
                JOIN OUR COMMUNITY
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#world" aria-label="Scroll to the world">
            <span>DESCEND</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="section world-section" id="world">
          <div className="container">
            <SectionHeading
              eyebrow="THE WORLD"
              title="A WORLD WITHOUT MERCY"
              intro="Camlann Reborn revives the Camlann and Mordred free-for-all PvP experience on OpenDAoC with a classic 1.65-style ruleset. Albion, Midgard, and Hibernia share one dangerous world."
            />
            <div className="realm-grid">
              {realms.map((realm) => (
                <article className="realm-card" key={realm.name}>
                  <span className="card-number">{realm.numeral}</span>
                  <div className="crest" aria-hidden="true">
                    <span />
                  </div>
                  <h3>{realm.name}</h3>
                  <p>{realm.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section rules-section" id="ruleset">
          <div className="container">
            <SectionHeading eyebrow="RULESET" title="THE CLASSIC EXPERIENCE" />
            <div className="rule-grid">
              {rules.map(([number, title, body]) => (
                <article className="rule-card" key={number}>
                  <span className="rule-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section pvp-section" id="pvp">
          <div className="container">
            <SectionHeading
              eyebrow="PVP SYSTEMS"
              title="HUNT. FIGHT. CONQUER."
              intro="The world remembers every victory—and every transgression."
            />
            <div className="pvp-grid">
              {pvpSystems.map(([title, body], index) => (
                <article className="feature-card" key={title}>
                  <span className="feature-index">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="container">
            <SectionHeading eyebrow="FEATURES" title="BUILT FOR THE BATTLEFIELD" />
            <div className="utility-grid">
              {features.map(([tag, title, body]) => (
                <article className="utility-card" key={title}>
                  <code>{tag}</code>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section start-section" id="get-started">
          <div className="container">
            <SectionHeading
              eyebrow="GET STARTED"
              title="YOUR BATTLE BEGINS HERE"
              intro="Four steps stand between you and Camlann."
            />
            <div className="steps">
              {steps.map((step, index) => (
                <article className="step" key={step.title}>
                  <div className="step-number">{String(index + 1).padStart(2, "0")}</div>
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                    {step.action && (
                      <a
                        className="text-link"
                        href={step.href}
                        target={step.href?.startsWith("http") ? "_blank" : undefined}
                        rel={step.href?.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {step.action} <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="welcome">
              WELCOME TO CAMLANN. <span>TRUST NO ONE.</span>
            </p>
          </div>
        </section>

        <section className="discord-section" id="discord">
          <div className="discord-inner">
            <p className="eyebrow">OFFICIAL COMMUNITY</p>
            <h2>
              THE BATTLEFIELD
              <br />
              AWAITS YOU
            </h2>
            <p>
              Find allies. Watch for enemies. Get server announcements, launcher access, and support
              from the Camlann Reborn community.
            </p>
            {/* Replace this anchor with the official Discord invite when available. */}
            <a className="button button-primary discord-button" target="_blank" href="https://discord.gg/SzjVYeusHj">
              JOIN THE CAMLANN REBORN DISCORD
            </a>
            <small>OFFICIAL INVITE LINK COMING SOON</small>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <strong>CAMLANN REBORN</strong>
          <span>FULL PVP. RISK HAS A REWARD.</span>
        </div>
        <nav aria-label="Footer navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} CAMLANN REBORN</p>
      </footer>
    </div>
  );
}
