import { Anchor } from "@wondesign/ui/Anchor";

import { styles } from "./styles.css";

export function DisabledAnchorDemo() {
  return (
    <>
      <Anchor href="#" className={styles.anchor}>
        Available
      </Anchor>
      <Anchor href="#" isDisabled className={styles.anchor}>
        Disabled
      </Anchor>
    </>
  );
}
