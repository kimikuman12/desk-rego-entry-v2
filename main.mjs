// REGO DESK v2 — campaign status for the make.fun spec-rego desk round.
// Plain Node, no input, no network, no dependencies.

const campaign = {
  slug: "desk-spec-rego-20261218",
  name: "Rego in JavaScript desk round: Friday 18 December 2026",
  campaign: "spec-rego",
  schema: "makefun/desk-entry/v1",
  rewardUsd: 250,
  closes: "2026-12-25T12:00Z",
  reference: "OPA v1.23.0",
  leavesLanded: 37,
  wavesPosted: [1, 2],
  leavesPerPullRequest: 1,
};

const rules = [
  "1 leaf per pull request",
  "first valid PR per leaf gets the credit",
  "hidden cases judged against OPA v1.23.0",
  "DESK.json at repo root declares the desk/v1 entry",
];

console.log("REGO DESK v2 — one leaf at a time until JavaScript speaks Rego");
console.log("");
console.log(`bounty:    ${campaign.name}`);
console.log(`slug:      ${campaign.slug}`);
console.log(`campaign:  ${campaign.campaign} (${campaign.schema})`);
console.log(`reward:    $${campaign.rewardUsd} (free entry)`);
console.log(`closes:    ${campaign.closes}`);
console.log(`reference: ${campaign.reference}`);
console.log("");
console.log(
  `status: ${campaign.leavesLanded} leaves landed, ` +
    `waves ${campaign.wavesPosted.join("-")} posted, ` +
    `${campaign.leavesPerPullRequest} leaf per pull request`
);
console.log("");
console.log("leaf-credit rules:");
for (const rule of rules) {
  console.log(`  - ${rule}`);
}
console.log("");
console.log(
  "next: claim an unlanded leaf from waves 1-2, match OPA v1.23.0 " +
    "semantics in JavaScript, and open a single-leaf PR before the " +
    "2026-12-25T12:00Z close."
);
