/** Suggested in this order: common providers first, with the Swiss ones near the top. */
const DOMAINS = [
  "gmail.com",
  "outlook.com",
  "bluewin.ch",
  "gmx.ch",
  "icloud.com",
  "hotmail.com",
  "proton.me",
  "yahoo.com",
  "hispeed.ch",
  "sunrise.ch",
  "gmx.net",
  "gmx.de",
  "live.com",
  "protonmail.com",
  "me.com",
  "web.de",
];

/**
 * Domains that are practically always a slip. Some of them belong to strangers who would
 * receive the reply, so they are rejected. Real alternatives stay out: outlook.co, for
 * example, is Microsoft's.
 */
const TYPOS: Record<string, string[]> = {
  "gmail.com": [
    ...["gmial.com", "gmai.com", "gmal.com", "gmil.com", "gamil.com", "gmali.com", "gimail.com"],
    ...["gmaill.com", "gnail.com", "gmail.co", "gmail.cm", "gmail.om", "gmail.net"],
    ...["gmail.ch", "gmail.de", "gmail.fr"],
  ],
  "hotmail.com": ["hotmial.com", "hotmal.com", "hotmai.com", "hotmil.com", "hotmaill.com"],
  "outlook.com": ["outlok.com", "outloo.com", "outlock.com", "oulook.com", "outllook.com"],
  "icloud.com": ["iclod.com", "icoud.com", "iclould.com", "icloud.ch"],
  "yahoo.com": ["yaho.com", "yahooo.com", "yhoo.com"],
  "bluewin.ch": ["blewin.ch", "bluwin.ch", "bluewn.ch", "bluwein.ch", "bluewin.com"],
};

const TYPO_TARGETS = new Map(
  Object.entries(TYPOS).flatMap(([target, typos]) => typos.map((typo) => [typo, target] as const))
);

/** Endings that don't exist, so this is safe to reject for any domain. */
const BROKEN_ENDINGS: Record<string, string> = {
  con: "com",
  cmo: "com",
  ocm: "com",
  comm: "com",
  coom: "com",
  vom: "com",
  xom: "com",
  cpm: "com",
  hc: "ch",
};

/** Real providers one letter away from a listed one, so they don't get "corrected". */
const NOT_TYPOS = ["mail.com", "ymail.com"];

/** Shorter domains are one letter away from too many real ones, like we.com and me.com. */
const MIN_CORRECTED_LENGTH = 9;

const MAX_SUGGESTIONS = 5;

function split(email: string) {
  const at = email.indexOf("@");
  if (at < 1) return null;
  return {
    local: email.slice(0, at),
    domain: email
      .slice(at + 1)
      .trim()
      .toLowerCase(),
  };
}

/** Full addresses for the domains that start with what follows the @ so far. */
export function suggestEmails(email: string) {
  const parts = split(email);
  if (!parts || DOMAINS.includes(parts.domain)) return [];

  return DOMAINS.filter((domain) => domain.startsWith(parts.domain))
    .slice(0, MAX_SUGGESTIONS)
    .map((domain) => `${parts.local}@${domain}`);
}

/** True when one letter is missing, extra or wrong, or two neighbours are swapped. */
function isOneSlipAway(typed: string, target: string) {
  let start = 0;
  while (start < typed.length && typed[start] === target[start]) start++;

  const a = typed.slice(start);
  const b = target.slice(start);
  return (
    a.slice(1) === b ||
    a === b.slice(1) ||
    a.slice(1) === b.slice(1) ||
    (a.length > 1 && a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  );
}

/** The right domain for one that is certainly wrong, otherwise null. */
function fixDomain(domain: string) {
  const dot = domain.lastIndexOf(".");
  const ending = BROKEN_ENDINGS[domain.slice(dot + 1)];
  const repaired = dot > 0 && ending ? `${domain.slice(0, dot)}.${ending}` : domain;
  const fixed = TYPO_TARGETS.get(repaired) ?? repaired;
  return fixed === domain ? null : fixed;
}

/** Whether the address can't be right and must not be sent. */
export function isMistypedEmail(email: string) {
  const parts = split(email.trim());
  return parts !== null && fixDomain(parts.domain) !== null;
}

/** The likely intended address. Also covers slips that are only probable, so aren't rejected. */
export function correctEmail(email: string) {
  const parts = split(email);
  if (!parts || DOMAINS.includes(parts.domain) || NOT_TYPOS.includes(parts.domain)) return null;

  const fixed = fixDomain(parts.domain);
  if (fixed) return `${parts.local}@${fixed}`;

  const match = DOMAINS.find(
    (domain) => domain.length >= MIN_CORRECTED_LENGTH && isOneSlipAway(parts.domain, domain)
  );
  return match ? `${parts.local}@${match}` : null;
}
