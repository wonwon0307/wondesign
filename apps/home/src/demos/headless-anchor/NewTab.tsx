import { Anchor } from "@wondesign/ui/Anchor";

import { styles } from "./styles.css";

export function NewTabAnchorDemo() {
  return (
    <>
      <Anchor href="https://github.com/wonwon0307" className={styles.anchor}>
        External
      </Anchor>
      <Anchor href="#" className={styles.anchor}>
        Internal
      </Anchor>
      <Anchor
        href="https://github.com/wonwon0307"
        openInNewTab={false}
        className={styles.anchor}
      >
        External, same tab
      </Anchor>
      <Anchor href="#" openInNewTab className={styles.anchor}>
        Internal, new tab
      </Anchor>
    </>
  );
}
