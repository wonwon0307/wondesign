import { useAlertStore } from "@/alert/hook";

export function TestComponent() {
  const alert = useAlertStore();

  if (!alert) return <div>No Active Alert</div>;

  return (
    <div>
      <span>Type: {alert.type}</span>
      <span>Status: {alert.isOpen ? "Open" : "Closed"}</span>
      <span>{alert.title}</span>
      <span>{alert.message}</span>
      <button onClick={() => alert.dismiss()}>Dismiss</button>
      <button onClick={() => alert.remove()}>Remove</button>
    </div>
  );
}
