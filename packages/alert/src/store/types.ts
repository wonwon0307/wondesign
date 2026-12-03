export type AlertType = "alert" | "confirm" | "prompt";

export type AlertRecord = {
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
} & (
  | {
      type: "alert";
      dismiss: () => void;
      remove: () => void;
    }
  | {
      type: "confirm";
      dismiss: (result?: boolean) => void;
      remove: (result?: boolean) => void;
    }
  | {
      type: "prompt";
      dismiss: (result?: string | null) => void;
      remove: (result?: string | null) => void;
    }
);
