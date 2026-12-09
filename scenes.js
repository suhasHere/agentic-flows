// The real-world view of each step, layered over the call flows in data.js.
// Company names are illustrative. They make the roles concrete, and do not imply
// that any of these companies supports these specifications.

// organizations: label and colour token
const ORGS = {
  maya: ['Maya', '--o-maya'],
  google: ['Google', '--o-google'],
  muse: ['Muse', '--o-muse'],
  expedia: ['Expedia', '--o-expedia'],
  airbnb: ['Airbnb', '--o-airbnb'],
  paypal: ['PayPal', '--o-paypal'],
  indep: ['Independent', '--o-indep'],
};

// actors: name, what it is, organization, icon, and its name in the specifications
const ACTORS = {
  maya: ['Maya', 'The person who is moving', 'maya', 'person', 'Maya'],
  phone: ['Maya\'s phone', 'Holds a key only Maya\'s fingerprint unlocks', 'maya', 'phone', 'Maya\'s phone'],
  google: ['Google', 'Where Maya signs in', 'google', 'id', 'Maya\'s OP'],
  muse: ['Muse', 'Maya\'s personal AI agent', 'muse', 'agent', 'Pip'],
  museas: ['Muse\'s permit server', 'Issues permits for Muse', 'muse', 'server', 'AS-P'],
  attester: ['Muse\'s token issuer', 'Hands out anonymous tokens', 'muse', 'server', 'Delegation Attester'],
  expedia: ['Expedia\'s trip agent', 'Plans the move for Muse', 'expedia', 'agent', 'Atlas'],
  expplat: ['Expedia\'s platform', 'Runs Expedia\'s agents', 'expedia', 'server', 'Atlas\'s platform'],
  housing: ['Expedia\'s housing agent', 'Finds the flat', 'expedia', 'agent', 'Housing agent'],
  scouts: ['8 scouts', 'Expedia agents that search listings', 'expedia', 'agents', 'Scouts'],
  airtool: ['Airbnb\'s search tool', 'An AI tool for listings', 'airbnb', 'tool', 'Listings MCP server'],
  airas: ['Airbnb\'s permit server', 'Issues permits for the tool', 'airbnb', 'server', 'Listings AS'],
  airup: ['Airbnb\'s data service', 'The tool calls it for some answers', 'airbnb', 'cloud', 'Upstream API'],
  ppas: ['PayPal\'s permit server', 'Issues PayPal permits', 'paypal', 'server', 'AS-B'],
  ppagent: ['PayPal\'s account agent', 'Handles closing the account', 'paypal', 'agent', 'Ledger'],
  ppsvc: ['PayPal\'s services', 'Inside PayPal', 'paypal', 'cloud', 'Bank services'],
  pppay: ['PayPal payments', 'Moves the money', 'paypal', 'cloud', 'Payment API'],
  ppco: ['PayPal\'s company agent', 'Speaks for PayPal', 'paypal', 'agent', 'Bank\'s company agent'],
  relays: ['Message relays', 'Run by others, carry messages', 'indep', 'relay', 'MOQT relays'],
  ohttp: ['Privacy relay', 'Hides who is asking', 'indep', 'relay', 'Oblivious relay'],
  rcv: ['Any service it calls', 'Muse, PayPal or a tool', 'indep', 'cloud', 'Any receiver'],
  all: ['Every party', 'Each one that acted', 'indep', 'agents', 'Every party'],
  log: ['Evidence log', 'Kept by independent witnesses', 'indep', 'log', 'Transparency log'],
  reg: ['Regulator', 'Asks months later', 'indep', 'gov', 'Regulator'],
};

