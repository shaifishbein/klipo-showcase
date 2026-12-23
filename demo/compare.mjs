// Standalone illustration, not Klipo production code.
const normalize = value =>
  typeof value === "string" ? value.trim().toLocaleLowerCase("en-US") : "";

const identityFields = ["brand", "model", "variant"];

export function classifyOffer(target, offer) {
  const pairs = identityFields.map(field => [
    normalize(target[field]), normalize(offer[field])
  ]);

  // Known conflicts take precedence over missing information.
  if (pairs.some(([expected, actual]) => expected && actual && expected !== actual)) {
    return "excluded";
  }
  if (pairs.some(([expected, actual]) => !expected || !actual)) {
    return "review";
  }
  if (!Number.isFinite(offer.price) || offer.price <= 0 || offer.currency !== target.currency) {
    return "review";
  }
  return "comparable";
}

export function compareOffers(target, offers) {
  const groups = { comparable: [], review: [], excluded: [] };
  for (const offer of offers) {
    groups[classifyOffer(target, offer)].push(offer);
  }
  groups.comparable.sort((a, b) => a.price - b.price);
  const prices = groups.comparable.map(offer => offer.price);
  return {
    ...groups,
    range: prices.length ? { min: prices[0], max: prices.at(-1) } : null,
  };
}
