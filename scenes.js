// The real-world view of each step, layered over the call flows in data.js.
// Company names are illustrative. Muse is Meta's agent, shown here as it could work with these
// specifications, not as it works today. No company named here is implied to support them.

// organizations: label and colour token
const ORGS = {
  maya: ['Maya', '--o-maya'],
  google: ['Google', '--o-google'],
  pip: ['Muse', '--o-pip'],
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
  pip: ['Muse', 'Maya\'s personal AI agent', 'pip', 'agent', 'Pip'],
  pipas: ['Muse\'s authorization server', 'Muse\'s own. Signs tokens that others check.', 'pip', 'server', 'AS-P'],
  attester: ['Muse\'s token issuer', 'Hands out anonymous tokens', 'pip', 'server', 'Delegation Attester'],
  expedia: ['Expedia\'s trip agent', 'Plans the move for Muse', 'expedia', 'agent', 'Atlas'],
  expplat: ['Expedia\'s platform', 'Runs Expedia\'s agents', 'expedia', 'server', 'Atlas\'s platform'],
  housing: ['Expedia\'s housing agent', 'Finds the flat', 'expedia', 'agent', 'Housing agent'],
  scouts: ['8 scouts', 'Expedia agents that search listings', 'expedia', 'agents', 'Scouts'],
  airtool: ['Airbnb\'s search tool', 'An AI tool for listings', 'airbnb', 'tool', 'Listings MCP server'],
  airas: ['Airbnb\'s authorization server', 'Issues access tokens for the tool', 'airbnb', 'server', 'Listings AS'],
  airup: ['Airbnb\'s data service', 'The tool calls it for some answers', 'airbnb', 'cloud', 'Upstream API'],
  ppas: ['PayPal\'s authorization server', 'Issues PayPal access tokens', 'paypal', 'server', 'AS-B'],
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
    actors: [['maya', 16, 52], ['pip', 50, 52], ['google', 84, 26], ['phone', 84, 80]],
    actions: [
      ['maya', 'pip', 'Opens Muse', 'Maya opens Muse and chooses to sign in with Google.'],
      ['pip', 'google', 'Who is this?', 'Muse sends Maya to Google. Google tells Muse that this is Maya, with an identifier only Muse sees.'],
      ['maya', 'pip', 'Allows €5,000', 'In Muse\'s own app, Maya allows Muse to spend up to €5,000 on the move. How Muse records this is up to Muse.'],
      ['google', 'phone', 'One-time setup', 'A one-time setup, used later in step 7. Google vouches that a key on Maya\'s phone belongs to Maya and works only with Maya\'s fingerprint, so anyone can later check that a yes came from Maya and not from Muse.'],
    ],
    trustNote: 'Maya allowing Muse €5,000 happens inside Muse, so nobody else has to trust it yet. It becomes a question of trust in step 5, when Muse hands authority to another company.',
    trust: [
      ['pip', 'That the person is really Maya', 'Muse will act for Maya and spend Maya\'s money. Acting for the wrong person is the worst failure there is.', 'Google signs a statement naming Maya, addressed to Muse alone, and fresh for this sign-in.', 'google', [1]],
      ['phone', 'That a later yes comes from Maya, not Muse', 'Muse relays every question to Maya. If Muse could answer for Maya, a misled or compromised Muse could approve anything.', 'Google vouches that a key on Maya\'s phone belongs to Maya and works only after Maya\'s fingerprint.', 'google', [4]],
    ],
    internal: 'Messages 12 to 24 are one way Muse could record Maya\'s consent inside its own system, using standards. Everything there stays inside Muse, so Muse can do it any way it likes. Today, Meta\'s Muse uses its own permissions layer, called Sentinel.',
    lanes: { maya: 'maya', phone: 'phone', pip: 'pip', op: 'google', asp: 'pipas' },
  },
  2: {
    title: 'Muse uses a tool it has never seen',
    story: 'Muse wants to search for flats in Lisbon with Airbnb\'s search tool, which it has never used. There is no account and no setup, yet Muse needs access that works only for searching, and only at this tool.',
    actors: [['maya', 12, 76], ['pip', 30, 32], ['airtool', 62, 32], ['airas', 62, 76], ['airup', 88, 32]],
    actions: [
      ['pip', 'airtool', 'Search?', 'Muse asks the tool for listings. The tool says it needs an access token, and names the server that issues them.'],
      ['pip', 'airas', 'Here is who I am', 'Muse asks Airbnb\'s authorization server for an access token. Instead of an account, Muse gives a web address where its details live.'],
      ['maya', 'airas', 'Allows search', 'Maya approves search-only access for Muse.'],
      ['airas', 'pip', 'Access token', 'The server gives Muse an access token that works only at this tool, only for searching, and only for Muse.'],
      ['airtool', 'airup', 'Its own token', 'If the tool needs another Airbnb service, it gets its own token for that rather than passing Muse\'s along.'],
      ['airtool', 'pip', 'Listings', 'The tool returns listings. Muse treats them as information, never as instructions.'],
    ],
    trust: [
      ['pip', 'That it is asking the server this tool really uses', 'A fake server could hand out an access token and watch what Muse does, or trick Maya into approving something else.', 'The tool publishes which server it trusts, and that server\'s published details confirm its name.', 'airtool', [1]],
      ['airas', 'That this really is Muse, with no account', 'It must know who will hold the access token and where to send Maya back. Otherwise anyone could claim to be Muse.', 'Muse\'s identity is a web address on Muse\'s own domain, listing Muse\'s keys and return addresses.', 'pip', [2]],
      ['airtool', 'That the access token is meant for it, and used by Muse', 'An access token for another service, or a stolen one, must not open this tool.', 'The access token names this tool alone, and is tied to Muse\'s key.', 'airas', [3]],
      ['pip', 'Nothing in the listings, as an instruction', 'Listings are written by strangers and could hide instructions aimed at an AI.', 'Only tokens grant anything. Nothing a tool returns can.', null, [4]],
    ],
    lanes: { maya: 'maya', pip: 'pip', mcp: 'airtool', las: 'airas', up: 'airup' },
  },
  3: {
    title: 'Muse checks which software it is hiring',
    story: 'Muse wants to hire Expedia\'s trip agent for the move. Before relying on it, Muse asks for the agent\'s card and checks that the answer comes from Expedia\'s real software, not an impostor. Whom the agent may act for is a separate question, answered by Maya\'s delegation tokens later.',
    actors: [['pip', 16, 50], ['expedia', 50, 50], ['expplat', 84, 50]],
    actions: [
      ['expedia', 'expplat', 'Identity token, please', 'When Expedia\'s agent starts, it creates a secret key that never leaves its machine, and asks the platform it runs on for a workload identity token.'],
      ['expplat', 'expedia', 'Workload identity token', 'The platform checks which software is running, and signs a token naming the agent and its key. It renews the token while the agent runs.'],
      ['pip', 'expedia', 'Your card, signed', 'The trigger. Before hiring the agent, Muse asks for its card, signs the request with Muse\'s own workload identity token, and requires a signed answer.'],
      ['expedia', 'pip', 'Signed card', 'The agent answers with its card, its workload identity token, and a signature made with its key that covers the card and Muse\'s request.'],
    ],
    trust: [
      ['expplat', 'That it is vouching for the real agent', 'A workload identity token is only as good as its issuer\'s check. Issuing one to an impostor would let it pass as Expedia\'s agent everywhere.', 'The platform checks the software from the machine and container it runs on.', null, [1]],
      ['expedia', 'Which software is asking', 'The agent describes itself differently to different peers, and should know whom it is answering.', 'Muse\'s request carries Muse\'s own workload identity token and a signature made with its key.', 'pip', [2]],
      ['pip', 'That the card comes from Expedia\'s real agent', 'Anyone can publish a card claiming to be Expedia. Hiring an impostor could leak Maya\'s data or spend Maya\'s money.', 'The token is signed by Expedia\'s platform, and the signature, made with the key the token names, covers this card and echoes Muse\'s own request, so it cannot be an old answer.', 'expplat', [2]],
      ['pip', 'Nothing about whom the agent works for', 'Expedia\'s agent works for many people. Its identity must not be mistaken for permission to act for Maya.', 'The token carries no permissions. Permission comes separately, from Maya\'s chain of delegation tokens.', null, [2]],
    ],
    lanes: { pip: 'pip', plat: 'expplat', atlas: 'expedia' },
  },
  4: {
    title: 'Muse opens a conversation with Expedia',
    story: 'Muse hires Expedia\'s trip agent for the move. They talk through message relays run by others, so each side must be sure of the other end, not of the relays.',
    actors: [['pip', 16, 32], ['relays', 50, 76], ['expedia', 84, 32]],
    actions: [
      ['pip', 'relays', 'Opens the task', 'Muse opens a conversation for the move, with a fresh random value and the delegation tokens Expedia will need, all signed.'],
      ['relays', 'expedia', 'Carries it', 'The relays carry the message to Expedia\'s agent.'],
      ['expedia', 'pip', 'Accepts, via the relays', 'Expedia\'s agent accepts, signing Muse\'s random value and adding one of its own, which Muse signs back.'],
    ],
    trust: [
      ['expedia', 'That the opening came from Muse, unchanged', 'Relays could alter or replay messages. Expedia must not start work on a forged or old request.', 'Muse\'s signature covers this exact message, including a fresh random value.', 'pip', [1]],
      ['pip', 'That Expedia\'s agent is live at the other end', 'A recorded reply could be replayed by someone else posing as Expedia.', 'Expedia\'s agent signs Muse\'s fresh random value, which only a live agent could do now.', 'expedia', [2]],
      ['relays', 'Nothing beyond delivery', 'Relays are run by others. Trusting them with more would let them act as Muse or Expedia.', 'Everything they carry is signed end to end and bound to one message, so they can read it but not reuse it.', null, [2]],
    ],
    lanes: { pip: 'pip', relays: 'relays', atlas: 'expedia' },
  },
  5: {
    title: 'Authority is handed down the housing branch',
    story: 'Expedia\'s agent hands the flat hunt to its housing agent, which sends eight scouts to search. Each gets a smaller slice of Maya\'s €5,000, and nobody has to ask Muse\'s authorization server again.',
    actors: [['pipas', 12, 24], ['pip', 12, 74], ['expedia', 38, 50], ['housing', 62, 50], ['scouts', 86, 22], ['airas', 86, 84]],
    actions: [
      ['pipas', 'pip', 'Root delegation token', 'Muse\'s authorization server gives Muse a root delegation token for the move, up to €5,000, naming Maya only by a code name.'],
      ['pip', 'expedia', 'Housing, €1,000', 'Muse signs a narrower delegation token for Expedia\'s agent: housing, up to €1,000.'],
      ['expedia', 'housing', 'Deposit, €400', 'Expedia\'s agent signs a narrower one for its housing agent: a deposit, up to €400.'],
      ['housing', 'scouts', 'Search only', 'The housing agent gives each scout a delegation token to search, and nothing else.'],
      ['scouts', 'airas', 'Swap for an access token', 'Each scout shows the whole chain to Airbnb\'s authorization server, and gets a short-lived access token for the search tool.'],
    ],
    trust: [
      ['expedia', 'That the housing delegation token really comes from Muse', 'Expedia is about to act on Maya\'s money on Muse\'s word.', 'Muse\'s signature checks against the key named in Muse\'s own root delegation token.', 'pip', [2]],
      ['housing', 'That each slice is smaller than the one before', 'Any agent could try to give itself, or a helper, more than it was given. Unchecked, €400 could become €5,000.', 'Each link names its parent and is signed by the agent that delegated it. The housing agent checks every link back to Muse\'s authorization server.', 'pipas', [3]],
      ['airas', 'That the scout really holds its link, and it is still valid', 'Chains can be copied. A copied chain must not let an outsider search, and a withdrawn one must not work at all.', 'The scout proves it holds the key its own link names, and the server checks that no link has been withdrawn.', 'pipas', [4]],
    ],
    lanes: { asp: 'pipas', pip: 'pip', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  6: {
    title: 'Crossing into PayPal',
    story: 'Maya\'s old account at PayPal must be closed and the balance moved. PayPal runs its own authorization server and accepts no outside token at its door, so Muse\'s authority has to become a PayPal access token.',
    actors: [['pip', 12, 26], ['pipas', 12, 76], ['expedia', 38, 50], ['ppagent', 66, 24], ['ppsvc', 88, 24], ['ppas', 66, 78]],
    actions: [
      ['pip', 'pipas', 'Hand-off for Expedia', 'Muse asks its own server for a hand-off: close the account, up to €2,000, usable only by Expedia\'s agent.'],
      ['expedia', 'pipas', 'Swap for a grant', 'Expedia\'s agent swaps the hand-off for a grant addressed to PayPal\'s authorization server.'],
      ['expedia', 'ppas', 'Grant', 'PayPal\'s authorization server checks the grant under its own rules, and issues a PayPal access token tied to Expedia\'s agent.'],
      ['expedia', 'ppagent', 'Close the account', 'Expedia\'s agent opens a conversation with PayPal\'s account agent, says whose side it is on, and agrees the terms.'],
      ['ppagent', 'ppsvc', 'Internal work', 'Inside PayPal, services pass a PayPal-only token, never Expedia\'s access token.'],
    ],
    trust: [
      ['pipas', 'That only Expedia\'s agent can use the hand-off', 'A hand-off grabbed by another agent must be worthless.', 'The hand-off names Expedia\'s agent, which must prove its own identity to use it.', 'expedia', [2]],
      ['ppas', 'Muse\'s authorization server, to vouch for Maya', 'PayPal has never dealt with Muse or Expedia. Its only relationship is with Maya, through an agreement with Muse\'s authorization server.', 'The grant is signed by Muse\'s authorization server under a key PayPal trusts by agreement, and maps to PayPal\'s own record of Maya.', 'pipas', [3]],
      ['ppagent', 'Whose side each agent is on', 'Closing an account is adversarial. Each side must know it is dealing with an agent, and whom it represents, before agreeing anything.', 'Each side declares it in signed messages, and both principals confirm the same terms.', null, [4, 5]],
      ['ppsvc', 'That internal calls belong to this request', 'An outside access token passed deep inside PayPal would spread to places it does not belong.', 'A short-lived internal token carries only what each call needs.', 'ppagent', [5]],
    ],
    lanes: { pip: 'pip', asp: 'pipas', atlas: 'expedia', asb: 'ppas', ledger: 'ppagent', bank: 'ppsvc' },
  },
  7: {
    title: 'Approving one transfer',
    story: 'To close the account, PayPal must move €1,520. PayPal will not move money on a general access token. It wants Maya\'s yes for exactly this transfer, and Maya decides €1,500 is right.',
    actors: [['pip', 11, 24], ['phone', 11, 78], ['maya', 39, 82], ['expedia', 39, 24], ['ppagent', 70, 22], ['pppay', 90, 56], ['ppas', 70, 84]],
    actions: [
      ['ppagent', 'pppay', 'Move €1,520', 'PayPal\'s account agent asks to move €1,520. The payment service refuses until this exact transfer is approved, in a signed challenge.'],
      ['ppagent', 'expedia', 'Approve this?', 'The account agent asks Expedia\'s agent for approval, passing the challenge on unchanged.'],
      ['expedia', 'pip', 'Ask Maya', 'Expedia\'s agent passes it to Muse, the only one who can reach Maya.'],
      ['pip', 'phone', 'Show the details', 'Maya\'s phone shows the details from the signed challenge, not words an agent wrote. Maya approves €1,500 with a fingerprint.'],
      ['ppas', 'maya', 'Confirm in PayPal', 'PayPal also asks Maya in its own app, then issues a single-use access token for €1,500.'],
      ['ppagent', 'pppay', 'Move €1,500', 'The account agent moves €1,500 with that access token, which cannot be used again.'],
    ],
    trust: [
      ['pip', 'That the request is genuine', 'Agents could invent a request, or change the amount on the way to Maya.', 'The challenge is signed by PayPal\'s payment service, and Maya sees its contents, not an agent\'s summary.', 'pppay', [2]],
      ['expedia', 'That Maya said yes, not Muse', 'Muse relays the question. If Muse could answer for Maya, a compromised Muse could approve anything.', 'Maya\'s phone signs the answer with the key Google vouched for, and only after Maya\'s fingerprint.', 'phone', [2]],
      ['ppas', 'Maya directly, as well', 'PayPal answers for its customers\' money under its own rules, whatever the agents say.', 'PayPal asks Maya in its own app.', 'maya', [3]],
      ['pppay', 'That this exact transfer was approved', 'A general access token to move money would let a misled agent move any amount, anywhere.', 'The single-use access token names this transfer and amount, and the payment service checks it has not been used.', 'ppas', [3, 4]],
    ],
    lanes: { api: 'pppay', ledger: 'ppagent', atlas: 'expedia', pip: 'pip', phone: 'phone', asb: 'ppas', maya: 'maya' },
  },
  8: {
    title: 'Each party learns only what it needs',
    story: 'The scouts search listings for Maya, but no party in the search needs to know that the person is Maya.',
    actors: [['housing', 14, 26], ['scouts', 38, 56], ['attester', 14, 82], ['ohttp', 64, 56], ['airtool', 88, 56]],
    actions: [
      ['housing', 'scouts', 'Budget and dates', 'The housing agent tells the scouts Maya\'s budget and dates, but not Maya\'s name or bank.'],
      ['scouts', 'attester', 'Anonymous tokens', 'Each scout gets a batch of anonymous tokens by showing its delegation chain.'],
      ['scouts', 'ohttp', 'Encrypted search', 'Each scout sends its search through a privacy relay, encrypted so the relay cannot read it.'],
      ['ohttp', 'airtool', 'Forwards it', 'The relay forwards it without the scout\'s address. The tool sees a valid token and the search, but not who sent it.'],
    ],
    trust: [
      ['attester', 'That the scout is part of a real chain', 'Tokens handed to anyone would make the check worthless.', 'It checks the scout\'s delegation chain, but learns only how many tokens it issued, not where they are used.', null, [2]],
      ['airtool', 'That the searcher is authorized', 'Airbnb wants only permitted agents searching, to limit abuse.', 'An anonymous token shows that some authorized agent searched, without saying which.', 'attester', [2, 3]],
      ['scouts', 'The relay, only to hide their address', 'Without it, Airbnb could link searches to the scout\'s address, and from there to Maya.', 'The search is encrypted to Airbnb, so the relay cannot read it, and the relay hides the address from Airbnb.', 'ohttp', [3]],
    ],
    lanes: { ha: 'housing', sc: 'scouts', att: 'attester', oh: 'ohttp', mcp: 'airtool' },
  },
  9: {
    title: '"Stop the housing search"',
    story: 'Maya finds a flat another way and tells Muse to stop the housing search. The stop has to reach scouts Maya has never heard of, and their tokens must stop working.',
    actors: [['maya', 10, 26], ['google', 10, 76], ['pip', 30, 50], ['expedia', 52, 26], ['housing', 52, 76], ['scouts', 72, 76], ['airas', 91, 26]],
    actions: [
      ['maya', 'pip', 'Stop the search', 'Maya tells Muse to stop the housing search.'],
      ['pip', 'expedia', 'Cancel', 'Muse cancels, and the cancel flows down to the housing agent and every scout.'],
      ['expedia', 'housing', 'Cancel', 'The housing agent and every scout stop, and report back.'],
      ['housing', 'pip', 'Deposit already paid', 'The answer comes back up. Everything stopped, but the €400 deposit was already paid, so a refund is requested.'],
      ['scouts', 'airas', 'Refused', 'A scout that missed the news asks for a new access token, and is refused, because Muse has withdrawn the housing delegation token.'],
      ['google', 'pip', 'If Maya signs out', 'If Maya signs out of Google instead, Google tells Muse, and the same stop begins.'],
    ],
    trust: [
      ['expedia', 'That the stop came from Muse', 'A forged stop could sabotage Maya\'s move.', 'The cancel is signed within the conversation Muse opened.', 'pip', [1]],
      ['maya', 'That the stop is complete, and what could not be undone', 'A stop that silently misses one scout, or hides a paid deposit, leaves Maya exposed.', 'Every agent answers the cancel, and the least favourable outcome is passed back up.', 'pip', [1]],
      ['airas', 'That a delegation token is still valid before honouring it', 'Messages can be missed. Without a check, a scout that never heard the stop could keep going.', 'It checks Muse\'s signed list of withdrawn delegation tokens, and refuses if that list is out of date.', 'pip', [2]],
    ],
    lanes: { maya: 'maya', op: 'google', pip: 'pip', atlas: 'expedia', ha: 'housing', sc: 'scouts', las: 'airas' },
  },
  10: {
    title: 'After the move',
    story: 'The account is closed. PayPal\'s company agent gets in touch with Muse to say goodbye, and to try to win Maya back. Maya wants no further offers.',
    actors: [['pip', 18, 50], ['ppco', 72, 26], ['ppas', 72, 78]],
    actions: [
      ['pip', 'ppco', 'Finds the real agent', 'Muse finds PayPal\'s genuine agent from PayPal\'s own website.'],
      ['pip', 'ppas', 'Account access', 'PayPal\'s agent asks for account access, and Muse gets a PayPal access token for it.'],
      ['ppco', 'pip', 'Offer to stay', 'PayPal\'s agent offers to keep the account open.'],
      ['pip', 'ppco', 'No more contact', 'Muse ends the conversation and records Maya\'s opt-out from further contact. Later offers are refused.'],
    ],
    trust: [
      ['pip', 'That it is talking to PayPal\'s real agent', 'Anyone can pretend to be your bank. Fake contact from a bank is a classic scam.', 'PayPal publishes where its agent lives on its own website, and the agent proves it holds the published key.', 'ppco', [1]],
      ['pip', 'Whose side PayPal\'s agent is on', 'This agent works for PayPal, not Maya, so Muse should weigh its offers accordingly.', 'The agent declares whom it represents, in signed messages.', 'ppco', [1]],
      ['ppco', 'Is trusted to honour the opt-out', 'Contacting an agent costs almost nothing, so offers could repeat forever.', 'Maya\'s opt-out is recorded in the conversation, so PayPal cannot claim it never got it.', 'pip', [2]],
    ],
    lanes: { pip: 'pip', bank: 'ppco', asb: 'ppas' },
  },
  11: {
    title: 'Answering the regulator',
    story: 'Months later, a regulator asks who approved the €1,500 transfer, and whether everyone stayed within what Maya allowed.',
    actors: [['all', 16, 50], ['log', 50, 50], ['reg', 84, 50]],
    actions: [
      ['all', 'log', 'Record', 'Each party records the signed messages and tokens it relied on in a shared evidence log.'],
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
  [/the listings tool/g, 'Airbnb\'s search tool'], [/Listings AS/g, 'Airbnb\'s authorization server'],
  [/[Uu]pstream API/g, 'Airbnb\'s data service'],
  [/\bPip\b/g, 'Muse'], [/AS-P's/g, 'Muse\'s authorization server\'s'], [/AS-P/g, 'Muse\'s authorization server'],
  [/AS-B/g, 'PayPal\'s authorization server'], [/Delegation Attester/g, 'Muse\'s token issuer'],
  [/\bAtlas's/g, 'Expedia\'s'], [/\bAtlas\b/g, 'Expedia\'s agent'], [/^Ledger's/g, 'The account agent\'s'], [/\bLedger's/g, 'the account agent\'s'], [/\bLedger\b/g, 'PayPal\'s agent'],
  [/[Tt]he payment API's/g, 'PayPal payments\''], [/[Tt]he payment API/g, 'PayPal payments'], [/[Pp]ayment API/g, 'PayPal payments'], [/[Bb]ank services/g, 'PayPal\'s services'],
  [/the bank's own/g, 'PayPal\'s own'], [/(?<!-)the bank's/g, 'PayPal\'s'], [/(?<![-\w])the bank\b/g, 'PayPal'],
  [/(?<![-\w])[Bb]ank token/g, 'PayPal token'], [/(?<![-\w])The bank\b/g, 'PayPal'], [/(?<![-\w])bank's/g, 'PayPal\'s'],
  [/Expedia's agent's agent/g, 'Expedia\'s agent'],
  [/\bDomain P\b/g, 'Meta'], [/\bDomain A\b/g, 'Expedia'], [/\bDomain B\b/g, 'PayPal'], [/\bDomain L\b/g, 'Airbnb'],
];

// What each actor holds or knows before and after each step: [before, after, details],
// where each detail is [what it now knows or holds, from whom, why it needs it, when it is used]
const STATES = {
 "1": {
  "maya": [
   "Wants help with the move",
   "Signed in, and has allowed up to €5,000",
   [
    [
     "Is signed in to Muse",
     "Google",
     "So Muse acts only for Maya",
     "Every step"
    ],
    [
     "Has allowed up to €5,000 for the move",
     "Maya's own choice, in Muse's app",
     "It caps what Muse and its helpers may spend",
     "Steps 5 to 7"
    ]
   ]
  ],
  "pip": [
   "Knows nothing about Maya",
   "Knows this is Maya, and has recorded the €5,000 limit",
   [
    [
     "That this is Maya, under an identifier only Muse gets",
     "Google, in a signed sign-in statement",
     "To act only for Maya, and never mix Maya up with anyone else",
     "Every step"
    ],
    [
     "Maya's limit: the move, up to €5,000",
     "Maya, in Muse's own app",
     "So it never commits more than Maya allowed",
     "Steps 5 and 6, when it hands authority on"
    ],
    [
     "Where to hear if Maya signs out",
     "Google",
     "To stop everything at once if Maya's session ends",
     "Step 9"
    ]
   ]
  ],
  "google": [
   "Knows Maya's account",
   "Has told Muse this is Maya, and vouched for Maya's phone key",
   [
    [
     "Has told Muse this is Maya",
     "Google's own account for Maya",
     "So Muse knows whom it acts for",
     "Now, and to sign Maya out of Muse in step 9"
    ],
    [
     "Has vouched that the key on Maya's phone is Maya's",
     "The phone proving it holds the key, with Maya signed in",
     "So others can check that a yes came from Maya, not Muse",
     "Step 7"
    ]
   ]
  ],
  "phone": [
   "An ordinary phone",
   "Holds a key that Google vouches is Maya's",
   [
    [
     "A key that signs only after Maya's fingerprint, and Google's statement that it is Maya's",
     "Made on the phone, vouched for by Google",
     "So Maya can approve things in a way Muse cannot fake",
     "Step 7, approving €1,500"
    ]
   ]
  ]
 },
 "2": {
  "maya": [
   "Signed in to Muse",
   "Has allowed search-only access",
   [
    [
     "Has allowed Muse to search listings, and nothing more",
     "Maya's choice, on Airbnb's own page",
     "To keep Muse's access as small as the task",
     "While Muse searches"
    ]
   ]
  ],
  "pip": [
   "Has never used this tool",
   "Holds a search-only access token for this tool",
   [
    [
     "Which server issues access tokens for the tool",
     "The tool's published details",
     "So it asks the right server, not a fake one",
     "Getting the access token"
    ],
    [
     "An access token for this tool alone, tied to Muse's key",
     "Airbnb's authorization server",
     "To call the tool, and nothing else",
     "Each search"
    ],
    [
     "Listings",
     "Airbnb's search tool",
     "To pick flats, as information only",
     "Planning the move"
    ]
   ]
  ],
  "airtool": [
   "Has never seen Muse",
   "Has served listings to Muse",
   [
    [
     "That the caller is Muse, with a valid access token",
     "The access token, and a fresh proof from Muse's key",
     "To serve only authorized callers",
     "Each call"
    ]
   ]
  ],
  "airas": [
   "Has no account for Muse",
   "Knows Muse's keys from its web address, and issued an access token",
   [
    [
     "Who Muse is: its keys and return addresses",
     "Muse's own web address",
     "To know who will hold the access token, without an account",
     "Every access token for Muse"
    ],
    [
     "That Maya approved search access",
     "Maya, on its own page",
     "To issue only what Maya allowed",
     "This access token"
    ]
   ]
  ],
  "airup": [
   "Not involved",
   "Has answered the tool, which used its own token",
   [
    [
     "That the request comes from Airbnb's search tool",
     "The tool's own access token",
     "To answer only Airbnb's own services",
     "Each request"
    ]
   ]
  ]
 },
 "3": {
  "pip": [
   "Wants to hire Expedia's agent, but cannot tell it from an impostor",
   "Knows the card came from Expedia's real agent, but not yet whom it may act for",
   [
    [
     "That the card came from Expedia's agent, unchanged",
     "Expedia's workload identity token, under Expedia's published keys, and a signature tied to Muse's request",
     "To hire only the real agent",
     "The hire in step 4"
    ],
    [
     "What the agent offers",
     "The claims the card discloses",
     "To decide whether to hire it",
     "Step 4"
    ],
    [
     "Nothing yet about whom the agent acts for",
     "No one, by design",
     "Permission comes separately, from Maya's chain of delegation tokens",
     "Steps 4 to 6"
    ]
   ]
  ],
  "expedia": [
   "Running, but unknown to others",
   "Holds a workload identity token, and has shown it to Muse",
   [
    [
     "A workload identity token naming the agent and its key",
     "Expedia's platform",
     "To prove which software it is",
     "Every call it makes or answers"
    ],
    [
     "That Muse is asking",
     "Muse's own workload identity token and signature",
     "To know whom it describes itself to",
     "This request"
    ]
   ]
  ],
  "expplat": [
   "Runs the agent",
   "Has vouched for the agent and its key",
   [
    [
     "Which software is running, and its key",
     "Its own check of the machine and container",
     "To vouch only for the real agent",
     "Issuing and renewing the token"
    ]
   ]
  ]
 },
 "4": {
  "pip": [
   "Has checked Expedia's agent, but has not hired it",
   "In a live conversation with Expedia's agent",
   [
    [
     "That the other end is Expedia's agent, live now",
     "Its signature over Muse's fresh value, made with the key its workload identity token names",
     "To hand over the task safely",
     "The whole move"
    ]
   ]
  ],
  "relays": [
   "Carry nothing",
   "Carry the conversation, and can reuse none of it",
   [
    [
     "Which messages to forward",
     "The conversation's track names",
     "To deliver, and nothing more",
     "While the conversation lasts"
    ]
   ]
  ],
  "expedia": [
   "Has a workload identity token, but no task",
   "Has the task, and the delegation tokens Muse offered",
   [
    [
     "That the request came from Muse, unchanged",
     "Muse's signature over the exact message",
     "To start work only on a genuine request",
     "Now"
    ],
    [
     "The task, and the delegation tokens for it",
     "Muse",
     "To act for Maya within them",
     "Steps 5 to 7"
    ]
   ]
  ]
 },
 "5": {
  "pipas": [
   "Has nothing for other companies yet",
   "Has signed the root delegation token, and need not be asked again",
   [
    [
     "That Muse holds Maya's €5,000 limit",
     "Muse's own records",
     "To sign a root delegation token that other companies can check",
     "Every later check of the chain"
    ]
   ]
  ],
  "pip": [
   "Has Maya's limit only in its own system",
   "Holds the root, and has delegated housing, up to €1,000",
   [
    [
     "A root delegation token that others can check",
     "Muse's authorization server",
     "To start a chain other companies can verify",
     "Every delegation"
    ],
    [
     "That Expedia's agent holds housing, up to €1,000",
     "Its own signature",
     "To know what it handed out, and to withdraw it",
     "Step 9"
    ]
   ]
  ],
  "expedia": [
   "Has the task, but no housing authority",
   "Holds housing, up to €1,000, and has delegated €400",
   [
    [
     "Housing authority, up to €1,000",
     "A link signed by Muse",
     "To act on housing for Maya",
     "Finding the flat"
    ],
    [
     "That its housing agent may pay a deposit, up to €400",
     "Its own signature",
     "To keep its helper within limits",
     "Paying the deposit"
    ]
   ]
  ],
  "housing": [
   "No authority",
   "Holds a checked chain: a deposit, up to €400",
   [
    [
     "A chain back to Muse's authorization server, each link smaller",
     "Muse and Expedia's agent",
     "To act within limits anyone can check",
     "Paying the deposit"
    ],
    [
     "Maya, only as a code name",
     "The root delegation token",
     "So it cannot learn or reveal who Maya is",
     "Throughout"
    ]
   ]
  ],
  "scouts": [
   "No authority",
   "Each can search, with a short-lived access token for the tool",
   [
    [
     "A search-only link",
     "The housing agent",
     "To search, and nothing else",
     "Searching"
    ],
    [
     "A short-lived access token for the tool, tied to its own key",
     "Airbnb's authorization server",
     "To call the search tool",
     "Each search, for a few minutes"
    ]
   ]
  ],
  "airas": [
   "Knows nothing of the chain",
   "Has checked the chain, and issued the scouts' access tokens",
   [
    [
     "That each scout holds a valid chain, narrowing at every link",
     "The chain, and the scout's proof",
     "To issue access tokens only within Maya's limits",
     "Each new access token"
    ],
    [
     "Where to check whether a link is withdrawn",
     "Muse's published status list",
     "To refuse withdrawn chains",
     "Step 9"
    ]
   ]
  ]
 },
 "6": {
  "pip": [
   "Holds Maya's €5,000 limit",
   "Has made a hand-off that only Expedia can use",
   [
    [
     "That Expedia's agent may close the account, up to €2,000",
     "Muse's authorization server",
     "To limit Expedia to exactly this job",
     "Steps 6 and 7"
    ]
   ]
  ],
  "pipas": [
   "Has signed the root delegation token",
   "Has turned the hand-off into a grant for PayPal",
   [
    [
     "That Expedia's agent is the one the hand-off names",
     "Expedia's agent's workload identity token",
     "To give the grant only to the agent Muse chose",
     "Issuing the grant"
    ]
   ]
  ],
  "expedia": [
   "No authority at PayPal",
   "Holds a PayPal access token, tied to its key",
   [
    [
     "A grant for PayPal, signed by Muse's authorization server",
     "Muse's authorization server",
     "To ask PayPal for an access token",
     "Once, now"
    ],
    [
     "A PayPal access token naming Maya as PayPal knows Maya",
     "PayPal's authorization server",
     "To act at PayPal, up to €2,000",
     "Steps 6 and 7"
    ]
   ]
  ],
  "ppas": [
   "Knows Maya, but not Muse or Expedia",
   "Has issued a PayPal access token for the closure",
   [
    [
     "That Muse's authorization server vouches for Maya, and who is acting",
     "The grant, under the key PayPal trusts by agreement",
     "To decide under its own rules",
     "Issuing the access token"
    ],
    [
     "Which of its customers this is",
     "Its own records",
     "To tie the request to Maya's real account",
     "Now"
    ]
   ]
  ],
  "ppagent": [
   "Expects nothing",
   "Has agreed the closing terms with Expedia",
   [
    [
     "That Expedia's agent acts for Maya, as an adversary",
     "Expedia's signed declaration",
     "To negotiate knowing whose side it is on",
     "The whole conversation"
    ],
    [
     "The agreed terms",
     "Both principals' confirmations",
     "To close exactly as agreed",
     "Step 7"
    ]
   ]
  ],
  "ppsvc": [
   "Not involved",
   "Working on the closure, with an internal token",
   [
    [
     "Which request each call belongs to",
     "PayPal's internal token",
     "To do only this request's work",
     "Each internal call"
    ]
   ]
  ]
 },
 "7": {
  "pip": [
   "Not involved yet",
   "Has relayed Maya's signed approval",
   [
    [
     "What PayPal asked, in a signed challenge",
     "PayPal payments, through two agents",
     "To show Maya the real request",
     "Asking Maya"
    ]
   ]
  ],
  "phone": [
   "Holds Maya's key",
   "Has signed Maya's approval of €1,500",
   [
    [
     "Maya's approval of €1,500",
     "Maya, with a fingerprint",
     "So anyone can check that Maya, not Muse, agreed",
     "Now, and for the regulator in step 11"
    ]
   ]
  ],
  "maya": [
   "Unaware of the €1,520 transfer",
   "Has approved €1,500, on the phone and in PayPal's app",
   [
    [
     "That €1,500 will move, not €1,520",
     "PayPal's challenge, shown on the phone",
     "To agree to the exact transfer",
     "Now"
    ]
   ]
  ],
  "expedia": [
   "Holds the closing terms",
   "Has proof Maya approved, and the single-use access token",
   [
    [
     "That Maya approved €1,500",
     "The phone's signature, under Google's statement",
     "To pass on an approval it can prove",
     "Answering PayPal's agent"
    ],
    [
     "A single-use access token for €1,500",
     "PayPal's authorization server",
     "To give PayPal's agent exactly this approval",
     "Once"
    ]
   ]
  ],
  "ppagent": [
   "Wants to move €1,520",
   "Has moved €1,500",
   [
    [
     "That its request was approved, for €1,500",
     "Expedia's signed answer",
     "To make only the approved transfer",
     "Once"
    ]
   ]
  ],
  "pppay": [
   "Holds Maya's balance",
   "Has moved €1,500, and marked the access token used",
   [
    [
     "That this exact transfer is approved",
     "The single-use access token",
     "To move only approved money, and only once",
     "This transfer"
    ]
   ]
  ],
  "ppas": [
   "Has issued the access token for the closure",
   "Has issued a single-use access token for €1,500",
   [
    [
     "That Maya confirmed €1,500",
     "Maya, in PayPal's own app",
     "To approve under PayPal's own rules",
     "This access token"
    ]
   ]
  ]
 },
 "8": {
  "housing": [
   "Knows Maya's details",
   "Has shared only the budget and dates",
   [
    [
     "What it chose to share",
     "Its own decision",
     "To give scouts only what a search needs",
     "Each search"
    ]
   ]
  ],
  "scouts": [
   "Hold search-only delegation tokens",
   "Have searched, unlinked to Maya",
   [
    [
     "Maya's budget and dates, not Maya's name",
     "The housing agent",
     "To search well without knowing who for",
     "Searching"
    ],
    [
     "Anonymous tokens",
     "Muse's token issuer",
     "To prove they may search, without saying who they are",
     "Each search"
    ]
   ]
  ],
  "attester": [
   "Has issued nothing",
   "Has issued tokens, without knowing where they go",
   [
    [
     "How many tokens each chain got",
     "The scouts' chains",
     "To limit how much each chain can search",
     "Issuing tokens"
    ]
   ]
  ],
  "ohttp": [
   "Carries nothing",
   "Saw addresses, but no searches",
   [
    [
     "The scouts' network addresses",
     "The connections",
     "Only to forward, then forget",
     "Each request"
    ]
   ]
  ],
  "airtool": [
   "Has seen no searches",
   "Has served authorized searches from unknown askers",
   [
    [
     "That some authorized agent searched",
     "A valid token",
     "To serve only authorized searches",
     "Each search"
    ]
   ]
  ]
 },
 "9": {
  "maya": [
   "The search is running",
   "Knows the search stopped, and that a refund is due",
   [
    [
     "That everything stopped, except a deposit already paid",
     "Muse, from every agent's answer",
     "To know what is left to fix",
     "Getting the refund"
    ]
   ]
  ],
  "google": [
   "Maya is signed in",
   "Would tell Muse if Maya signed out",
   [
    [
     "Where to send a sign-out notice for Muse",
     "Maya's sign-in in step 1",
     "To end Muse's session when Maya's ends",
     "Any time"
    ]
   ]
  ],
  "pip": [
   "The housing delegation token is active",
   "Has stopped the search, and withdrawn the delegation token",
   [
    [
     "What each agent did, and what could not be undone",
     "The agents' answers",
     "To tell Maya the truth",
     "Now"
    ],
    [
     "That the housing delegation token is withdrawn",
     "Its own published list",
     "So no agent can use it again",
     "Every later check"
    ]
   ]
  ],
  "expedia": [
   "Running the housing search",
   "Has stopped, and passed the stop on",
   [
    [
     "That Muse stopped the search",
     "Muse's signed cancel",
     "To stop only on a genuine request",
     "Now"
    ]
   ]
  ],
  "housing": [
   "Searching, with a deposit paid",
   "Has stopped, and asked for the refund",
   [
    [
     "That the search is cancelled",
     "Expedia's agent",
     "To stop its scouts",
     "Now"
    ]
   ]
  ],
  "scouts": [
   "Searching",
   "Stopped. Their tokens no longer work.",
   [
    [
     "That the search is cancelled",
     "The housing agent",
     "To stop searching",
     "Now"
    ]
   ]
  ],
  "airas": [
   "Honours the scouts' chain",
   "Refuses the chain",
   [
    [
     "That the housing link is withdrawn",
     "Muse's signed status list",
     "To refuse new access tokens from that chain",
     "Every later request"
    ]
   ]
  ]
 },
 "10": {
  "pip": [
   "The account is closed",
   "Has recorded Maya's opt-out",
   [
    [
     "That this is PayPal's genuine agent",
     "PayPal's website, and the agent's key",
     "To avoid fake bank contact",
     "The conversation"
    ],
    [
     "That PayPal's agent acts for PayPal",
     "Its signed declaration",
     "To weigh its offers accordingly",
     "The conversation"
    ]
   ]
  ],
  "ppco": [
   "Wants to keep Maya as a customer",
   "Has received the opt-out, and stops its offers",
   [
    [
     "That Maya wants no more contact",
     "Muse's signed message ending the conversation",
     "To stop offers, and to show it was told",
     "Any later contact"
    ]
   ]
  ],
  "ppas": [
   "Knows Maya's account",
   "Has issued Muse a PayPal access token",
   [
    [
     "That Muse may see the closed account",
     "Its own rules",
     "To share only what Muse needs",
     "The closing statement"
    ]
   ]
  ]
 },
 "11": {
  "all": [
   "Each keeps its own records",
   "Each holds receipts from the log",
   [
    [
     "A receipt for each record",
     "The evidence log",
     "To prove later what it relied on, and when",
     "Any dispute"
    ]
   ]
  ],
  "log": [
   "Holds nothing for this task",
   "Holds every signed record, watched by witnesses",
   [
    [
     "Every signed record, in order",
     "Every party",
     "To keep a history nobody can rewrite",
     "Months later"
    ]
   ]
  ],
  "reg": [
   "Has questions",
   "Can check every answer itself",
   [
    [
     "Who started, asked, approved and did what",
     "The log's records, under each signer's key",
     "To decide without trusting any one party",
     "The inquiry"
    ]
   ]
  ]
 }
};

// How the world looks when each step starts, and when it ends
const BOOKENDS = {
  1: ['Maya wants help with the move. Muse knows nothing about Maya, and can do nothing for Maya.', 'Muse knows it is Maya, and has recorded in its own system that Maya allows up to €5,000. Maya\'s phone can sign approvals that only Maya can make.'],
  2: ['Muse has never used Airbnb\'s search tool, and has no account there.', 'Muse holds an access token that works only for searching, only at this tool, and has listings it treats as information.'],
  3: ['Muse wants to hire Expedia\'s agent, but cannot tell it apart from an impostor.', 'Muse has the agent\'s card, signed with the key in its workload identity token, so Muse knows which software it is hiring.'],
  4: ['Muse holds Maya\'s access token, but has never spoken to Expedia\'s agent.', 'Muse and Expedia\'s agent are in a live conversation for the move, each sure of the other end.'],
  5: ['Expedia\'s agent has the task, but no agent below it has any authority.', 'A chain of shrinking delegation tokens runs from Muse to eight scouts, each able to search and nothing more.'],
  6: ['PayPal knows Maya, but has never dealt with Muse or Expedia.', 'Expedia\'s agent holds a PayPal access token for the closure, and both sides have agreed the terms.'],
  7: ['PayPal wants to move €1,520, and nobody has approved it.', 'Maya approved €1,500, PayPal moved exactly that, and the account is closed.'],
  8: ['The scouts need to search, and the housing agent knows who Maya is.', 'The scouts have searched, and no one in the search learned that it was for Maya.'],
  9: ['The housing search is running, with eight scouts holding live tokens.', 'Every agent has stopped, the housing delegation token no longer works, and Maya knows a refund is due.'],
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

// If a hub stitched each step together from two-party sessions, instead of the protocol carrying one
// dialog: [what is at stake, with a hub, carried in the dialog, which does better: 'c' carried, 'e' either]
const HUB = {
  4: [
    ['Who can check Muse\'s opening', 'Only Expedia\'s agent, on its own session with Muse', 'Every participant checks Muse\'s signed opening, which names the dialog and who is invited', 'c'],
    ['Proof that both ends are live', 'Each session makes its own handshake, if any', 'Both ends sign the other\'s fresh value inside the dialog', 'c'],
  ],
  5: [
    ['The link between hops', 'Kept in each middle agent\'s memory', 'Each dialog names its parent, and each delegation token names the dialog it was given in', 'c'],
    ['A loop of delegations', 'Visible only in the delegation chain', 'Also visible in the dialog lineage, so an agent that appears twice is refused', 'c'],
    ['If Expedia\'s agent fails', 'Every session it holds is lost, and the scouts run until their tokens expire', 'Another agent can take over as controller, keeping the same dialog', 'c'],
  ],
  6: [
    ['Keeping PayPal out of the housing branch', 'Natural, because every session is separate', 'Expedia\'s agent keeps the bank dialog\'s parent link to itself', 'e'],
  ],
  7: [
    ['The transfer request on its way to Maya', 'Each hop repackages it, and could change the amount', 'PayPal\'s signed request travels unchanged, and the answer binds its hash', 'c'],
    ['Whom PayPal\'s agent believes', 'Only Expedia\'s agent, its hub', 'Maya\'s own signature, checked under Google\'s statement', 'c'],
  ],
  8: [
    ['Nine parties in one search', 'The housing agent sends a copy to each scout, and sees everything', 'One dialog encrypted for the group, with keys that change when a scout leaves', 'c'],
  ],
  9: [
    ['Stopping the whole tree', 'Each middle agent passes the stop on by its own logic', 'The stop follows the dialog links, and the worst outcome comes back up', 'c'],
    ['Was the deposit paid before the stop?', 'Each session has its own order, and only the hub\'s view joins them', 'One numbered sequence of changes', 'c'],
    ['Withdrawing one scout', 'End that scout\'s session', 'Remove the scout, and the search continues', 'c'],
  ],
  10: [
    ['Maya\'s opt-out', 'Lives in one session, so a new session starts without it', 'Recorded in the ended dialog\'s result, which binds the bank', 'c'],
  ],
  11: [
    ['What the regulator gets', 'One log per session per company, joined by each hub', 'One hash-chained history per dialog, linked to its children', 'c'],
  ],
};

// What each company offers today, for the "In the real world" box: [what exists, what this walkthrough adds, links]
const REAL = {
  google: ['Google signs people in to other apps with OpenID Connect, as in step 1.', 'Vouching for a key on Maya\'s phone, so others can check Maya\'s approvals, is not something Google offers today.', [
    ['OpenID Connect at Google', 'https://developers.google.com/identity/openid-connect/openid-connect'],
    ['Discovery document', 'https://accounts.google.com/.well-known/openid-configuration']]],
  pip: ['Muse is Meta\'s personal AI agent, launched in September 2026. It runs in a dedicated virtual machine, and a permissions layer called Sentinel decides what it may reach.', 'Muse does not use these specifications today. Its server signing tokens that other companies check is what the walkthrough adds.', [
    ['Introducing Muse', 'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/']]],
  expedia: ['Expedia Group offers developer APIs, an MCP server for its developer documentation, and has announced an MCP server for partners\' AI agents.', 'Expedia\'s trip agent, housing agent and scouts are illustrative.', [
    ['AI solutions at Expedia Group', 'https://developers.expediagroup.com/docs/ai-solutions']]],
  airbnb: ['Airbnb has no public API or MCP server for AI agents. Its Partner API is open by invitation to property-management and channel-manager companies.', 'The search tool and its authorization server show how a listings tool would work with these specifications.', [
    ['Airbnb partners', 'https://www.airbnb.com/partner'],
    ['Airbnb API terms', 'https://www.airbnb.com/terms/api']]],
  paypal: ['PayPal runs an official MCP server for AI agents, and its REST APIs use OAuth 2.0.', 'Here PayPal plays Maya\'s bank. Closing an account through agent-to-agent dialogs, and accepting a grant from Muse\'s authorization server, are illustrative.', [
    ['PayPal MCP server', 'https://developer.paypal.com/ai-tools/mcp-server'],
    ['PayPal REST authentication', 'https://developer.paypal.com/api/rest/authentication/']]],
};

// Actors that do not exist today as shown. Each gets a small "Illustrative" tag.
const ILLUSTRATIVE = new Set(['pipas', 'attester', 'expedia', 'expplat', 'housing', 'scouts', 'airtool', 'airas', 'airup', 'ppagent', 'ppco']);

// The overview at the top: one line per step, and every actor described the same way
const STORY = {
  1: 'Maya signs in to Muse with Google, and allows up to €5,000 for the move.',
  2: 'Muse looks at flats itself, using Airbnb\'s search tool for the first time.',
  3: 'Before hiring Expedia\'s trip agent, Muse asks for its card and checks the agent\'s workload identity token, so Muse knows which software it is hiring.',
  4: 'Muse hires Expedia\'s trip agent, and opens a dialog for the move.',
  5: 'Expedia hands the flat hunt to its housing agent and eight scouts, each with a narrower delegation token. The scouts use the Airbnb tool from step 2.',
  6: 'To close Maya\'s old account, Expedia\'s agent gets a PayPal access token through Muse\'s authorization server.',
  7: 'PayPal asks for approval of one transfer, and Maya approves €1,500, on the phone and in PayPal\'s app.',
  8: 'The scouts search without revealing whom they search for.',
  9: 'Maya stops the housing search, and the stop and the withdrawal reach every scout.',
  10: 'After the move, PayPal\'s company agent gets in touch, and Maya opts out of further contact.',
  11: 'Months later, a regulator checks who approved the transfer, from records nobody could alter.',
};
// actor: [role in standards terms, what it does in the move, what Muse uses it for ('' if Muse does not deal with it directly)]
const OVERVIEW = {
  maya: ['The principal, and the OAuth resource owner', 'The person everyone acts for. Sets the limits and approves what matters.', 'Muse acts for Maya, and asks Maya to approve what matters'],
  phone: ['A device holding a key bound to Maya', 'Signs Maya\'s approvals, only after Maya\'s fingerprint', 'To get Maya\'s own approval, which Muse cannot fake'],
  google: ['OpenID Provider', 'Signs Maya in, and vouches for the key on Maya\'s phone', 'To know that the person is Maya, and to hear if Maya signs out'],
  pip: ['AI agent, OAuth client, and controller of the task\'s dialog', 'Maya\'s agent. Plans the move and hands parts of it to others.', ''],
  pipas: ['Authorization server', 'Records Maya\'s limit, and signs the root delegation token and the hand-off to PayPal', 'To turn Maya\'s limit into tokens other companies can check'],
  attester: ['Privacy Pass attester and issuer', 'Gives the scouts anonymous tokens after checking their delegation chain', ''],
  expedia: ['AI agent, OAuth client, and controller of its dialogs', 'Runs the move for Muse, and delegates parts of it within Expedia', 'To hand over the move'],
  expplat: ['Workload identity issuer', 'Gives Expedia\'s agents their own identity, tied to their keys', ''],
  housing: ['AI agent', 'Finds the flat, pays the deposit, and directs the scouts', ''],
  scouts: ['AI agents and OAuth clients', 'Search listings, each with a narrow, short-lived token', ''],
  airtool: ['Resource server, an MCP server', 'Answers listing searches', 'To search for flats itself, in step 2'],
  airas: ['Authorization server', 'Issues access tokens for the search tool, to Muse and later to the scouts', 'To get an access token for the search tool'],
  airup: ['Resource server', 'Answers the search tool, which uses its own token', ''],
  ppas: ['Authorization server', 'Turns Muse\'s grant into a PayPal access token, and approves the single transfer', 'To get account access after the move, in step 10'],
  ppagent: ['AI agent, and resource server for the PayPal access token', 'Closes Maya\'s account with Expedia\'s agent', ''],
  ppsvc: ['Internal services', 'Do the closure\'s work inside PayPal, with an internal token', ''],
  pppay: ['Resource server', 'Moves money, only with approval for that exact transfer', ''],
  ppco: ['AI agent', 'Speaks for PayPal after the move', 'To hear PayPal\'s closing statement, and record Maya\'s opt-out'],
  relays: ['MOQT relays', 'Carry Muse\'s dialog with Expedia, without being able to reuse it', 'To reach Expedia\'s agent'],
  ohttp: ['Oblivious HTTP relay', 'Hides the scouts\' network addresses from Airbnb', ''],
  log: ['Transparency log, with witnesses', 'Keeps every signed record, in an order nobody can rewrite', ''],
  reg: ['Regulator', 'Checks, months later, who approved what', ''],
};

// The overview picture: every main party, and an arrow for what each one wants from the party it calls.
// nodes: [actor, x, y] in a 1280 × 880 canvas. arrows: [from, to, what it wants, step where it happens]
const PICTURE = {
  nodes: [
    ['google', 90, 250], ['ppco', 360, 110], ['ppas', 640, 110], ['ppagent', 960, 110], ['pppay', 1180, 250],
    ['maya', 90, 380], ['pip', 360, 380], ['expedia', 640, 380],
    ['phone', 90, 620], ['pipas', 360, 680],
    ['housing', 860, 520], ['scouts', 1150, 620],
    ['reg', 90, 800], ['log', 360, 800], ['airas', 860, 800], ['airtool', 1160, 800],
  ],
  arrows: [
    ['maya', 'pip', 'Handle my move, up to €5,000', 1],
    ['pip', 'google', 'Is this really Maya?', 1],
    ['pip', 'phone', 'Maya\'s own yes, for what matters', 7],
    ['pip', 'pipas', 'Tokens that others can check', 5],
    ['pip', 'airas', 'An access token for the search tool', 2],
    ['pip', 'expedia', 'Run the move for Maya', 4],
    ['expedia', 'housing', 'Find a flat, with a deposit up to €400', 5],
    ['housing', 'scouts', 'Search listings, and nothing more', 5],
    ['scouts', 'airas', 'A short-lived access token', 5],
    ['scouts', 'airtool', 'Listings, without saying who for', 8],
    ['expedia', 'ppas', 'A PayPal access token', 6],
    ['expedia', 'ppagent', 'Close Maya\'s account', 6],
    ['ppagent', 'pppay', 'Move exactly €1,500', 7],
    ['ppco', 'pip', 'Keep Maya as a customer', 10],
    ['reg', 'log', 'Who approved the transfer?', 11],
  ],
  // drawn only when that step is selected: steps whose arrows the full picture leaves out
  only: {
    3: {
      nodes: [['expplat', 640, 560]],
      arrows: [
        ['pip', 'expedia', 'Your card, signed by your software', 3],
        ['expedia', 'expplat', 'A workload identity token', 3],
      ],
    },
    9: {
      arrows: [
        ['maya', 'pip', 'Stop the housing search', 9],
        ['google', 'pip', 'End Maya\'s session, Maya signed out', 9],
        ['pip', 'expedia', 'Cancel the housing branch', 9],
        ['expedia', 'housing', 'Stop, and report what was done', 9],
        ['housing', 'scouts', 'Stop now', 9],
        ['scouts', 'airas', 'Another access token (refused)', 9],
      ],
    },
  },
};
