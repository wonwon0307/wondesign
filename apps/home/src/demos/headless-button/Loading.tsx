"use client";

import { useState } from "react";
import { Pressable } from "@wondesign/ui/Pressable";

import { styles } from "./styles.css";

export function LoadingButtonDemo() {
  const [isSaving, setIsSaving] = useState(false);

  const save = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 5000);
  };

  return (
    <Pressable isLoading={isSaving} onClick={save} className={styles.button}>
      {isSaving ? "Saving…" : "Save"}
    </Pressable>
  );
}
