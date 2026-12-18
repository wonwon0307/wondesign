"use client";

import { useState } from "react";
import { Pressable } from "@wondesign/ui/Pressable";

import { styles } from "./styles.css";

export function DisabledButtonDemo() {
  const [clicked, setClicked] = useState<boolean>(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 5000);
  };

  return (
    <>
      <Pressable
        onClick={handleClick}
        isDisabled={clicked}
        className={styles.button}
      >
        {clicked ? "Clicked!" : "Active"}
      </Pressable>
      <Pressable isDisabled onClick={handleClick} className={styles.button}>
        Disabled
      </Pressable>
    </>
  );
}
