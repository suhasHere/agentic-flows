// The real-world view of each step, layered over the call flows in data.js.
// Pip is fictional. The other company names are illustrative. They make the roles concrete,
// and do not imply that any of these companies supports these specifications.

// organizations: label and colour token
const ORGS = {
  maya: ['Maya', '--o-maya'],
  google: ['Google', '--o-google'],
  pip: ['Pip', '--o-pip'],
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
  pip: ['Pip', 'Maya\'s personal AI agent', 'pip', 'agent', 'Pip'],
  pipas: ['Pip\'s permit server', 'Issues permits for Pip', 'pip', 'server', 'AS-P'],
  attester: ['Pip\'s token issuer', 'Hands out anonymous tokens', 'pip', 'server', 'Delegation Attester'],
  expedia: ['Expedia\'s trip agent', 'Plans the move for Pip', 'expedia', 'agent', 'Atlas'],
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
  rcv: ['Any service it calls', 'Pip, PayPal or a tool', 'indep', 'cloud', 'Any receiver'],
  all: ['Every party', 'Each one that acted', 'indep', 'agents', 'Every party'],
  log: ['Evidence log', 'Kept by independent witnesses', 'indep', 'log', 'Transparency log'],
  reg: ['Regulator', 'Asks months later', 'indep', 'gov', 'Regulator'],
};

