import { IdentityPanel } from "./IdentityPanel";

export function DeskPanel() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">
        Your workspace — click the monitor, notebook, documents, or keyboard for
        related sections.
      </p>
      <IdentityPanel />
    </div>
  );
}
