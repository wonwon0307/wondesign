"use client";

import { useState } from "react";
import { Pressable } from "@wondesign/ui/Pressable";

import { styles } from "./styles.css";

export function SubmitButtonDemo() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        name="message"
        aria-label="Message"
        placeholder="Type, then press Enter"
        className={styles.input}
        disabled={isSent}
        required
        // blocks a message of only spaces
        pattern=".*\S.*"
      />
      <Pressable type="submit" isDisabled={isSent} className={styles.button}>
        {isSent ? "Sent!" : "Send"}
      </Pressable>
    </form>
  );
}
