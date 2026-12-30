import { expect, test } from "bun:test";
import sitemap from "@/app/sitemap";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { isNoindexed } from "@/lib/calculators/indexability";
import { computeConcrete, type ConcreteInput } from "@/components/calculator/other/concrete";
import { simpleTax, discountTax, displayAmount } from "@/components/calculator/financial/sales-tax";

const sources = {
  concrete: ["360r-10web.pdf", "CCS-1(10)_web_preview.pdf", "data_sheet-concrete%20mix%201101.pdf"],
  "sales-tax": ["pub113/", "coupons_and_food_stamps.htm", "coupons-and-other-discounts"],
};

test("the two final guides, metadata, visible FAQs and sitemap share one review", () => {
  const rows = sitemap();
  expect(rows).toHaveLength(64);
  expect(rows.filter(r => r.url.includes("/calculators/"))).toHaveLength(41);
  for (const [id, suffixes] of Object.entries(sources)) {
    const page = CALCULATOR_MAP[id];
    const guide = EDITORIAL_GUIDES[id];
    expect(isNoindexed(id)).toBe(false);
    expect(page.seoTitle).toBe(guide.seoTitle);
    expect(page.description).toBe(guide.metaDescription);
    expect((guide.seoTitle + " | Calnivo").length).toBeLessThan(60);
    expect(guide.metaDescription.length).toBeLessThan(155);
    expect(page.seo?.example).toBe(guide.answerFirstExample);
    expect(page.seo?.formula).toBe(guide.answerFirstFormula);
    expect(page.seo?.faqs).toEqual(guide.faqs);
    expect(guide.sources).toHaveLength(3);
    suffixes.forEach((url, index) => expect(guide.sources[index].url.endsWith(url)).toBe(true));
    expect(guide.lastReviewed).toBe("2026-12-30");
    expect(page.seo?.lastReviewed).toBe(guide.lastReviewed);
    const records = rows.filter(r => r.url === "https://calnivocalc.com/calculators/" + id);
    expect(records).toHaveLength(1);
    expect(records[0].lastModified).toEqual(new Date(guide.lastReviewed));
    expect(JSON.stringify(guide)).not.toMatch(/modot.org|ksrevenue.gov|page-specific opportunity|Calnivo should|tool must disclose/);
  }
});

const pour = (changes: Partial<ConcreteInput> = {}) => computeConcrete({
  shape: "area", unit: "in", length: "180", width: "180", depth: "4", height: "4",
  diameter: "120", bagIdx: 2, quantity: "1", waste: "10", ...changes,
});

test("the patio allowance yields exactly 110 bags without hiding a real fraction", () => {
  expect(pour().bagsRounded).toBe(110);
  expect(pour({waste:"10.0001"}).bagsRounded).toBe(111);
  expect(pour({quantity:"2"}).cubicFeet).toBeCloseTo(120);
  expect(pour({depth:"10.16",unit:"cm"}).cubicFeet).toBeCloseTo(60);
  expect(pour({depth:"0.1016",unit:"m"}).cubicFeet).toBeCloseTo(60);
  for (const [bagIdx, yieldFt] of [0.30,0.45,0.60,0.675].entries()) {
    expect(pour({bagIdx}).bagYield).toBe(yieldFt);
  }
  const text = JSON.stringify(EDITORIAL_GUIDES.concrete);
  for (const phrase of ["110 bags","595 bags","892 bags","QUIKRETE","10.16 cm","0.1016 m","33.33 cubic feet","11.11 cubic yards"]) expect(text).toContain(phrase);
});

