import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { CitySelector } from "@/components/city-selector";

describe("CitySelector", () => {
  it("renders the supported cities in order", () => {
    render(<CitySelector onSelect={vi.fn()} />);

    expect(
      screen.getAllByRole("button").map((button) => button.getAttribute("aria-label")),
    ).toEqual([
      "Choose Andhra Pradesh",
      "Choose Bengaluru (Karnataka)",
      "Choose Chennai (Tamil Nadu)",
    ]);
    expect(
      screen.getByText("Tech campuses, management schools, and liberal arts."),
    ).toBeInTheDocument();
  });

  it("reports and highlights the selected city", () => {
    const onSelect = vi.fn();
    render(<CitySelector onSelect={onSelect} />);

    const bengaluruCard = screen.getByRole("button", { name: "Choose Bengaluru (Karnataka)" });
    fireEvent.click(bengaluruCard);

    expect(onSelect).toHaveBeenCalledWith("Bengaluru (Karnataka)");
    expect(bengaluruCard).toHaveAttribute("aria-pressed", "true");
    expect(bengaluruCard).toHaveClass("is-selected");
  });
});
