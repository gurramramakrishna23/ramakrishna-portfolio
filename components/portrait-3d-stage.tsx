"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HERO_METRICS, PROFILE, PROJECTS } from "../data/portfolio";
import { ArrowRightIcon } from "./icons";
import { TiltCard } from "./tilt-card";

type PortraitMode = "3d" | "photo";

export function Portrait3DStage() {
  const [mode, setMode] = useState<PortraitMode>("3d");
  const featured = PROJECTS[0];

  const src = mode === "3d" ? "/ramakrishna-3d.jpg" : "/ramakrishna.jpg";
  const alt =
    mode === "3d"
      ? `${PROFILE.name} — Stylized 3D Character Portrait`
      : `${PROFILE.name} — Portrait Photo`;

  return (
    <div className="portrait-stage-wrap">
      <div className="portrait-ambient-ring" aria-hidden="true" />

      <TiltCard className="portrait-3d-card" maxTilt={10}>
        <div className="portrait-card-top depth-layer-1">
          <div
            className="portrait-mode-toggle"
            role="tablist"
            aria-label="Switch portrait style"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "3d"}
              className={`portrait-mode-btn ${mode === "3d" ? "is-active" : ""}`}
              onClick={() => setMode("3d")}
            >
              3D Avatar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "photo"}
              className={`portrait-mode-btn ${mode === "photo" ? "is-active" : ""}`}
              onClick={() => setMode("photo")}
            >
              Real Photo
            </button>
          </div>
          <span className="snapshot-badge">B.Tech &apos;28</span>
        </div>

        <div className="portrait-frame depth-layer-2">
          <Image
            key={src}
            src={src}
            alt={alt}
            width={520}
            height={520}
            priority
            className="portrait-image"
          />
          <div className="portrait-vignette" aria-hidden="true" />

          <div className="portrait-overlay-caption depth-layer-3">
            <strong>{PROFILE.name}</strong>
            <span>{PROFILE.role}</span>
          </div>
        </div>

        <div className="metrics-grid metrics-grid-compact depth-layer-1">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="metric-box metric-box-compact">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="snapshot-focus depth-layer-2">
          <p className="mini-label">LATEST FLAGSHIP BUILD</p>
          <p className="snapshot-focus-title">{featured.title}</p>
          <Link href={`/projects/${featured.slug}`} className="snapshot-focus-link">
            <span>Open Case Study</span>
            <ArrowRightIcon className="icon-xs" />
          </Link>
        </div>
      </TiltCard>
    </div>
  );
}
