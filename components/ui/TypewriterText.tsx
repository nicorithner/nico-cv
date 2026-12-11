import type { CSSProperties } from "react";
import styles from "./TypewriterText.module.scss";

const START_DELAY = 0.3; // seconds before the first letter
const STEP = 0.12; // seconds per letter

export const TypewriterText = ({
  words,
  className,
}: {
  words: string;
  className?: string;
}) => {
  const wordsArray = words.split(" ");
  const lastIndex = words.replace(/ /g, "").length - 1;
  let charIndex = 0;

  return (
    <div className={`${styles.wrapper}${className ? ` ${className}` : ""}`}>
      <div className={styles.inner}>
        {/* Letters are pre-rendered (hidden) so the layout never shifts */}
        <div className={styles.words}>
          <span className={styles.srOnly}>{words}</span>
          {wordsArray.map((word, wordIdx) => (
            <span
              key={word + wordIdx}
              aria-hidden="true"
              className={wordIdx >= 1 ? styles.wordBrand : styles.word}
            >
              {[...word].map((char) => {
                const i = charIndex++;
                return (
                  <span
                    key={i}
                    className={`${styles.char}${i === lastIndex ? ` ${styles.last}` : ""}`}
                    style={
                      {
                        "--delay": `${(START_DELAY + i * STEP).toFixed(2)}s`,
                        "--step": `${STEP}s`,
                      } as CSSProperties
                    }
                  >
                    {char}
                  </span>
                );
              })}
              {wordIdx < wordsArray.length - 1 && " "}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