// Each step: title, story, actors at [id, x%, y%], actions [from, to, short label, sentence],
// trust [who, what it must trust, why it needs that trust, how it gets it, vouched for by, state boxes in the call flow],
// and lanes: the actor for each lane of FLOWS[n].
const SCENES = {
  1: {
    title: 'Maya signs in to Pip',
    story: 'Maya is moving from Berlin to Lisbon and asks Pip, a personal AI agent, to handle it. First Maya signs in to Pip with a Google account, and allows Pip to spend up to €5,000 on the move.',
    actors: [['maya', 16, 30], ['pip', 50, 30], ['google', 84, 30], ['pipas', 50, 80], ['phone', 84, 80]],
    actions: [
      ['maya', 'pip', 'Opens Pip', 'Maya opens Pip and chooses to sign in with Google.'],
      ['pip', 'google', 'Who is this?', 'Pip sends Maya to Google. Google tells Pip that this is Maya, with an identifier only Pip sees.'],
      ['maya', 'pipas', 'Allows €5,000', 'Maya tells Pip\'s permit server that Pip may spend up to €5,000 on the move.'],
      ['pipas', 'pip', 'Permit', 'The permit server gives Pip a permit for the move, up to €5,000, that only Pip can use.'],
      ['google', 'phone', 'One-time setup', 'A one-time setup, used later in step 7. Google vouches that a key on Maya\'s phone belongs to Maya and works only with Maya\'s fingerprint, so anyone can later check that a yes came from Maya and not from Pip.'],
    ],
    trust: [
      ['pip', 'That the person is really Maya', 'Pip will act for Maya and spend Maya\'s money. Acting for the wrong person is the worst failure there is.', 'Google signs a statement naming Maya, addressed to Pip alone, and fresh for this sign-in.', 'google', [1]],
      ['pipas', 'That the request comes from Pip, and that Maya agreed', 'It is about to hand out spending power. A request from another app, or one Maya never approved, would let someone else spend Maya\'s money.', 'Pip signs the request with its own key, and Maya approves on the permit server\'s own page, not inside Pip.', 'maya', [2]],
      ['pipas', 'That only Pip can use the permit', 'Permits get copied, logged and leaked. A permit anyone could use would be as dangerous as cash.', 'The permit is tied to a key that never leaves Pip. Each use needs a fresh signature from that key.', 'pip', [3]],
      ['phone', 'That a later yes comes from Maya, not Pip', 'Pip relays every question to Maya. If Pip could answer for Maya, a misled or compromised Pip could approve anything.', 'Google vouches that a key on Maya\'s phone belongs to Maya and works only after Maya\'s fingerprint.', 'google', [4]],
    ],
    lanes: { maya: 'maya', phone: 'phone', pip: 'pip', op: 'google', asp: 'pipas' },
  },
  2: {
    title: 'Pip uses a tool it has never seen',
    story: 'Pip wants to search for flats in Lisbon with Airbnb\'s search tool, which it has never used. There is no account and no setup, yet Pip needs access that works only for searching, and only at this tool.',
    actors: [['maya', 12, 76], ['pip', 30, 32], ['airtool', 62, 32], ['airas', 62, 76], ['airup', 88, 32]],
    actions: [
      ['pip', 'airtool', 'Search?', 'Pip asks the tool for listings. The tool says it needs a permit, and names the server that issues them.'],
      ['pip', 'airas', 'Here is who I am', 'Pip asks Airbnb\'s permit server for a permit. Instead of an account, Pip gives a web address where its details live.'],
      ['maya', 'airas', 'Allows search', 'Maya approves search-only access for Pip.'],
      ['airas', 'pip', 'Search permit', 'The server gives Pip a permit that works only at this tool, only for searching, and only for Pip.'],
      ['airtool', 'airup', 'Its own permit', 'If the tool needs another Airbnb service, it gets its own permit for that rather than passing Pip\'s along.'],
      ['airtool', 'pip', 'Listings', 'The tool returns listings. Pip treats them as information, never as instructions.'],
    ],
    trust: [
      ['pip', 'That it is asking the server this tool really uses', 'A fake server could hand out a permit and watch what Pip does, or trick Maya into approving something else.', 'The tool publishes which server it trusts, and that server\'s published details confirm its name.', 'airtool', [1]],
      ['airas', 'That this really is Pip, with no account', 'It must know who will hold the permit and where to send Maya back. Otherwise anyone could claim to be Pip.', 'Pip\'s identity is a web address on Pip\'s own domain, listing Pip\'s keys and return addresses.', 'pip', [2]],
      ['airtool', 'That the permit is meant for it, and used by Pip', 'A permit for another service, or a stolen one, must not open this tool.', 'The permit names this tool alone, and is tied to Pip\'s key.', 'airas', [3]],
      ['pip', 'Nothing in the listings, as an instruction', 'Listings are written by strangers and could hide instructions aimed at an AI.', 'Only permits grant anything. Nothing a tool returns can.', null, [4]],
    ],
    lanes: { maya: 'maya', pip: 'pip', mcp: 'airtool', las: 'airas', up: 'airup' },
  },
  3: {
    title: 'Every agent proves which software it is',
    story: 'Pip will hire Expedia\'s trip agent for the move. Before anyone relies on that agent, it needs a badge that proves which software it is, separate from whom it works for.',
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
    title: 'Pip opens a conversation with Expedia',
    story: 'Pip hires Expedia\'s trip agent for the move. They talk through message relays run by others, so each side must be sure of the other end, not of the relays.',
    actors: [['pip', 16, 32], ['relays', 50, 76], ['expedia', 84, 32]],
    actions: [
      ['pip', 'expedia', 'Reads its profile', 'Pip reads Expedia\'s published profile to learn what the agent offers.'],
      ['pip', 'relays', 'Opens the task', 'Pip opens a conversation for the move, with a fresh random value and the permits Expedia will need, all signed.'],
      ['relays', 'expedia', 'Carries it', 'The relays carry the message to Expedia\'s agent.'],
      ['expedia', 'pip', 'Accepts, via the relays', 'Expedia\'s agent accepts, signing Pip\'s random value and adding one of its own, which Pip signs back.'],
    ],
    trust: [
      ['expedia', 'That the opening came from Pip, unchanged', 'Relays could alter or replay messages. Expedia must not start work on a forged or old request.', 'Pip\'s signature covers this exact message, including a fresh random value.', 'pip', [1]],
      ['pip', 'That Expedia\'s agent is live at the other end', 'A recorded reply could be replayed by someone else posing as Expedia.', 'Expedia\'s agent signs Pip\'s fresh random value, which only a live agent could do now.', 'expedia', [2]],
      ['pip', 'The profile only as a claim', 'Anyone can publish a profile saying it is Expedia.', 'Pip relies on the signed proofs that follow, not on the profile.', null, [2]],
      ['relays', 'Nothing beyond delivery', 'Relays are run by others. Trusting them with more would let them act as Pip or Expedia.', 'Everything they carry is signed end to end and bound to one message, so they can read it but not reuse it.', null, [2]],
    ],
    lanes: { pip: 'pip', relays: 'relays', atlas: 'expedia' },
  },
  5: {
    title: 'Authority is handed down the housing branch',
    story: 'Expedia\'s agent hands the flat hunt to its housing agent, which sends eight scouts to search. Each gets a smaller slice of Maya\'s €5,000, and nobody has to ask Pip\'s permit server again.',
    actors: [['pipas', 12, 24], ['pip', 12, 74], ['expedia', 38, 50], ['housing', 62, 50], ['scouts', 86, 22], ['airas', 86, 84]],
    actions: [
      ['pipas', 'pip', 'Root permit', 'Pip\'s permit server gives Pip a root permit for the move, up to €5,000, naming Maya only by a code name.'],
      ['pip', 'expedia', 'Housing, €1,000', 'Pip signs a narrower permit for Expedia\'s agent: housing, up to €1,000.'],
      ['expedia', 'housing', 'Deposit, €400', 'Expedia\'s agent signs a narrower one for its housing agent: a deposit, up to €400.'],
      ['housing', 'scouts', 'Search only', 'The housing agent gives each scout a permit to search, and nothing else.'],
      ['scouts', 'airas', 'Swap for a tool permit', 'Each scout shows the whole chain to Airbnb\'s permit server, and gets a short-lived permit for the search tool.'],
    ],
    trust: [
      ['expedia', 'That the housing permit really comes from Pip', 'Expedia is about to act on Maya\'s money on Pip\'s word.', 'Pip\'s signature checks against the key named in Pip\'s own root permit.', 'pip', [2]],
      ['housing', 'That each slice is smaller than the one before', 'Any agent could try to give itself, or a helper, more than it was given. Unchecked, €400 could become €5,000.', 'Each link names its parent and is signed by the agent that delegated it. The housing agent checks every link back to Pip\'s permit server.', 'pipas', [3]],
      ['airas', 'That the scout really holds its link, and it is still valid', 'Chains can be copied. A copied chain must not let an outsider search, and a withdrawn one must not work at all.', 'The scout proves it holds the key its own link names, and the server checks that no link has been withdrawn.', 'pipas', [4]],
    ],
    lanes: { asp: 'pipas', pip: 'pip', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  6: {
    title: 'Crossing into PayPal',
    story: 'Maya\'s old account at PayPal must be closed and the balance moved. PayPal runs its own permit server and accepts no outside permit at its door, so Pip\'s authority has to become a PayPal permit.',
    actors: [['pip', 12, 26], ['pipas', 12, 76], ['expedia', 38, 50], ['ppagent', 66, 24], ['ppsvc', 88, 24], ['ppas', 66, 78]],
    actions: [
      ['pip', 'pipas', 'Hand-off for Expedia', 'Pip asks its permit server for a hand-off: close the account, up to €2,000, usable only by Expedia\'s agent.'],
      ['expedia', 'pipas', 'Swap for a grant', 'Expedia\'s agent swaps the hand-off for a grant addressed to PayPal\'s permit server.'],
      ['expedia', 'ppas', 'Grant', 'PayPal\'s permit server checks the grant under its own rules, and issues a PayPal permit tied to Expedia\'s agent.'],
      ['expedia', 'ppagent', 'Close the account', 'Expedia\'s agent opens a conversation with PayPal\'s account agent, says whose side it is on, and agrees the terms.'],
      ['ppagent', 'ppsvc', 'Internal work', 'Inside PayPal, services pass a PayPal-only token, never Expedia\'s permit.'],
    ],
    trust: [
      ['pipas', 'That only Expedia\'s agent can use the hand-off', 'A hand-off grabbed by another agent must be worthless.', 'The hand-off names Expedia\'s agent, which must prove its own identity to use it.', 'expedia', [2]],
      ['ppas', 'Pip\'s permit server, to vouch for Maya', 'PayPal has never dealt with Pip or Expedia. Its only relationship is with Maya, through an agreement with Pip\'s permit server.', 'The grant is signed by Pip\'s permit server under a key PayPal trusts by agreement, and maps to PayPal\'s own record of Maya.', 'pipas', [3]],
      ['ppagent', 'Whose side each agent is on', 'Closing an account is adversarial. Each side must know it is dealing with an agent, and whom it represents, before agreeing anything.', 'Each side declares it in signed messages, and both principals confirm the same terms.', null, [4, 5]],
      ['ppsvc', 'That internal calls belong to this request', 'An outside permit passed deep inside PayPal would spread to places it does not belong.', 'A short-lived internal token carries only what each call needs.', 'ppagent', [5]],
    ],
    lanes: { pip: 'pip', asp: 'pipas', atlas: 'expedia', asb: 'ppas', ledger: 'ppagent', bank: 'ppsvc' },
  },
  7: {
    title: 'Approving one transfer',
    story: 'To close the account, PayPal must move €1,520. PayPal will not move money on a general permit. It wants Maya\'s yes for exactly this transfer, and Maya decides €1,500 is right.',
    actors: [['pip', 11, 24], ['phone', 11, 78], ['maya', 39, 82], ['expedia', 39, 24], ['ppagent', 70, 22], ['pppay', 90, 56], ['ppas', 70, 84]],
    actions: [
      ['ppagent', 'pppay', 'Move €1,520', 'PayPal\'s account agent asks to move €1,520. The payment service refuses until this exact transfer is approved, in a signed challenge.'],
      ['ppagent', 'expedia', 'Approve this?', 'The account agent asks Expedia\'s agent for approval, passing the challenge on unchanged.'],
      ['expedia', 'pip', 'Ask Maya', 'Expedia\'s agent passes it to Pip, the only one who can reach Maya.'],
      ['pip', 'phone', 'Show the details', 'Maya\'s phone shows the details from the signed challenge, not words an agent wrote. Maya approves €1,500 with a fingerprint.'],
      ['ppas', 'maya', 'Confirm in PayPal', 'PayPal also asks Maya in its own app, then issues a single-use permit for €1,500.'],
      ['ppagent', 'pppay', 'Move €1,500', 'The account agent moves €1,500 with that permit, which cannot be used again.'],
    ],
    trust: [
      ['pip', 'That the request is genuine', 'Agents could invent a request, or change the amount on the way to Maya.', 'The challenge is signed by PayPal\'s payment service, and Maya sees its contents, not an agent\'s summary.', 'pppay', [2]],
      ['expedia', 'That Maya said yes, not Pip', 'Pip relays the question. If Pip could answer for Maya, a compromised Pip could approve anything.', 'Maya\'s phone signs the answer with the key Google vouched for, and only after Maya\'s fingerprint.', 'phone', [2]],
      ['ppas', 'Maya directly, as well', 'PayPal answers for its customers\' money under its own rules, whatever the agents say.', 'PayPal asks Maya in its own app.', 'maya', [3]],
      ['pppay', 'That this exact transfer was approved', 'A general permit to move money would let a misled agent move any amount, anywhere.', 'The single-use permit names this transfer and amount, and the payment service checks it has not been used.', 'ppas', [3, 4]],
    ],
    lanes: { api: 'pppay', ledger: 'ppagent', atlas: 'expedia', pip: 'pip', phone: 'phone', asb: 'ppas', maya: 'maya' },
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
    story: 'Maya finds a flat another way and tells Pip to stop the housing search. The stop has to reach scouts Maya has never heard of, and their permits must stop working.',
    actors: [['maya', 12, 24], ['google', 12, 78], ['pip', 32, 50], ['expedia', 56, 18], ['housing', 56, 50], ['scouts', 56, 84], ['airas', 86, 62]],
    actions: [
      ['maya', 'pip', 'Stop the search', 'Maya tells Pip to stop the housing search.'],
      ['pip', 'expedia', 'Cancel', 'Pip cancels, and the cancel flows down to the housing agent and every scout.'],
      ['expedia', 'housing', 'Cancel', 'The housing agent and every scout stop, and report back.'],
      ['housing', 'pip', 'Deposit already paid', 'The answer comes back up. Everything stopped, but the €400 deposit was already paid, so a refund is requested.'],
      ['scouts', 'airas', 'Refused', 'A scout that missed the news asks for a new tool permit, and is refused, because Pip has withdrawn the housing permit.'],
      ['google', 'pip', 'If Maya signs out', 'If Maya signs out of Google instead, Google tells Pip, and the same stop begins.'],
    ],
    trust: [
      ['expedia', 'That the stop came from Pip', 'A forged stop could sabotage Maya\'s move.', 'The cancel is signed within the conversation Pip opened.', 'pip', [1]],
      ['maya', 'That the stop is complete, and what could not be undone', 'A stop that silently misses one scout, or hides a paid deposit, leaves Maya exposed.', 'Every agent answers the cancel, and the least favourable outcome is passed back up.', 'pip', [1]],
      ['airas', 'That a permit is still valid before honouring it', 'Messages can be missed. Without a check, a scout that never heard the stop could keep going.', 'It checks Pip\'s signed list of withdrawn permits, and refuses if that list is out of date.', 'pip', [2]],
    ],
    lanes: { maya: 'maya', op: 'google', pip: 'pip', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  10: {
    title: 'After the move',
    story: 'The account is closed. PayPal\'s company agent gets in touch with Pip to say goodbye, and to try to win Maya back. Maya wants no further offers.',
    actors: [['pip', 18, 50], ['ppco', 72, 26], ['ppas', 72, 78]],
    actions: [
      ['pip', 'ppco', 'Finds the real agent', 'Pip finds PayPal\'s genuine agent from PayPal\'s own website.'],
      ['pip', 'ppas', 'Account access', 'PayPal\'s agent asks for account access, and Pip gets a PayPal permit for it.'],
      ['ppco', 'pip', 'Offer to stay', 'PayPal\'s agent offers to keep the account open.'],
      ['pip', 'ppco', 'No more contact', 'Pip ends the conversation and records Maya\'s opt-out from further contact. Later offers are refused.'],
    ],
    trust: [
      ['pip', 'That it is talking to PayPal\'s real agent', 'Anyone can pretend to be your bank. Fake contact from a bank is a classic scam.', 'PayPal publishes where its agent lives on its own website, and the agent proves it holds the published key.', 'ppco', [1]],
      ['pip', 'Whose side PayPal\'s agent is on', 'This agent works for PayPal, not Maya, so Pip should weigh its offers accordingly.', 'The agent declares whom it represents, in signed messages.', 'ppco', [1]],
      ['ppco', 'Is trusted to honour the opt-out', 'Contacting an agent costs almost nothing, so offers could repeat forever.', 'Maya\'s opt-out is recorded in the conversation, so PayPal cannot claim it never got it.', 'pip', [2]],
    ],
    lanes: { pip: 'pip', bank: 'ppco', asb: 'ppas' },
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
  [/AS-P's/g, 'Pip\'s permit server\'s'], [/AS-P/g, 'Pip\'s permit server'],
  [/AS-B/g, 'PayPal\'s permit server'], [/Delegation Attester/g, 'Pip\'s token issuer'],
  [/\bAtlas's/g, 'Expedia\'s'], [/\bAtlas\b/g, 'Expedia\'s agent'], [/^Ledger's/g, 'The account agent\'s'], [/\bLedger's/g, 'the account agent\'s'], [/\bLedger\b/g, 'PayPal\'s agent'],
  [/[Tt]he payment API's/g, 'PayPal payments\''], [/[Tt]he payment API/g, 'PayPal payments'], [/[Pp]ayment API/g, 'PayPal payments'], [/[Bb]ank services/g, 'PayPal\'s services'],
  [/the bank's own/g, 'PayPal\'s own'], [/(?<!-)the bank's/g, 'PayPal\'s'], [/(?<![-\w])the bank\b/g, 'PayPal'],
  [/(?<![-\w])[Bb]ank token/g, 'PayPal token'], [/(?<![-\w])The bank\b/g, 'PayPal'], [/(?<![-\w])bank's/g, 'PayPal\'s'],
  [/Expedia's agent's agent/g, 'Expedia\'s agent'],
];

// What each actor holds or knows before and after each step
const STATES = {
  1: {
    maya: ['Wants help with the move', 'Signed in, and has allowed up to €5,000'],
    pip: ['Knows nothing about Maya', 'Knows this is Maya, and holds a permit for up to €5,000'],
    google: ['Knows Maya\'s account', 'Has vouched for Maya to Pip, and for Maya\'s phone key'],
    pipas: ['No request from Pip, no consent', 'Has recorded Maya\'s consent and issued Pip\'s permit'],
    phone: ['An ordinary phone', 'Holds a key that Google vouches is Maya\'s'],
  },
  2: {
    maya: ['Signed in to Pip', 'Has allowed search-only access'],
    pip: ['Has never used this tool', 'Holds a search-only permit for this tool'],
    airtool: ['Has never seen Pip', 'Has served listings to Pip'],
    airas: ['Has no account for Pip', 'Knows Pip\'s keys from its web address, and issued a permit'],
    airup: ['Not involved', 'Has answered the tool, which used its own permit'],
  },
  3: {
    expplat: ['Runs the agent', 'Has badged the agent and its key'],
    expedia: ['Running, but unknown to others', 'Holds a badge tied to its own key'],
    rcv: ['Cannot tell who is calling', 'Knows the caller is Expedia\'s agent, but not for whom'],
  },
  4: {
    pip: ['Holds Maya\'s permit, and has not met Expedia', 'In a live conversation with Expedia\'s agent'],
    relays: ['Carry nothing', 'Carry the conversation, and can reuse none of it'],
    expedia: ['Has a badge, but no task', 'Has the task, and the permits Pip offered'],
  },
  5: {
    pipas: ['Has issued Pip\'s permit', 'Has issued the root permit, and need not be asked again'],
    pip: ['Holds its permit for €5,000', 'Holds the root, and has delegated housing, up to €1,000'],
    expedia: ['Has the task, but no housing authority', 'Holds housing, up to €1,000, and has delegated €400'],
    housing: ['No authority', 'Holds a checked chain: a deposit, up to €400'],
    scouts: ['No authority', 'Each can search, with a short-lived tool permit'],
    airas: ['Knows nothing of the chain', 'Has checked the chain, and issued the scouts\' permits'],
  },
  6: {
    pip: ['Holds its permit for €5,000', 'Has made a hand-off that only Expedia can use'],
    pipas: ['Has issued Pip\'s permit', 'Has turned the hand-off into a grant for PayPal'],
    expedia: ['No authority at PayPal', 'Holds a PayPal permit, tied to its key'],
    ppas: ['Knows Maya, not Pip or Expedia', 'Has issued a PayPal permit for the closure'],
    ppagent: ['Expects nothing', 'Has agreed the closing terms with Expedia'],
    ppsvc: ['Not involved', 'Working on the closure, with an internal token'],
  },
  7: {
    pip: ['Not involved yet', 'Has relayed Maya\'s signed approval'],
    phone: ['Holds Maya\'s key', 'Has signed Maya\'s approval of €1,500'],
    maya: ['Unaware of the €1,520 transfer', 'Has approved €1,500, on the phone and in PayPal\'s app'],
    expedia: ['Holds the closing terms', 'Has proof Maya approved, and the single-use permit'],
    ppagent: ['Wants to move €1,520', 'Has moved €1,500'],
    pppay: ['Holds Maya\'s balance', 'Has moved €1,500, and marked the permit used'],
    ppas: ['Has issued the closure permit', 'Has issued a single-use permit for €1,500'],
  },
  8: {
    housing: ['Knows Maya\'s details', 'Has shared only the budget and dates'],
    scouts: ['Hold search permits', 'Have searched, unlinked to Maya'],
    attester: ['Has issued nothing', 'Has issued tokens, without knowing where they go'],
    ohttp: ['Carries nothing', 'Saw addresses, but no searches'],
    airtool: ['Has seen no searches', 'Has served authorized searches from unknown askers'],
  },
  9: {
    maya: ['The search is running', 'Knows the search stopped, and that a refund is due'],
    google: ['Maya is signed in', 'Would tell Pip if Maya signed out'],
    pip: ['The housing permit is active', 'Has stopped the search, and withdrawn the permit'],
    expedia: ['Running the housing search', 'Has stopped, and passed the stop on'],
    housing: ['Searching, with a deposit paid', 'Has stopped, and asked for the refund'],
    scouts: ['Searching', 'Stopped. Their permits no longer work.'],
    airas: ['Honours the scouts\' chain', 'Refuses the chain'],
  },
  10: {
    pip: ['The account is closed', 'Has recorded Maya\'s opt-out'],
    ppco: ['Wants to keep Maya as a customer', 'Has received the opt-out, and stops its offers'],
    ppas: ['Knows Maya\'s account', 'Has issued Pip a PayPal permit'],
  },
  11: {
    all: ['Each keeps its own records', 'Each holds receipts from the log'],
    log: ['Holds nothing for this task', 'Holds every signed record, watched by witnesses'],
    reg: ['Has questions', 'Can check every answer itself'],
  },
};

// How the world looks when each step starts, and when it ends
const BOOKENDS = {
  1: ['Maya wants help with the move. Pip knows nothing about Maya, and can do nothing for Maya.', 'Pip knows it is Maya, and holds a permit to spend up to €5,000 that only Pip can use. Maya\'s phone can sign approvals that only Maya can make.'],
  2: ['Pip has never used Airbnb\'s search tool, and has no account there.', 'Pip holds a permit that works only for searching, only at this tool, and has listings it treats as information.'],
  3: ['Expedia\'s agent is running, but nobody can tell it apart from an impostor.', 'Expedia\'s agent holds a badge tied to its own key, so any service can check which software is calling.'],
  4: ['Pip holds Maya\'s permit, but has never spoken to Expedia\'s agent.', 'Pip and Expedia\'s agent are in a live conversation for the move, each sure of the other end.'],
  5: ['Expedia\'s agent has the task, but no agent below it has any authority.', 'A chain of shrinking permits runs from Pip to eight scouts, each able to search and nothing more.'],
  6: ['PayPal knows Maya, but has never dealt with Pip or Expedia.', 'Expedia\'s agent holds a PayPal permit for the closure, and both sides have agreed the terms.'],
  7: ['PayPal wants to move €1,520, and nobody has approved it.', 'Maya approved €1,500, PayPal moved exactly that, and the account is closed.'],
  8: ['The scouts need to search, and the housing agent knows who Maya is.', 'The scouts have searched, and no one in the search learned that it was for Maya.'],
  9: ['The housing search is running, with eight scouts holding live permits.', 'Every agent has stopped, the housing permit no longer works, and Maya knows a refund is due.'],
  10: ['The account is closed, and PayPal would like Maya back.', 'Maya\'s opt-out is on record, and further offers are refused.'],
  11: ['Every party keeps its own records, and could change them.', 'The regulator can check who approved what, from records no single party could alter.'],
};

// Where each message travels, for the call flows in data.js. By default a message between two
// actors of the same organization stays inside it, one between Maya and an organization is that
// organization's own design, and any other crosses organizations. The exceptions are listed here,
// by step and message number: [kind, from, to], where the kind is
//   x  crosses organizations, so it needs a standard
//   i  stays inside one organization, so it can be proprietary
//   f  stays inside one organization, but others check what it carries later, so its format needs a standard
//   u  is between Maya and an organization's own page or app
// and from and to name the real ends of a message that the browser only carries.
const BOUNDARY = {
  1: {
    2: ['x', 'pip', 'google'], 3: ['x', 'pip', 'google'], 4: ['u', 'maya', 'google'], 5: ['u', 'maya', 'google'],
    6: ['x', 'google', 'pip'], 7: ['x', 'google', 'pip'],
    15: ['i', 'pip', 'pipas'], 16: ['i', 'pip', 'pipas'], 19: ['i', 'pipas', 'pip'], 20: ['i', 'pipas', 'pip'],
    25: ['i'], 26: ['i'], 28: ['i'], 29: ['f'],
  },
  2: {
    9: ['x', 'pip', 'airas'], 10: ['x', 'pip', 'airas'], 16: ['x', 'airas', 'pip'], 17: ['x', 'airas', 'pip'],
  },
  3: { 4: ['f'] },
  5: { 2: ['f'] },
  7: { 2: ['f'], 6: ['x'], 8: ['x'] },
};
// Maya's phone runs Google's app, so its messages count as Google's
const PHONE_ORG = 'google';
