import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallBadge } from "../ToolCallBadge";

afterEach(cleanup);

// str_replace_editor — pending states
test("str_replace_editor create pending shows Creating", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "src/components/Button.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("str_replace_editor create done shows Created", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "src/components/Button.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Created Button.tsx")).toBeDefined();
});

test("str_replace_editor str_replace pending shows Editing", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "str_replace", path: "src/components/Button.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Editing Button.tsx")).toBeDefined();
});

test("str_replace_editor str_replace done shows Edited", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "str_replace", path: "src/components/Button.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Edited Button.tsx")).toBeDefined();
});

test("str_replace_editor insert pending shows Editing", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "insert", path: "src/components/Button.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Editing Button.tsx")).toBeDefined();
});

test("str_replace_editor view pending shows Reading", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "view", path: "src/components/Button.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Reading Button.tsx")).toBeDefined();
});

test("str_replace_editor view done shows Read", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "view", path: "src/components/Button.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Read Button.tsx")).toBeDefined();
});

test("str_replace_editor undo_edit pending shows Undoing edit to", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "undo_edit", path: "src/components/Button.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Undoing edit to Button.tsx")).toBeDefined();
});

test("str_replace_editor undo_edit done shows Undid edit to", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "undo_edit", path: "src/components/Button.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Undid edit to Button.tsx")).toBeDefined();
});

// file_manager
test("file_manager rename pending shows Renaming", () => {
  render(
    <ToolCallBadge
      toolName="file_manager"
      args={{ command: "rename", path: "src/old.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Renaming old.tsx")).toBeDefined();
});

test("file_manager rename done shows Renamed", () => {
  render(
    <ToolCallBadge
      toolName="file_manager"
      args={{ command: "rename", path: "src/old.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Renamed old.tsx")).toBeDefined();
});

test("file_manager delete pending shows Deleting", () => {
  render(
    <ToolCallBadge
      toolName="file_manager"
      args={{ command: "delete", path: "src/old.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Deleting old.tsx")).toBeDefined();
});

test("file_manager delete done shows Deleted", () => {
  render(
    <ToolCallBadge
      toolName="file_manager"
      args={{ command: "delete", path: "src/old.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(screen.getByText("Deleted old.tsx")).toBeDefined();
});

// Filename extraction
test("extracts basename from nested path", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "src/components/ui/Card.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("Creating Card.tsx")).toBeDefined();
});

test("handles flat path with no directory", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "view", path: "index.ts" }}
      state="call"
    />
  );
  expect(screen.getByText("Reading index.ts")).toBeDefined();
});

// Fallbacks
test("unknown toolName falls back to toolName", () => {
  render(
    <ToolCallBadge toolName="some_other_tool" args={{}} state="call" />
  );
  expect(screen.getByText("some_other_tool")).toBeDefined();
});

test("unknown str_replace_editor command falls back to toolName", () => {
  render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "unknown_cmd", path: "foo.tsx" }}
      state="call"
    />
  );
  expect(screen.getByText("str_replace_editor")).toBeDefined();
});

// Visual state indicators
test("pending state shows spinner", () => {
  const { container } = render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "App.tsx" }}
      state="call"
    />
  );
  const svg = container.querySelector("svg");
  expect(svg).not.toBeNull();
  expect(svg!.getAttribute("class")).toContain("animate-spin");
});

test("done state shows green dot and no spinner", () => {
  const { container } = render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "App.tsx" }}
      state="result"
      result="ok"
    />
  );
  expect(container.querySelector(".bg-emerald-500")).not.toBeNull();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("result state with falsy result still shows spinner", () => {
  const { container } = render(
    <ToolCallBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "App.tsx" }}
      state="result"
      result={null}
    />
  );
  expect(container.querySelector(".animate-spin")).not.toBeNull();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});
