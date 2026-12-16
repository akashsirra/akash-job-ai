// These labels are shared with the local smoke test so final actions cannot
// accidentally re-enter the navigation allow-list.
const FINAL_RE = /^(submit|submit application|send application|finish application|complete application|apply now|send my application|review (?:and|&) submit(?: application)?)$/i;
const NEXT_RE = /^(next|continue|continue application|save and continue|next step|review application|proceed|go to next|save & continue)$/i;

module.exports = { FINAL_RE, NEXT_RE };
