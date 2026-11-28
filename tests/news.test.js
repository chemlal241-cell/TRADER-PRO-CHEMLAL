const test = require("node:test");
const assert = require("node:assert/strict");
const { severityFor } = require("../api/news");

test("classifies high-impact US releases", () => {
  for (const title of [
    "US CPI rises more than expected",
    "Core PCE price index report",
    "Nonfarm Payrolls beat forecasts",
    "FOMC rate decision announced"
  ]) {
    assert.equal(severityFor(title, "macro").severity, "high", title);
  }
});

test("does not classify unrelated words containing release keywords", () => {
  assert.equal(severityFor("The capital city update", "gold").severity, "low");
  assert.equal(severityFor("NFP-related market recap", "gold").severity, "high");
});

test("keeps macro headlines at least medium when not high impact", () => {
  assert.equal(severityFor("US manufacturing activity improves", "macro").severity, "medium");
});

test("handles missing titles safely", () => {
  assert.equal(severityFor("", "gold").severity, "low");
});
