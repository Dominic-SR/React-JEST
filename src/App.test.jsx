import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("renders greeting message", () => {
  render(<App name="Luna" />);

  // Check if text appears in the document
  const element = screen.getByText("Hello, Luna!");
  expect(element).toBeInTheDocument();
});
