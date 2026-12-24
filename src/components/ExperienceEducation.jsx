import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    index: "01",
    period: "May 2026 — August 2026",
    title: "Intern",
    badge: "Internship",
    isCurrent: false,
  },
  {
    index: "02",
    period: "Sep 2026 — Present",
    title: "Part-time",
    badge: "Current",
    isCurrent: true,
  },
];

const educationData = [
  {
    index: "01",
    period: "2019 — 2024",
    title: "Diploma in CST",
    badge: "Completed",
    score: { label: "CGPA", value: "3.66" },
    isCurrent: false,
  },
  {
    index: "02",
    period: "2025 — Present",
    title: "B.Sc. in CSE",
    badge: "Present",
    isCurrent: true,
  },
];

const ExperienceEducation = () => {
  const container = useRef();

  useGSAP(
    () => {
      // Subtle background watermark parallax (matches About section)
      gsap.to(".exp-bg-text", {
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        xPercent: -14,
        ease: "none",
      });

      // Header reveal
      gsap.from(".exp-reveal", {
        scrollTrigger: {
          trigger: ".exp-header",
          start: "top 88%",
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Column top rule draw (matches Services line animation)
      gsap.from(".exp-col-line", {
        scrollTrigger: {
          trigger: ".exp-grid",
          start: "top 85%",
        },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        stagger: 0.15,
        ease: "power4.out",
      });

      // Vertical timeline spine draw
      gsap.utils.toArray(".exp-spine-active").forEach((spine) => {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scrollTrigger: {
              trigger: spine.parentElement.parentElement,
              start: "top 80%",
              end: "bottom 75%",
              scrub: 1,
            },
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
          },
        );
      });

      // Cards & timeline nodes reveal
      gsap.utils.toArray(".exp-card").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
          y: 35,
          opacity: 0,
          duration: 0.85,
          delay: (i % 2) * 0.12,
          ease: "power3.out",
        });

        const node = card.querySelector(".exp-node");
        if (node) {
          gsap.from(node, {
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
            },
            scale: 0,
            opacity: 0,
            duration: 0.55,
            ease: "back.out(2)",
          });
        }
      });
    },
    { scope: container },
  );

  const renderColumn = (label, heading, count, Icon, items) => (
    <div className="exp-col">
      <div className="exp-col-header">
        <div className="exp-col-title-group">
          <span className="exp-col-icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.75} />
          </span>
          <h3 className="exp-col-heading">{heading}</h3>
        </div>
        <span className="exp-col-meta">
          {label} / {count}
        </span>
      </div>

      <div className="exp-col-line" />

      <div className="exp-timeline">
        <div className="exp-spine" aria-hidden="true">
          <div className="exp-spine-active" />
        </div>

        {items.map((item) => (
          <article key={`${label}-${item.index}`} className="exp-card">
            <div
              className={`exp-node${item.isCurrent ? " exp-node-current" : ""}`}
              aria-hidden="true"
            />

            <div className="exp-card-body">
              <div className="exp-card-top">
                <span className="exp-period">{item.period}</span>
                <span
                  className={`exp-badge${item.isCurrent ? " exp-badge-current" : ""}`}
                >
                  {item.isCurrent && (
                    <span className="exp-badge-dot" aria-hidden="true" />
                  )}
                  {item.badge}
                </span>
              </div>

              <div className="exp-card-main">
                <h4 className="exp-item-title">{item.title}</h4>
                <span className="exp-item-index" aria-hidden="true">
                  {item.index}
                </span>
              </div>

              {item.score && (
                <div className="exp-score-row">
                  <span className="exp-score-label">{item.score.label}</span>
                  <span className="exp-score-value">{item.score.value}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="experience"
      ref={container}
      className="exp-section"
      aria-labelledby="exp-heading"
    >
      <div className="exp-bg-text" aria-hidden="true">
        EXPERIENCE EDUCATION
      </div>

      <div className="container exp-inner">
        <header className="exp-header">
          <p className="exp-eyebrow exp-reveal">05 / BACKGROUND</p>
          <h2 id="exp-heading" className="exp-heading exp-reveal">
            Experience <span className="exp-accent">&amp;</span> Education
            <span className="exp-accent">.</span>
          </h2>
          <p className="exp-subtitle exp-reveal">
            My professional journey and academic foundation shaping how I design
            and build for the web.
          </p>
        </header>

        <div className="exp-grid">
          {renderColumn(
            "EXP",
            "Experience",
            "02",
            Briefcase,
            experienceData,
          )}
          {renderColumn(
            "EDU",
            "Education",
            "02",
            GraduationCap,
            educationData,
          )}
        </div>
      </div>

      <style>{`
        .exp-section {
          position: relative;
          padding: 10rem 0;
          background-color: transparent;
          color: var(--text-primary);
          border-top: 1px solid var(--border-color);
          overflow: hidden;
        }

        .exp-bg-text {
          position: absolute;
          top: 5rem;
          left: 6%;
          font-size: clamp(7rem, 18vw, 24rem);
          font-weight: 900;
          color: var(--text-primary);
          opacity: 0.025;
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
          line-height: 1;
          letter-spacing: -0.04em;
        }

        .exp-inner {
          position: relative;
          z-index: 1;
          padding: 0 clamp(1.5rem, 4vw, 3rem);
        }

        .exp-header {
          margin-bottom: 5.5rem;
          max-width: 820px;
        }

        .exp-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          color: var(--accent-color);
          letter-spacing: 0.3em;
          margin-bottom: 1rem;
          text-transform: uppercase;
        }

        .exp-heading {
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.04em;
          margin-bottom: 1.5rem;
        }

        .exp-accent {
          color: var(--accent-color);
        }

        .exp-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          opacity: 0.78;
          line-height: 1.65;
          max-width: 540px;
        }

        .exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 4rem 5rem;
          align-items: start;
        }

        .exp-col-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 1.25rem;
        }

        .exp-col-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .exp-col-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background-color: rgba(255, 255, 255, 0.5);
          color: var(--accent-color);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .exp-col-heading {
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .exp-col-meta {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--text-secondary);
          opacity: 0.65;
        }

        .exp-col-line {
          width: 100%;
          height: 1px;
          background-color: var(--border-color);
          margin-bottom: 2.5rem;
        }

        .exp-timeline {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          padding-left: 2.25rem;
        }

        .exp-spine {
          position: absolute;
          left: 7px;
          top: 10px;
          bottom: 10px;
          width: 2px;
          background-color: var(--border-color);
        }

        .exp-spine-active {
          width: 100%;
          height: 100%;
          background-color: var(--accent-color);
          box-shadow: 0 0 12px var(--accent-glow);
        }

        .exp-card {
          position: relative;
        }

        .exp-node {
          position: absolute;
          left: -2.25rem;
          top: 1.85rem;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: var(--bg-color);
          border: 2px solid var(--accent-color);
          z-index: 2;
        }

        .exp-node-current {
          background-color: var(--accent-color);
          box-shadow: 0 0 0 5px var(--accent-glow);
        }

        .exp-card-body {
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1.75rem 2rem;
          transition:
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.3s ease,
            background-color 0.3s ease,
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .exp-card-body:hover {
          transform: translateY(-6px);
          border-color: rgba(152, 66, 22, 0.35);
          background: rgba(255, 255, 255, 0.82);
          box-shadow: 0 24px 48px rgba(26, 26, 26, 0.06);
        }

        .exp-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1.1rem;
        }

        .exp-period {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-secondary);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .exp-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          padding: 0.3rem 0.85rem;
          border-radius: 100px;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          background-color: transparent;
        }

        .exp-badge-current {
          border-color: rgba(152, 66, 22, 0.4);
          color: var(--accent-color);
          background-color: var(--accent-glow);
        }

        .exp-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-color);
        }

        .exp-card-main {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
        }

        .exp-item-title {
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          transition: color 0.3s ease;
        }

        .exp-card-body:hover .exp-item-title {
          color: var(--accent-color);
        }

        .exp-item-index {
          font-family: var(--font-sans);
          font-size: clamp(2.25rem, 4vw, 3rem);
          font-weight: 300;
          line-height: 0.9;
          letter-spacing: -0.05em;
          color: var(--text-primary);
          opacity: 0.14;
          flex-shrink: 0;
        }

        .exp-score-row {
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }

        .exp-score-label {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-secondary);
          opacity: 0.7;
        }

        .exp-score-value {
          font-family: var(--font-mono);
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--accent-color);
          letter-spacing: 0.02em;
        }

        @media (max-width: 900px) {
          .exp-section {
            padding: 7rem 0;
          }
          .exp-header {
            margin-bottom: 4rem;
          }
          .exp-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
        }

        @media (max-width: 600px) {
          .exp-section {
            padding: 5.5rem 0;
          }
          .exp-timeline {
            padding-left: 1.75rem;
          }
          .exp-node {
            left: -1.75rem;
            width: 14px;
            height: 14px;
          }
          .exp-spine {
            left: 6px;
          }
          .exp-card-body {
            padding: 1.4rem 1.35rem;
          }
        }
      `}</style>
    </section>
  );
};

export default ExperienceEducation;
