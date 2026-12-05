import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AppShell from "@/AppShell";

describe("branch contact buttons", () => {
  it.each([
    ["/saharanpur-snooker-club", "Saharanpur", "+916395720072"],
    ["/saharanpur-snooker-club/", "Saharanpur", "+916395720072"],
    ["/indirapuram-pool-club/", "Indirapuram", "+918920393482"],
    ["/", "Indirapuram", "+918920393482"],
    ["/contact", "Indirapuram", "+918920393482"],
  ])("routes contacts on %s to %s", (path, branch, phone) => {
    render(
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppShell />
      </MemoryRouter>,
    );

    if (path.includes("-club")) {
      expect(screen.getByRole("heading", { level: 1, name: `${branch} Club` })).toBeInTheDocument();
    }
    const callName = `Call ${branch} branch`;
    const nav = within(screen.getByRole("navigation", { name: "Main navigation" }));
    expect(nav.getByRole("link", { name: callName })).toHaveAttribute("href", `tel:${phone}`);
    expect(screen.getAllByRole("link", { name: callName })).toHaveLength(2);
    for (const link of screen.getAllByRole("link", { name: callName })) {
      expect(link).toHaveAttribute("href", `tel:${phone}`);
    }
    expect(screen.getByRole("link", { name: `WhatsApp ${branch} branch` }))
      .toHaveAttribute("href", `https://wa.me/${phone.slice(1)}`);

    fireEvent.click(nav.getByRole("button", { name: "Toggle menu" }));
    const menuAndHeaderCalls = nav.getAllByRole("link", { name: callName });
    expect(menuAndHeaderCalls).toHaveLength(2);
    for (const link of menuAndHeaderCalls) {
      expect(link).toHaveAttribute("href", `tel:${phone}`);
    }
  });
});
