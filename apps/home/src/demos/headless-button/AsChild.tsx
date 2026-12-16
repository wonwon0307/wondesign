"use client";

import { Button } from "@wondesign/ui/Button";
import { toast } from "@wondesign/ui/Toast";

export function AsChildButtonDemo() {
  return (
    <Button
      onClick={() => toast("Saved", { position: "bottom-center" })}
      style={{ backgroundColor: "green", borderColor: "green" }}
    >
      Save
    </Button>
  );
}
