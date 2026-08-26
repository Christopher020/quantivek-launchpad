import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import PackageDetail from "@/pages/PackageDetail";
import { VERTICALS, entryPriceNgn, formatNaira, getVertical } from "@/lib/packages";

function renderPackage(slug: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/packages/${slug}`]}>
        <Routes>
          <Route path="/packages/:slug" element={<PackageDetail />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("packages data", () => {
  it("stores every price as a positive integer number of naira", () => {
    for (const vertical of VERTICALS) {
      for (const tier of vertical.tiers) {
        expect(Number.isInteger(tier.priceNgn), `${vertical.slug}/${tier.id}`).toBe(true);
        expect(tier.priceNgn).toBeGreaterThan(0);
        if (tier.priceUsd !== undefined) {
          expect(Number.isInteger(tier.priceUsd), `${vertical.slug}/${tier.id}`).toBe(true);
        }
      }
    }
  });

  it("has six verticals with unique slugs and unique tier ids", () => {
    expect(VERTICALS).toHaveLength(6);
    expect(new Set(VERTICALS.map((v) => v.slug)).size).toBe(6);
    for (const vertical of VERTICALS) {
      expect(new Set(vertical.tiers.map((t) => t.id)).size).toBe(vertical.tiers.length);
      expect(vertical.faq.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("formats naira with no decimals", () => {
    expect(formatNaira(450000)).toBe("₦450,000");
    expect(formatNaira(3500000)).toBe("₦3,500,000");
  });

  it("derives the entry price from a real tier, ignoring monthly retainers", () => {
    for (const vertical of VERTICALS) {
      const entry = entryPriceNgn(vertical);
      const oneOffPrices = vertical.tiers.filter((t) => !t.isMonthly).map((t) => t.priceNgn);
      expect(oneOffPrices).toContain(entry);
    }
    expect(entryPriceNgn(getVertical("fashion")!)).toBe(450000);
    // Infrastructure's ₦250,000 Managed retainer is cheaper but must not be the entry figure.
    expect(entryPriceNgn(getVertical("infrastructure")!)).toBe(300000);
  });
});

describe("vertical page", () => {
  it("renders the hero, exact figures and enquiry links for a vertical", () => {
    renderPackage("fashion");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Fashion Brands & Houses");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    expect(screen.getByText("₦450,000")).toBeInTheDocument();
    expect(screen.getByText("₦950,000")).toBeInTheDocument();
    expect(screen.getByText("₦2,200,000")).toBeInTheDocument();

    const startLinks = screen.getAllByRole("link", { name: /Start this/ });
    expect(startLinks).toHaveLength(3);
    expect(startLinks[0]).toHaveAttribute("href", "/contact?package=fashion&tier=lookbook");

    const whatsapp = screen.getAllByRole("link", { name: /Ask on WhatsApp/ })[0];
    expect(whatsapp).toHaveAttribute("href", expect.stringContaining("wa.me/2347012528929"));
  });

  it("prefixes a non-exact tier with 'from' and shows USD as a secondary figure", () => {
    const { unmount } = renderPackage("education");
    const campus = screen.getByText("₦3,500,000").closest("dd");
    expect(campus).not.toBeNull();
    expect(within(campus as HTMLElement).getByText("from")).toBeInTheDocument();
    unmount();

    renderPackage("startups");
    expect(screen.getByText("$350")).toBeInTheDocument();
    expect(screen.getByText("$3,400")).toBeInTheDocument();
  });

  it("renders every process stage and exclusion", () => {
    renderPackage("healthcare");
    expect(screen.getByRole("heading", { name: "Scope" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Launch & handover" })).toBeInTheDocument();
    expect(
      screen.getByText(/Photography, copywriting, logo and brand identity design\./),
    ).toBeInTheDocument();
  });

  it("falls back to a not-found state for an unknown slug", () => {
    renderPackage("does-not-exist");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Package not found");
  });
});
