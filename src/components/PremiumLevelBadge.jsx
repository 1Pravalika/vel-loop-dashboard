import {
  Award,
  Compass,
  Crown,
  Gem,
  Medal,
  Mountain,
  Orbit,
  Shield,
  Sparkles,
  Sprout,
  Sun,
} from "lucide-react";
import styles from "./premiumLevelBadge.module.css";

const badgeIcons = {
  Seed: Sprout,
  Spark: Sparkles,
  Orbit,
  Compass,
  Pioneer: Mountain,
  Laurel: Medal,
  Luminary: Sun,
  Vanguard: Shield,
  Summit: Gem,
  Legacy: Crown,
};

export default function PremiumLevelBadge({ level, state = "locked", size = "medium" }) {
  const Icon = badgeIcons[level.badge] ?? Award;
  const badgeState = state === "next" ? "next" : state;
  const badgeStyle = styles[level.badge.toLowerCase()] ?? "";

  return (
    <span
      className={`${styles.badge} ${badgeStyle} ${styles[badgeState]} ${styles[size]}`}
      role="img"
      aria-label={`Level ${level.number} ${level.badge} badge`}
    >
      <span className={styles.ornament} aria-hidden="true" />
      <span className={styles.badgeLabel}>LEVEL</span>
      <span className={styles.levelNumber}>{String(level.number).padStart(2, "0")}</span>
      <span className={styles.emblem}>
        <Icon aria-hidden="true" />
      </span>
    </span>
  );
}
