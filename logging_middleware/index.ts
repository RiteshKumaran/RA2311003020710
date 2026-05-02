export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";
export type LogPackage = "component" | "hook" | "page" | "state" | "store" | "auth" | "config" | "middleware" | "utils";
export type LogStack = "backend" | "frontend";

export const log = async (stack: LogStack, level: LogLevel, pkg: LogPackage, message: string) => {
  try {
    const token = (import.meta as any).env?.VITE_ACCESS_TOKEN || "";

    const response = await fetch("/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        stack: stack,
        level: level,
        package: pkg,
        message: message
      })
    });

    if (!response.ok) {
      console.warn("Log failed", response.status);
    }
  } catch (error) {
    console.error("Log error", error);
  }
};
