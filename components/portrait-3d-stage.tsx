"use client";

import Image from "next/image";
import Link from "next/link";
import { HERO_METRICS, PROFILE, PROJECTS } from "../data/portfolio";
import { ArrowRightIcon } from "./icons";
import { TiltCard } from "./tilt-card";

export function Portrait3DStage() {
  const featured = PROJECTS[0];

  return (
    <div className="portrait-stage-wrap">
      <div className="portrait-ambient-ring" aria-hidden="true" />

      <TiltCard className="portrait-3d-card" maxTilt={10}>
        <div className="portrait-card-top depth-layer-1">
          <span className="portrait-chip-live">
            <span className="status-pulse" aria-hidden="true" />
            <span>Interactive 3D</span>
          </span>
          <span className="snapshot-badge">B.Tech &apos;28</span>
        </div>

        <div className="portrait-frame depth-layer-2">
          <Image
            src="/ramakrishna.jpg"
            alt={PROFILE.name}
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
            <span>Open 3D Case Study</span>
            <ArrowRightIcon className="icon-xs" />
          </Link>
        </div>
      </TiltCard>
    </div>
  );
}
