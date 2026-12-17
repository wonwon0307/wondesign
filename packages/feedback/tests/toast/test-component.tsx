import { useToastStore } from "@/toast/hook";

export function TestComponent({
  maxPerPosition = 5,
}: Readonly<{ maxPerPosition?: number }>) {
  const toasts = useToastStore({ maxPerPosition });

  return (
    <div>
      {toasts["top-right"]?.map((toast, index) => (
        <div
          key={`top-right-${index}`} // NOSONAR: test component
        >
          <span>Type: {toast.type}</span>
          <span>Status: {toast.isOpen ? "Open" : "Closed"}</span>
          <span>Position: top-right</span>
          <span>Message: {toast.message}</span>
          {toast.description && <span>Description: {toast.description}</span>}
          <button onClick={() => toast.dismiss()}>
            Dismiss {toast.message}
          </button>
          <button onClick={() => toast.remove()}>Remove {toast.message}</button>
        </div>
      ))}
      {toasts["bottom-right"]?.map((toast, index) => (
        <div
          key={`bottom-right-${index}`} // NOSONAR: test component
        >
          <span>Type: {toast.type}</span>
          <span>Status: {toast.isOpen ? "Open" : "Closed"}</span>
          <span>Position: bottom-right</span>
          <span>Message: {toast.message}</span>
          {toast.description && <span>Description: {toast.description}</span>}
          <button onClick={() => toast.dismiss()}>
            Dismiss {toast.message}
          </button>
          <button onClick={() => toast.remove()}>Remove {toast.message}</button>
        </div>
      ))}
    </div>
  );
}
