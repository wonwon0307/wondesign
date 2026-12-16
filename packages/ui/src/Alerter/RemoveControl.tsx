import { useEffect } from "react";
import { useAlert } from "@wondesign/headless/Alert";

export function RemoveControl({ remove }: { remove: () => void }) {
  const { status } = useAlert();

  useEffect(() => {
    if (status === "closed") {
      remove();
    }
  }, [status, remove]);

  return null;
}
