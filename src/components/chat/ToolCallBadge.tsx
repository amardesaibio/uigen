import { Loader2 } from "lucide-react";

interface ToolCallBadgeProps {
  toolName: string;
  args: Record<string, unknown>;
  state: string;
  result?: unknown;
}

function getToolLabel(
  toolName: string,
  args: Record<string, unknown>,
  isPending: boolean
): string {
  const filename =
    ((args.path as string) || "").split("/").filter(Boolean).at(-1) ?? "";
  const command = (args.command as string) || "";

  switch (toolName) {
    case "str_replace_editor":
      switch (command) {
        case "create":
          return isPending ? `Creating ${filename}` : `Created ${filename}`;
        case "str_replace":
        case "insert":
          return isPending ? `Editing ${filename}` : `Edited ${filename}`;
        case "view":
          return isPending ? `Reading ${filename}` : `Read ${filename}`;
        case "undo_edit":
          return isPending
            ? `Undoing edit to ${filename}`
            : `Undid edit to ${filename}`;
        default:
          return toolName;
      }
    case "file_manager":
      switch (command) {
        case "rename":
          return isPending ? `Renaming ${filename}` : `Renamed ${filename}`;
        case "delete":
          return isPending ? `Deleting ${filename}` : `Deleted ${filename}`;
        default:
          return toolName;
      }
    default:
      return toolName;
  }
}

export function ToolCallBadge({
  toolName,
  args,
  state,
  result,
}: ToolCallBadgeProps) {
  const isPending = !(state === "result" && result);
  const label = getToolLabel(toolName, args, isPending);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isPending ? (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
          <span className="text-neutral-700">{label}</span>
        </>
      ) : (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-neutral-700">{label}</span>
        </>
      )}
    </div>
  );
}