test("all shapes validate their active dimensions, quantity and waste", () => {
  for (const shape of ["slab","footing","column"] as const) {
    const result = pour({shape,length:"144"});
    expect(result.error).toBe("");
    expect(result.cubicFeet).toBeCloseTo(60);
    expect(result.cubicYardsWithWaste).toBeCloseTo(66/27);
    expect(pour({shape,width:"-1",length:"-1"}).error).toBeTruthy();
  }
  expect(pour({shape:"hole"}).cubicFeet).toBeCloseTo(26.18);
  expect(pour({shape:"hole",diameter:"-120"}).error).toBeTruthy();
  expect(pour({shape:"area",width:"",diameter:""}).error).toBe("");
  for (const quantity of ["","0","1.5","-2"]) expect(pour({quantity}).error).toContain("whole quantity");
  for (const waste of ["","-5"]) expect(pour({waste}).error).toContain("nonnegative");
  expect(pour({length:"600"}).cubicFeet+pour({length:"200",depth:"6"}).cubicFeet).toBeCloseTo(300);
});

const offer = (changes: Partial<Parameters<typeof discountTax>[0]> = {}) => discountTax({
  origPrice:"249", discountPct1:"15", discountPct2:"10", discountFixed:"", discRate:"8.25", taxBasis:"after", ...changes,
});

test("discounts keep fractional cents through tax, including half-cent display boundaries", () => {
  const receipt = offer()!;
  expect(receipt.discountedSubtotal).toBeCloseTo(190.485,6);
  expect(receipt.taxAmount).toBeCloseTo(15.7150125,7);
  expect([receipt.discountedSubtotal,receipt.taxAmount,receipt.totalSavings,receipt.finalTotal].map(displayAmount))
    .toEqual(["$190.49","$15.72","$58.52","$206.20"]);
  expect(displayAmount(190.49*1.0825)).toBe("$206.21");
  expect(offer({origPrice:"100",discRate:"8"})?.finalTotal).toBeCloseTo(82.62);
  expect(offer({origPrice:"100",discountPct1:"20",discountPct2:"",discRate:"8"})?.finalTotal).toBeCloseTo(86.40);
  const text = JSON.stringify(EDITORIAL_GUIDES["sales-tax"]);
  for (const phrase of ["$206.20","$206.21","$82.62","$86.40","$48.60","$76.40","$87.10","$104.80","New York"]) expect(text).toContain(phrase);
});

test("changing the coupon tax basis affects only the computed tax", () => {
  for (const taxBasis of ["before","after"] as const) {
    const base = {discountPct1:"0",discountPct2:"",discRate:"8%",taxBasis};
    expect(offer({...base,origPrice:"100",discountFixed:"10"})?.finalTotal).toBeCloseTo(taxBasis==="before"?98:97.20);
    expect(offer({...base,origPrice:"50",discountFixed:"5"})?.finalTotal).toBeCloseTo(taxBasis==="before"?49:48.60);
    expect(offer({...base,origPrice:"50",discountFixed:"60"})?.finalTotal).toBe(taxBasis==="before"?4:0);
  }
  expect(simpleTax("80","8","before")!.total - 10).toBeCloseTo(76.4);
  expect(simpleTax("60","8","before")!.total + 40).toBeCloseTo(104.8);
});

test("simple tax supports grouped dollars and reverse receipts, rejects malformed input", () => {
  expect(simpleTax("$1,000.00","8%","before")?.total).toBe(1080);
  expect(simpleTax("108","8","after")?.net).toBeCloseTo(100);
  expect(simpleTax("87.10","8.875","after")?.net).toBeCloseTo(80);
  expect(simpleTax("0","0","after")?.total).toBe(0);
  for (const value of ["", "1,02","-1","abc","1..4","1e2"]) {
    expect(simpleTax(value,"8","before")).toBeNull();
    expect(simpleTax("100",value,"after")).toBeNull();
    expect(offer({discRate:value})).toBeNull();
  }
  for (const value of ["101","-1","x"]) {
    expect(offer({discountPct1:value})).toBeNull();
    expect(offer({discountPct2:value})).toBeNull();
  }
  expect(offer({discountFixed:"-2"})).toBeNull();
  expect(offer({origPrice:""})).toBeNull();
  expect(offer({discountPct1:"100"})?.finalTotal).toBe(0);
});
