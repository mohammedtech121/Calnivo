import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";

const articles = readdirSync("src/app/blog", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

test("the existing article collection is covered", () => {
  expect(articles.length).toBeGreaterThanOrEqual(14);
});

for (const slug of articles) {
  test(slug + " credits the article writer separately from the reviewer", () => {
    const source = readFileSync("src/app/blog/" + slug + "/page.tsx", "utf8");
    const meta = source.split("export const metadata = {")[1].split("\n};")[0];
    expect(meta).toContain('authors: [{ name: "Mohammed Khan" }]');
    expect(source).toMatch(/"?author"?:\s*\{[^}]*"?name"?:\s*"Mohammed Khan"/);
    expect(source).toContain('author="Mohammed Khan"');
    expect(source).toContain('reviewer="Hammad Khan"');
  });
}

test("About distinguishes writing from editorial review without assigning policy authorship", () => {
  const text = readFileSync("src/app/about/page.tsx", "utf8").replace(/\s+/g, " ");
  expect(text).toContain("Mohammed Khan writes our blog articles. Hammad Khan reviews them for clarity and accuracy.");
  expect(text).toContain("Mohammed builds and maintains the calculators and writes their explanations and worked examples.");
  expect(text).toContain("Hammad plans new calculators and reviews articles. He checks the sources, calculations and wording.");
  expect(text).toContain("The review credit on each article refers to editorial review by a co-founder. We do not claim independent medical or financial review.");
  expect(text).not.toContain("on the blog and legal pages");
  expect(text).not.toContain("reviewed by one named founder");
});
