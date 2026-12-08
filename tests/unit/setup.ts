import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vitest runs with globals off, so register RTL's cleanup explicitly.
afterEach(() => cleanup());
