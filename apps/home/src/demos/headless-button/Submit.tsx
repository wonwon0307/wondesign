"use client";

import { Pressable } from "@wondesign/ui/Pressable";
import { toast } from "@wondesign/ui/Toast";

import { styles } from "./styles.css";

export function SubmitButtonDemo() {
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = new FormData(event.currentTarget).get("message");

    if (typeof message !== "string" || String(message).trim() === "") {
      toast.error("Message is required", { position: "bottom-center" });
      return;
    }

    toast(`Sent: ${message}`, { position: "bottom-center" });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        name="message"
        aria-label="Message"
        placeholder="Type, then press Enter"
        className={styles.input}
      />
      <Pressable type="submit" className={styles.button}>
        Send
      </Pressable>
    </form>
  );
}
