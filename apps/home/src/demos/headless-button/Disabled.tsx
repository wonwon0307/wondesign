"use client";

import { Pressable } from "@wondesign/ui/Pressable";
import { toast } from "@wondesign/ui/Toast";

import { styles } from "./styles.css";

export function DisabledButtonDemo() {
  return (
    <>
      <Pressable
        onClick={() => toast("Clicked", { position: "bottom-center" })}
        className={styles.button}
      >
        Active
      </Pressable>
      <Pressable
        isDisabled
        onClick={() => toast("Clicked", { position: "bottom-center" })}
        className={styles.button}
      >
        Disabled
      </Pressable>
    </>
  );
}
