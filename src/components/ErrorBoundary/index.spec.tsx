/* eslint-disable react/react-in-jsx-scope */
import { datadogRum } from "@datadog/browser-rum";
import { render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import ErrorBoundary from "./index";

const Boom = () => {
  throw new Error("boom");
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

it("renders its children when nothing throws", () => {
  render(
    <ErrorBoundary>
      <p>fine</p>
    </ErrorBoundary>
  );
  expect(screen.getByText("fine")).toBeInTheDocument();
});

// Known bug MKT-19732: componentDidCatch throws again, so the failure screen is removed.
// The day it is fixed this test goes red: replace it with a check that the screen is shown.
it("known bug MKT-19732: a child error removes the failure screen", () => {
  expect(() =>
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    )
  ).toThrow();
  expect(screen.queryByText("Something went wrong.")).not.toBeInTheDocument();
});

it("reports a child error to Datadog", () => {
  try {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );
  } catch {
    /* componentDidCatch rethrows */
  }
  expect(datadogRum.addError).toHaveBeenCalledWith(
    expect.objectContaining({ message: "boom" })
  );
});
