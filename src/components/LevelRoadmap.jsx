import { LEVELS } from "../data/levels.js";
import { rewardForLevel, formatReward } from "../data/rewards.js";
import PremiumLevelBadge from "./PremiumLevelBadge.jsx";
import styles from "./levelRoadmap.module.css";
import ui from "../styles/ui.module.css";

export default function LevelRoadmap({ currentLevel, onSelect, compact = false }) {
  return (
    <div className={`${styles.roadmap}${compact ? ` ${styles.compact}` : ""}`}>
      {LEVELS.map((level) => {
        const reward = rewardForLevel(level.number);
        const isCurrent = currentLevel.number === level.number;
        const isComplete = currentLevel.number > level.number;
        const isNext = currentLevel.number + 1 === level.number;
        const state = isCurrent ? "current" : isComplete ? "complete" : isNext ? "next" : "locked";
        return (
          <button
            className={`${styles.level}${styles[state] ? ` ${styles[state]}` : ""}`}
            key={level.number}
            onClick={() => onSelect(level)}
            aria-current={isCurrent ? "step" : undefined}
            aria-label={`Level ${level.number}, ${level.title}, ${state}`}
          >
            <PremiumLevelBadge level={level} state={state} size="small" />
            <span className={styles.levelText}>
              <span className={styles.levelMeta}>
                MILESTONE
                {isCurrent && <span className={styles.youAreHere}>CURRENT</span>}
                {isNext && <span className={styles.nextLabel}>UP NEXT</span>}
              </span>
              <strong>{level.title}</strong>
              <span className={styles.rewardText}>
                {reward ? formatReward(reward) : "Milestone reward"}
              </span>
            </span>
            <span className={styles.stateText}>
              {isCurrent ? "In progress" : isComplete ? "Completed" : isNext ? "Up next" : "Locked"}
            </span>
          </button>
        );
      })}
      <p className={`${ui.muted} ${styles.disclaimer}`}>
        Demo roadmap · Milestones and rewards are illustrative, not official VELOOP rules.
      </p>
    </div>
  );
}
