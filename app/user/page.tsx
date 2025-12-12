"use client";
import { ModeToggle } from "@/components/user/ModeToggle";
import { useTheme } from "next-themes";
import React from "react";

const User = () => {
  const { theme, setTheme, systemTheme } = useTheme();

  // Resolve system theme when theme = "system"
  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="p-4 space-y-4">
      <p className="text-xl font-semibold">User Page</p>

      {/* Show current theme */}
      <p className="text-sm opacity-80">
        Current Theme: <strong>{currentTheme}</strong>
      </p>

      {/* Mode Toggle Button */}
      <ModeToggle />

      {/* Extra: Buttons to manually set theme */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => setTheme("light")}
          className="px-3 py-2 rounded-md border"
        >
          Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          className="px-3 py-2 rounded-md border"
        >
          Dark
        </button>
        <button
          onClick={() => setTheme("system")}
          className="px-3 py-2 rounded-md border"
        >
          System
        </button>
      </div>
    </div>
  );
};

export default User;
