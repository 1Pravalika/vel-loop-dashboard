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
import styles from "./levelBadge.module.css";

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

export default function LevelBadge({ level, state = "locked", size = "medium" }) {
  const Icon = badgeIcons[level.badge] ?? Award;
  const badgeState = state === "next" ? "next" : state;

  return (
    <span
      className={`${styles.badge} ${styles[badgeState]} ${styles[size]}`}
      aria-label={`Level ${level.number} ${level.badge} badge`}
    >
      <span className={styles.emblem}>
        <Icon aria-hidden="true" />
      </span>
      <span className={styles.level}>LVL {String(level.number).padStart(2, "0")}</span>
    </span>
  );
}