// Each step: title, story, actors at [id, x%, y%], actions [from, to, short label, sentence],
// trust [who, what it must trust, why it needs that trust, how it gets it, vouched for by, state boxes in the call flow],
// and lanes: the actor for each lane of FLOWS[n].
const SCENES = {
  1: {
    title: 'Maya signs in to Muse',
    story: 'Maya is moving from Berlin to Lisbon and asks Muse, a personal AI agent, to handle it. First Maya signs in to Muse with a Google account, and allows Muse to spend up to €5,000 on the move.',
    actors: [['maya', 14, 30], ['phone', 14, 76], ['muse', 50, 30], ['museas', 50, 76], ['google', 86, 58]],
    actions: [
      ['maya', 'muse', 'Opens Muse', 'Maya opens Muse and chooses to sign in with Google.'],
      ['muse', 'google', 'Who is this?', 'Muse sends Maya to Google. Google tells Muse that this is Maya, with an identifier only Muse sees.'],
      ['maya', 'museas', 'Allows €5,000', 'Maya tells Muse\'s permit server that Muse may spend up to €5,000 on the move.'],
      ['museas', 'muse', 'Permit', 'The permit server gives Muse a permit for the move, up to €5,000, that only Muse can use.'],
      ['google', 'phone', 'Vouches for a key', 'Once, Google vouches for a key on Maya\'s phone that works only with Maya\'s fingerprint.'],
    ],
    trust: [
      ['muse', 'That the person is really Maya', 'Muse will act for Maya and spend Maya\'s money. Acting for the wrong person is the worst failure there is.', 'Google signs a statement naming Maya, addressed to Muse alone, and fresh for this sign-in.', 'google', [1]],
      ['museas', 'That the request comes from Muse, and that Maya agreed', 'It is about to hand out spending power. A request from another app, or one Maya never approved, would let someone else spend Maya\'s money.', 'Muse signs the request with its own key, and Maya approves on the permit server\'s own page, not inside Muse.', 'maya', [2]],
      ['museas', 'That only Muse can use the permit', 'Permits get copied, logged and leaked. A permit anyone could use would be as dangerous as cash.', 'The permit is tied to a key that never leaves Muse. Each use needs a fresh signature from that key.', 'muse', [3]],
      ['phone', 'That a later yes comes from Maya, not Muse', 'Muse relays every question to Maya. If Muse could answer for Maya, a misled or compromised Muse could approve anything.', 'Google vouches that a key on Maya\'s phone belongs to Maya and works only after Maya\'s fingerprint.', 'google', [4]],
    ],
    lanes: { maya: 'maya', phone: 'phone', pip: 'muse', op: 'google', asp: 'museas' },
  },
  2: {
    title: 'Muse uses a tool it has never seen',
    story: 'Muse wants to search for flats in Lisbon with Airbnb\'s search tool, which it has never used. There is no account and no setup, yet Muse needs access that works only for searching, and only at this tool.',
    actors: [['maya', 12, 76], ['muse', 30, 32], ['airtool', 62, 32], ['airas', 62, 76], ['airup', 88, 32]],
    actions: [
      ['muse', 'airtool', 'Search?', 'Muse asks the tool for listings. The tool says it needs a permit, and names the server that issues them.'],
      ['muse', 'airas', 'Here is who I am', 'Muse asks Airbnb\'s permit server for a permit. Instead of an account, Muse gives a web address where its details live.'],
      ['maya', 'airas', 'Allows search', 'Maya approves search-only access for Muse.'],
      ['airas', 'muse', 'Search permit', 'The server gives Muse a permit that works only at this tool, only for searching, and only for Muse.'],
      ['airtool', 'airup', 'Its own permit', 'If the tool needs another Airbnb service, it gets its own permit for that rather than passing Muse\'s along.'],
      ['airtool', 'muse', 'Listings', 'The tool returns listings. Muse treats them as information, never as instructions.'],
    ],
    trust: [
      ['muse', 'That it is asking the server this tool really uses', 'A fake server could hand out a permit and watch what Muse does, or trick Maya into approving something else.', 'The tool publishes which server it trusts, and that server\'s published details confirm its name.', 'airtool', [1]],
      ['airas', 'That this really is Muse, with no account', 'It must know who will hold the permit and where to send Maya back. Otherwise anyone could claim to be Muse.', 'Muse\'s identity is a web address on Muse\'s own domain, listing Muse\'s keys and return addresses.', 'muse', [2]],
      ['airtool', 'That the permit is meant for it, and used by Muse', 'A permit for another service, or a stolen one, must not open this tool.', 'The permit names this tool alone, and is tied to Muse\'s key.', 'airas', [3]],
      ['muse', 'Nothing in the listings, as an instruction', 'Listings are written by strangers and could hide instructions aimed at an AI.', 'Only permits grant anything. Nothing a tool returns can.', null, [4]],
    ],
    lanes: { maya: 'maya', pip: 'muse', mcp: 'airtool', las: 'airas', up: 'airup' },
  },
  3: {
    title: 'Every agent proves which software it is',
    story: 'Muse will hire Expedia\'s trip agent for the move. Before anyone relies on that agent, it needs a badge that proves which software it is, separate from whom it works for.',
    actors: [['expplat', 16, 50], ['expedia', 50, 50], ['rcv', 84, 50]],
    actions: [
      ['expedia', 'expplat', 'Badge, please', 'Expedia\'s agent creates a secret key that never leaves its machine, and asks the platform it runs on for a badge.'],
      ['expplat', 'expedia', 'Badge', 'The platform checks which software is running, and issues a badge naming the agent and its key.'],
      ['expedia', 'rcv', 'Badge and proof', 'On every call, the agent shows its badge with a fresh proof made with its key, for that one request.'],
    ],
    trust: [
      ['expplat', 'That it is badging the real agent', 'A badge is only as good as its issuer\'s check. Badging an impostor would let it pass as Expedia\'s agent everywhere.', 'The platform checks the software from the machine and container it runs on.', null, [1]],
      ['rcv', 'That the caller is really Expedia\'s agent', 'Anyone can claim to be Expedia. Acting on an impostor\'s request could leak Maya\'s data or spend Maya\'s money.', 'The badge is signed by Expedia\'s platform, and the proof shows the caller holds the badge\'s key, for this request only.', 'expplat', [2]],
      ['rcv', 'Nothing about whom the agent works for', 'Expedia\'s agent works for many people. Its badge must not be mistaken for permission to act for Maya.', 'The badge carries no permissions. Permission comes separately, from Maya\'s chain of permits.', null, [2]],
    ],
    lanes: { plat: 'expplat', atlas: 'expedia', rcv: 'rcv' },
  },
  4: {
    title: 'Muse opens a conversation with Expedia',
    story: 'Muse hires Expedia\'s trip agent for the move. They talk through message relays run by others, so each side must be sure of the other end, not of the relays.',
    actors: [['muse', 16, 32], ['relays', 50, 76], ['expedia', 84, 32]],
    actions: [
      ['muse', 'expedia', 'Reads its profile', 'Muse reads Expedia\'s published profile to learn what the agent offers.'],
      ['muse', 'relays', 'Opens the task', 'Muse opens a conversation for the move, with a fresh random value and the permits Expedia will need, all signed.'],
      ['relays', 'expedia', 'Carries it', 'The relays carry the message to Expedia\'s agent.'],
      ['expedia', 'muse', 'Accepts, via the relays', 'Expedia\'s agent accepts, signing Muse\'s random value and adding one of its own, which Muse signs back.'],
    ],
    trust: [
      ['expedia', 'That the opening came from Muse, unchanged', 'Relays could alter or replay messages. Expedia must not start work on a forged or old request.', 'Muse\'s signature covers this exact message, including a fresh random value.', 'muse', [1]],
      ['muse', 'That Expedia\'s agent is live at the other end', 'A recorded reply could be replayed by someone else posing as Expedia.', 'Expedia\'s agent signs Muse\'s fresh random value, which only a live agent could do now.', 'expedia', [2]],
      ['muse', 'The profile only as a claim', 'Anyone can publish a profile saying it is Expedia.', 'Muse relies on the signed proofs that follow, not on the profile.', null, [2]],
      ['relays', 'Nothing beyond delivery', 'Relays are run by others. Trusting them with more would let them act as Muse or Expedia.', 'Everything they carry is signed end to end and bound to one message, so they can read it but not reuse it.', null, [2]],
    ],
    lanes: { pip: 'muse', relays: 'relays', atlas: 'expedia' },
  },
  5: {
    title: 'Authority is handed down the housing branch',
    story: 'Expedia\'s agent hands the flat hunt to its housing agent, which sends eight scouts to search. Each gets a smaller slice of Maya\'s €5,000, and nobody has to ask Muse\'s permit server again.',
    actors: [['museas', 12, 24], ['muse', 12, 74], ['expedia', 38, 50], ['housing', 62, 50], ['scouts', 86, 22], ['airas', 86, 84]],
    actions: [
      ['museas', 'muse', 'Root permit', 'Muse\'s permit server gives Muse a root permit for the move, up to €5,000, naming Maya only by a code name.'],
      ['muse', 'expedia', 'Housing, €1,000', 'Muse signs a narrower permit for Expedia\'s agent: housing, up to €1,000.'],
      ['expedia', 'housing', 'Deposit, €400', 'Expedia\'s agent signs a narrower one for its housing agent: a deposit, up to €400.'],
      ['housing', 'scouts', 'Search only', 'The housing agent gives each scout a permit to search, and nothing else.'],
      ['scouts', 'airas', 'Swap for a tool permit', 'Each scout shows the whole chain to Airbnb\'s permit server, and gets a short-lived permit for the search tool.'],
    ],
    trust: [
      ['expedia', 'That the housing permit really comes from Muse', 'Expedia is about to act on Maya\'s money on Muse\'s word.', 'Muse\'s signature checks against the key named in Muse\'s own root permit.', 'muse', [2]],
      ['housing', 'That each slice is smaller than the one before', 'Any agent could try to give itself, or a helper, more than it was given. Unchecked, €400 could become €5,000.', 'Each link names its parent and is signed by the agent that delegated it. The housing agent checks every link back to Muse\'s permit server.', 'museas', [3]],
      ['airas', 'That the scout really holds its link, and it is still valid', 'Chains can be copied. A copied chain must not let an outsider search, and a withdrawn one must not work at all.', 'The scout proves it holds the key its own link names, and the server checks that no link has been withdrawn.', 'museas', [4]],
    ],
    lanes: { asp: 'museas', pip: 'muse', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  6: {
    title: 'Crossing into PayPal',
    story: 'Maya\'s old account at PayPal must be closed and the balance moved. PayPal runs its own permit server and accepts no outside permit at its door, so Muse\'s authority has to become a PayPal permit.',
    actors: [['muse', 12, 26], ['museas', 12, 76], ['expedia', 38, 50], ['ppagent', 66, 24], ['ppsvc', 88, 24], ['ppas', 66, 78]],
    actions: [
      ['muse', 'museas', 'Hand-off for Expedia', 'Muse asks its permit server for a hand-off: close the account, up to €2,000, usable only by Expedia\'s agent.'],
      ['expedia', 'museas', 'Swap for a grant', 'Expedia\'s agent swaps the hand-off for a grant addressed to PayPal\'s permit server.'],
      ['expedia', 'ppas', 'Grant', 'PayPal\'s permit server checks the grant under its own rules, and issues a PayPal permit tied to Expedia\'s agent.'],
      ['expedia', 'ppagent', 'Close the account', 'Expedia\'s agent opens a conversation with PayPal\'s account agent, says whose side it is on, and agrees the terms.'],
      ['ppagent', 'ppsvc', 'Internal work', 'Inside PayPal, services pass a PayPal-only token, never Expedia\'s permit.'],
    ],
    trust: [
      ['museas', 'That only Expedia\'s agent can use the hand-off', 'A hand-off grabbed by another agent must be worthless.', 'The hand-off names Expedia\'s agent, which must prove its own identity to use it.', 'expedia', [2]],
      ['ppas', 'Muse\'s permit server, to vouch for Maya', 'PayPal has never dealt with Muse or Expedia. Its only relationship is with Maya, through an agreement with Muse\'s permit server.', 'The grant is signed by Muse\'s permit server under a key PayPal trusts by agreement, and maps to PayPal\'s own record of Maya.', 'museas', [3]],
      ['ppagent', 'Whose side each agent is on', 'Closing an account is adversarial. Each side must know it is dealing with an agent, and whom it represents, before agreeing anything.', 'Each side declares it in signed messages, and both principals confirm the same terms.', null, [4, 5]],
      ['ppsvc', 'That internal calls belong to this request', 'An outside permit passed deep inside PayPal would spread to places it does not belong.', 'A short-lived internal token carries only what each call needs.', 'ppagent', [5]],
    ],
    lanes: { pip: 'muse', asp: 'museas', atlas: 'expedia', asb: 'ppas', ledger: 'ppagent', bank: 'ppsvc' },
  },
  7: {
    title: 'Approving one transfer',
    story: 'To close the account, PayPal must move €1,520. PayPal will not move money on a general permit. It wants Maya\'s yes for exactly this transfer, and Maya decides €1,500 is right.',
    actors: [['muse', 14, 24], ['phone', 14, 76], ['maya', 40, 80], ['expedia', 40, 24], ['ppagent', 66, 24], ['pppay', 88, 24], ['ppas', 77, 76]],
    actions: [
      ['ppagent', 'pppay', 'Move €1,520', 'PayPal\'s account agent asks to move €1,520. The payment service refuses until this exact transfer is approved, in a signed challenge.'],
      ['ppagent', 'expedia', 'Approve this?', 'The account agent asks Expedia\'s agent for approval, passing the challenge on unchanged.'],
      ['expedia', 'muse', 'Ask Maya', 'Expedia\'s agent passes it to Muse, the only one who can reach Maya.'],
      ['muse', 'phone', 'Show the details', 'Maya\'s phone shows the details from the signed challenge, not words an agent wrote. Maya approves €1,500 with a fingerprint.'],
      ['ppas', 'maya', 'Confirm in PayPal', 'PayPal also asks Maya in its own app, then issues a single-use permit for €1,500.'],
      ['ppagent', 'pppay', 'Move €1,500', 'The account agent moves €1,500 with that permit, which cannot be used again.'],
    ],
    trust: [
      ['muse', 'That the request is genuine', 'Agents could invent a request, or change the amount on the way to Maya.', 'The challenge is signed by PayPal\'s payment service, and Maya sees its contents, not an agent\'s summary.', 'pppay', [2]],
      ['expedia', 'That Maya said yes, not Muse', 'Muse relays the question. If Muse could answer for Maya, a compromised Muse could approve anything.', 'Maya\'s phone signs the answer with the key Google vouched for, and only after Maya\'s fingerprint.', 'phone', [2]],
      ['ppas', 'Maya directly, as well', 'PayPal answers for its customers\' money under its own rules, whatever the agents say.', 'PayPal asks Maya in its own app.', 'maya', [3]],
      ['pppay', 'That this exact transfer was approved', 'A general permit to move money would let a misled agent move any amount, anywhere.', 'The single-use permit names this transfer and amount, and the payment service checks it has not been used.', 'ppas', [3, 4]],
    ],
    lanes: { api: 'pppay', ledger: 'ppagent', atlas: 'expedia', pip: 'muse', phone: 'phone', asb: 'ppas', maya: 'maya' },
  },
  8: {
    title: 'Each party learns only what it needs',
    story: 'The scouts search listings for Maya, but no party in the search needs to know that the person is Maya.',
    actors: [['housing', 14, 26], ['scouts', 38, 56], ['attester', 14, 82], ['ohttp', 64, 56], ['airtool', 88, 56]],
    actions: [
      ['housing', 'scouts', 'Budget and dates', 'The housing agent tells the scouts Maya\'s budget and dates, but not Maya\'s name or bank.'],
      ['scouts', 'attester', 'Anonymous tokens', 'Each scout gets a batch of anonymous tokens by showing its permit chain.'],
      ['scouts', 'ohttp', 'Encrypted search', 'Each scout sends its search through a privacy relay, encrypted so the relay cannot read it.'],
      ['ohttp', 'airtool', 'Forwards it', 'The relay forwards it without the scout\'s address. The tool sees a valid token and the search, but not who sent it.'],
    ],
    trust: [
      ['attester', 'That the scout is part of a real chain', 'Tokens handed to anyone would make the check worthless.', 'It checks the scout\'s permit chain, but learns only how many tokens it issued, not where they are used.', null, [2]],
      ['airtool', 'That the searcher is authorized', 'Airbnb wants only permitted agents searching, to limit abuse.', 'An anonymous token shows that some authorized agent searched, without saying which.', 'attester', [2, 3]],
      ['scouts', 'The relay, only to hide their address', 'Without it, Airbnb could link searches to the scout\'s address, and from there to Maya.', 'The search is encrypted to Airbnb, so the relay cannot read it, and the relay hides the address from Airbnb.', 'ohttp', [3]],
    ],
    lanes: { ha: 'housing', sc: 'scouts', att: 'attester', oh: 'ohttp', mcp: 'airtool' },
  },
  9: {
    title: '"Stop the housing search"',
    story: 'Maya finds a flat another way and tells Muse to stop the housing search. The stop has to reach scouts Maya has never heard of, and their permits must stop working.',
    actors: [['maya', 12, 24], ['google', 12, 78], ['muse', 32, 50], ['expedia', 56, 18], ['housing', 56, 50], ['scouts', 56, 84], ['airas', 86, 62]],
    actions: [
      ['maya', 'muse', 'Stop the search', 'Maya tells Muse to stop the housing search.'],
      ['muse', 'expedia', 'Cancel', 'Muse cancels, and the cancel flows down to the housing agent and every scout.'],
      ['expedia', 'housing', 'Cancel', 'The housing agent and every scout stop, and report back.'],
      ['housing', 'muse', 'Deposit already paid', 'The answer comes back up. Everything stopped, but the €400 deposit was already paid, so a refund is requested.'],
      ['scouts', 'airas', 'Refused', 'A scout that missed the news asks for a new tool permit, and is refused, because Muse has withdrawn the housing permit.'],
      ['google', 'muse', 'If Maya signs out', 'If Maya signs out of Google instead, Google tells Muse, and the same stop begins.'],
    ],
    trust: [
      ['expedia', 'That the stop came from Muse', 'A forged stop could sabotage Maya\'s move.', 'The cancel is signed within the conversation Muse opened.', 'muse', [1]],
      ['maya', 'That the stop is complete, and what could not be undone', 'A stop that silently misses one scout, or hides a paid deposit, leaves Maya exposed.', 'Every agent answers the cancel, and the least favourable outcome is passed back up.', 'muse', [1]],
      ['airas', 'That a permit is still valid before honouring it', 'Messages can be missed. Without a check, a scout that never heard the stop could keep going.', 'It checks Muse\'s signed list of withdrawn permits, and refuses if that list is out of date.', 'muse', [2]],
    ],
    lanes: { maya: 'maya', op: 'google', pip: 'muse', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  10: {
    title: 'After the move',
    story: 'The account is closed. PayPal\'s company agent gets in touch with Muse to say goodbye, and to try to win Maya back. Maya wants no further offers.',
    actors: [['muse', 18, 50], ['ppco', 72, 26], ['ppas', 72, 78]],
    actions: [
      ['muse', 'ppco', 'Finds the real agent', 'Muse finds PayPal\'s genuine agent from PayPal\'s own website.'],
      ['muse', 'ppas', 'Account access', 'PayPal\'s agent asks for account access, and Muse gets a PayPal permit for it.'],
      ['ppco', 'muse', 'Offer to stay', 'PayPal\'s agent offers to keep the account open.'],
      ['muse', 'ppco', 'No more contact', 'Muse ends the conversation and records Maya\'s opt-out from further contact. Later offers are refused.'],
    ],
    trust: [
      ['muse', 'That it is talking to PayPal\'s real agent', 'Anyone can pretend to be your bank. Fake contact from a bank is a classic scam.', 'PayPal publishes where its agent lives on its own website, and the agent proves it holds the published key.', 'ppco', [1]],
      ['muse', 'Whose side PayPal\'s agent is on', 'This agent works for PayPal, not Maya, so Muse should weigh its offers accordingly.', 'The agent declares whom it represents, in signed messages.', 'ppco', [1]],
      ['ppco', 'Is trusted to honour the opt-out', 'Contacting an agent costs almost nothing, so offers could repeat forever.', 'Maya\'s opt-out is recorded in the conversation, so PayPal cannot claim it never got it.', 'muse', [2]],
    ],
    lanes: { pip: 'muse', bank: 'ppco', asb: 'ppas' },
  },
  11: {
    title: 'Answering the regulator',
    story: 'Months later, a regulator asks who approved the €1,500 transfer, and whether everyone stayed within what Maya allowed.',
    actors: [['all', 16, 50], ['log', 50, 50], ['reg', 84, 50]],
    actions: [
      ['all', 'log', 'Record', 'Each party records the signed messages and permits it relied on in a shared evidence log.'],
      ['log', 'all', 'Receipts', 'The log returns receipts, and independent witnesses confirm it has not been rewritten.'],
      ['reg', 'log', 'Who approved?', 'The regulator asks for the records of the transfer, and gets them with proof they are complete.'],
    ],
    trust: [
      ['reg', 'That the records are complete and unaltered', 'Any party could lose or rewrite its own records afterwards, especially one that did something wrong.', 'Entries sit in a shared log watched by independent witnesses, with verifiable times.', 'log', [1, 2]],
      ['reg', 'No party\'s word', 'In a dispute, each party has a reason to tell its own story.', 'Every record is signed, so anyone can check it against the signer\'s public key.', null, [2]],
    ],
    lanes: { all: 'all', log: 'log', reg: 'reg' },
  },
};

// Spec names in call flow text, replaced with the real-world names above. Order matters.
const RENAME = [
  [/Maya's OP/g, 'Google'], [/the OP's app/g, 'Google\'s app'], [/OP's app/g, 'Google\'s app'],
  [/the OP's/g, 'Google\'s'], [/the OP\b/g, 'Google'], [/\bOP\b/g, 'Google'],
  [/Listings MCP server/g, 'Airbnb\'s search tool'], [/[Ll]istings server/g, 'Airbnb\'s search tool'],
  [/the listings tool/g, 'Airbnb\'s search tool'], [/Listings AS/g, 'Airbnb\'s permit server'],
  [/[Uu]pstream API/g, 'Airbnb\'s data service'],
  [/AS-P's/g, 'Muse\'s permit server\'s'], [/AS-P/g, 'Muse\'s permit server'],
  [/AS-B/g, 'PayPal\'s permit server'], [/Delegation Attester/g, 'Muse\'s token issuer'],
  [/\bPip\b/g, 'Muse'], [/\bAtlas\b/g, 'Expedia\'s agent'], [/\bLedger\b/g, 'PayPal\'s agent'],
  [/[Pp]ayment API/g, 'PayPal payments'], [/[Bb]ank services/g, 'PayPal\'s services'],
  [/the bank's own/g, 'PayPal\'s own'], [/(?<!-)the bank's/g, 'PayPal\'s'], [/(?<![-\w])the bank\b/g, 'PayPal'],
  [/(?<![-\w])[Bb]ank token/g, 'PayPal token'], [/(?<![-\w])The bank\b/g, 'PayPal'], [/(?<![-\w])bank's/g, 'PayPal\'s'],
  [/Expedia's agent's agent/g, 'Expedia\'s agent'],
];
