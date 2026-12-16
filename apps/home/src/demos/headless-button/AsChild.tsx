"use client";

import { Button } from "@wondesign/ui/Button";
import { Pressable } from "@wondesign/ui/Pressable";
import { toast } from "@wondesign/ui/Toast";

export function AsChildButtonDemo() {
  return (
    <Pressable
      asChild
      onClick={() => toast("Saved", { position: "bottom-center" })}
      style={{ backgroundColor: "green", borderColor: "green" }}
    >
      <Button>Save</Button>
    </Pressable>
  );
}
