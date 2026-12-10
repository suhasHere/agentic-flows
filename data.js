// Standards, call flows and message examples, copied from https://suhashere.github.io/agentic-standards/
const DT = d => 'https://datatracker.ietf.org/doc/' + d + '/';
const GH = d => 'https://github.com/suhasHere/' + d;
const S = {
  // existing standards and drafts by others
  oidc: ['o','OpenID Connect','OpenID Connect Core 1.0','https://openid.net/specs/openid-connect-core-1_0.html','Authenticates the person at their own identity provider and gives each relying party a pairwise identifier.'],
  oauth21: ['o','OAuth 2.1','draft-ietf-oauth-v2-1',DT('draft-ietf-oauth-v2-1'),'The baseline authorization framework, with the code flow and its security fixes folded in.'],
  par: ['o','PAR · RFC 9126','Pushed Authorization Requests',DT('rfc9126'),'Sends the authorization request over a back channel so the browser cannot tamper with it.'],
  pkce: ['o','PKCE · RFC 7636','Proof Key for Code Exchange',DT('rfc7636'),'Stops an intercepted authorization code from being redeemed by anyone else.'],
  rar: ['o','RAR · RFC 9396','Rich Authorization Requests',DT('rfc9396'),'Describes exactly what is authorized, such as "relocation, up to EUR 5,000", in structured details.'],
  dpop: ['o','DPoP · RFC 9449','Demonstrating Proof of Possession',DT('rfc9449'),'Binds a token to a key the client holds, so a copied token cannot be replayed.'],
  mcp: ['o','MCP','Model Context Protocol','https://modelcontextprotocol.io/specification','How an agent calls a tool, including how the tool asks for authorization.'],
  prm: ['o','Protected Resource Metadata · RFC 9728','OAuth 2.0 Protected Resource Metadata',DT('rfc9728'),'Lets an unfamiliar tool tell the agent which authorization server to use.'],
  asmeta: ['o','AS Metadata · RFC 8414','OAuth 2.0 Authorization Server Metadata',DT('rfc8414'),'Lets the agent discover and verify the authorization server it was pointed to.'],
  cimd: ['o','Client ID Metadata Document','draft-ietf-oauth-client-id-metadata-document',DT('draft-ietf-oauth-client-id-metadata-document'),'Lets an agent use a URL as its client ID, so it needs no prior registration.'],
  resind: ['o','Resource Indicators · RFC 8707','Resource Indicators for OAuth 2.0',DT('rfc8707'),'Limits a token to one tool, so it cannot be reused at another.'],
  tokex: ['o','Token Exchange · RFC 8693','OAuth 2.0 Token Exchange',DT('rfc8693'),'Trades one token for another that names a new actor, the basis of delegation.'],
  wcreds: ['o','WIMSE Workload Credentials','draft-ietf-wimse-workload-creds',DT('draft-ietf-wimse-workload-creds'),'Gives each agent instance an attested identity and a key only it holds.'],
  wpt: ['o','WIMSE WPT','Workload Proof Token, draft-ietf-wimse-wpt',DT('draft-ietf-wimse-wpt'),'Proves on each request that the caller holds its workload key.'],
  whttpsig: ['o','WIMSE HTTP Signatures','draft-ietf-wimse-http-signature',DT('draft-ietf-wimse-http-signature'),'Workload proof that also covers the request method, path, and body.'],
  spiffe: ['o','SPIFFE','Secure Production Identity Framework for Everyone','https://spiffe.io/docs/latest/spiffe-about/overview/','Attests a workload from its platform and issues its identity.'],
  aims: ['o','AIMS','draft-ietf-wimse-aims',DT('draft-ietf-wimse-aims'),'Keeps an agent\'s identity and its delegated authority separate, so each can be withdrawn alone.'],
  httpsig: ['o','HTTP Message Signatures · RFC 9421','HTTP Message Signatures',DT('rfc9421'),'Signs selected parts of an HTTP message, such as a transfer\'s body.'],
  moqt: ['o','MOQT','Media over QUIC Transport',DT('draft-ietf-moq-transport'),'Carries dialogs between organizations through relays.'],
  c4m: ['o','MoQ C4M','draft-ietf-moq-c4m',DT('draft-ietf-moq-c4m'),'Authorizes which tracks a relay may carry.'],
  a2a: ['o','A2A Agent Card','Agent-to-Agent Protocol','https://a2a-protocol.org/latest/specification/','Publishes what an agent is and what it can do, before any proof.'],
  dbind: ['o','Dialog Binding for WIMSE','draft-reddy-wimse-oauth-dialog-binding',DT('draft-reddy-wimse-oauth-dialog-binding'),'Binds HTTP calls made for a dialog to that dialog.'],
  actor: ['o','OAuth Actor Profile','draft-mcguinness-oauth-actor-profile',DT('draft-mcguinness-oauth-actor-profile'),'Records who acted for whom in a chain of token exchanges.'],
  asor: ['o','Agent Delegation Chain','draft-asor-wimse-agent-delegation-chain',DT('draft-asor-wimse-agent-delegation-chain'),'Delegation tokens that agents chain from hop to hop.'],
  dsdjwt: ['o','Delegate SD-JWT','draft-ietf-oauth-delegate-sd-jwt',DT('draft-ietf-oauth-delegate-sd-jwt'),'Delegation expressed as selectively disclosable SD-JWTs.'],
  idchain: ['o','Identity Chaining','draft-ietf-oauth-identity-chaining',DT('draft-ietf-oauth-identity-chaining'),'Carries identity and authorization from one trust domain into another.'],
  idjag: ['o','ID-JAG','Identity Assertion Authorization Grant',DT('draft-ietf-oauth-identity-assertion-authz-grant'),'Uses an identity assertion as a grant at another domain\'s authorization server.'],
  txn: ['o','Transaction Tokens','draft-ietf-oauth-transaction-tokens',DT('draft-ietf-oauth-transaction-tokens'),'Carries the caller and the context of one transaction through internal services.'],
  jwtauth: ['o','JWT Client Auth · RFC 7523','JWT Profile for Client Authentication',DT('rfc7523'),'Authenticates the client to the authorization server with a signed assertion.'],
  txnch: ['o','Transaction Challenge','draft-rosomakho-oauth-txn-challenge',DT('draft-rosomakho-oauth-txn-challenge'),'Lets an API refuse one action until it is approved.'],
  ciba: ['o','CIBA','Client-Initiated Backchannel Authentication','https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html','Asks the person to approve on their own device, out of band.'],
  dtr: ['o','Deferred Token Response','draft-ietf-oauth-deferred-token-response',DT('draft-ietf-oauth-deferred-token-response'),'Lets a token request wait until an approval arrives.'],
  sdjwt: ['o','SD-JWT · RFC 9901','Selective Disclosure for JWTs',DT('rfc9901'),'Reveals only the claims a verifier needs.'],
  mls: ['o','MLS · RFC 9420','Messaging Layer Security',DT('rfc9420'),'End-to-end group keys that change as members join and leave.'],
  ohttp: ['o','Oblivious HTTP · RFC 9458','Oblivious HTTP',DT('rfc9458'),'Hides who is asking from the server that answers.'],
  pp: ['o','Privacy Pass · RFC 9576','Privacy Pass Architecture',DT('rfc9576'),'Unlinkable tokens that prove authorization without identifying the client.'],
  status: ['o','Token Status List','draft-ietf-oauth-status-list',DT('draft-ietf-oauth-status-list'),'Lets a verifier check whether a token has been revoked.'],
  ssf: ['o','Shared Signals (SSF)','OpenID Shared Signals Framework','https://openid.net/specs/openid-sharedsignals-framework-1_0.html','Pushes security events between organizations.'],
  caep: ['o','CAEP','Continuous Access Evaluation Profile','https://openid.net/specs/openid-caep-1_0.html','Event types that tell a receiver a session or credential changed.'],
  bclogout: ['o','Back-Channel Logout','OpenID Connect Back-Channel Logout','https://openid.net/specs/openid-connect-backchannel-1_0.html','Ends relying-party sessions when the person signs out.'],
  set: ['o','SET · RFC 8417','Security Event Token',DT('rfc8417'),'The signed envelope that security events travel in.'],
  scitt: ['o','SCITT','draft-ietf-scitt-architecture',DT('draft-ietf-scitt-architecture'),'An append-only, witnessed log of signed statements.'],
  trail: ['o','TRAIL','draft-nassar-agentproto-trail',DT('draft-nassar-agentproto-trail'),'Audit records for agent interactions.'],
  stir: ['o','STIR · RFC 8224','Authenticated Identity Management in SIP',DT('rfc8224'),'Attests the calling phone number, but not who the caller acts for.'],
  rcd: ['o','Rich Call Data · RFC 9795','PASSporT Extension for Rich Call Data',DT('rfc9795'),'Carries a signed caller name, logo, and call reason with a phone call.'],
  unsub: ['o','One-Click Unsubscribe · RFC 8058','Signaling One-Click Functionality for List Email Headers',DT('rfc8058'),'Lets a person stop further email from a sender with one action.'],
  roughtime: ['o','Roughtime · RFC 10049','Roughtime',DT('rfc10049'),'Signed, verifiable time for records.'],

  // Cisco, posted
  pace: ['p','PACE -02','draft-nandakumar-agentproto-pace',DT('draft-nandakumar-agentproto-pace'),'One dialog for the whole task, authenticated end to end through relays, with a roster, scoped cancellation that reaches every linked dialog, and a hash-chained history of its states.'],
  pacehttp: ['p','PACE over HTTP -00','draft-nandakumar-agentproto-pace-http',DT('draft-nandakumar-agentproto-pace-http'),'Runs the same dialog over HTTP, for a bank that hosts its side.'],
  paceauthz: ['p','PACE Authorization -00','draft-nandakumar-agentproto-pace-authz',DT('draft-nandakumar-agentproto-pace-authz'),'Signed checkpoints for one action, approvals by a named approver, commitments every principal confirms, and the records an auditor needs.'],
  wptmsg: ['p','WPT Message Binding -01','draft-nandakumar-wimse-wpt-message-binding',DT('draft-nandakumar-wimse-wpt-message-binding'),'Binds a workload proof to one message, so a relay that copies credentials into its own message is caught.'],
  dbc: ['p','Delegator-Bound Chains -01','draft-nandakumar-wimse-delegator-bound-chains',DT('draft-nandakumar-wimse-delegator-bound-chains'),'Delegation that each delegator signs itself and that only narrows, with a per-chain pseudonym for the person.'],
  revoke: ['p','Delegation Revocation Events -01','draft-nandakumar-oauth-delegation-revocation',DT('draft-nandakumar-oauth-delegation-revocation'),'Revokes one delegation, and everything below it, across every issuer in the chain.'],
  abte: ['p','Actor-Bound Token Exchange -00','draft-nandakumar-oauth-actor-bound-token-exchange',DT('draft-nandakumar-oauth-actor-bound-token-exchange'),'Issues a token that only the named actor can use, even after crossing authorization servers.'],
  sdcard: ['p','Agent SD-Card -00','draft-nandakumar-agent-sd-card',DT('draft-nandakumar-agent-sd-card'),'Agent metadata the agent discloses selectively, for discovery and authentication.'],

  // Cisco, awaiting submission
  oidcp: ['a','OIDC Profile for Agent Dialogs','draft-nandakumar-agentproto-oidc-profile',GH('draft-nandakumar-agentproto-oidc-profile'),'How an agent uses the person\'s sign-in without ever passing it on as authority.'],
  kbia: ['a','Key-Bound Identity Assertions','draft-jennings-oauth-key-bound-id','https://github.com/fluffy/moq-mocha/blob/main/draft-jennings-oauth-key-bound-id.md','The identity provider binds the person to a key on their device, so a statement they sign is provably theirs and not their agent\'s.'],
  dpophs: ['a','DPoP with HTTP Message Signatures','draft-nandakumar-oauth-dpop-httpsig',GH('draft-nandakumar-oauth-dpop-httpsig'),'Lets a DPoP proof cover the request body, such as the amount of a transfer.'],
  dpopmsg: ['a','DPoP Message Binding','draft-nandakumar-oauth-dpop-message-binding',GH('draft-nandakumar-oauth-dpop-message-binding'),'Binds a DPoP proof to one dialog message, for agents that hold only a DPoP-bound token.'],
  wptmoqt: ['a','WPT for MOQT Objects','draft-nandakumar-moq-wpt-object-binding',GH('draft-nandakumar-moq-wpt-object-binding'),'Binds a workload proof to a MOQT object and its position in a track.'],
  topo: ['a','Agentic Dialog Evolution','draft-nandakumar-agentproto-dialog-topologies',GH('draft-nandakumar-agentproto-dialog-topologies'),'Compares a hub composing two-party dialogs with a protocol that carries one evolving dialog state.'],
  rarn: ['a','Narrowing Authorization Details','draft-nandakumar-oauth-rar-narrowing',GH('draft-nandakumar-oauth-rar-narrowing'),'Rules that let a verifier check that each delegation narrows the one before it.'],
  withheld: ['a','Withheld Prior Actors','draft-nandakumar-oauth-withheld-actors',GH('draft-nandakumar-oauth-withheld-actors'),'Hides earlier actors in a chain from a party that should not see them, while keeping the chain verifiable.'],
  pcg: ['a','Principal-Confirmed Grants','draft-nandakumar-oauth-principal-confirmed-grants',GH('draft-nandakumar-oauth-principal-confirmed-grants'),'A grant that the person confirms with their own key, so no agent can approve on their behalf.'],
  pacemls: ['a','MLS Keys for PACE Dialogs','draft-nandakumar-agentproto-pace-mls',GH('draft-nandakumar-agentproto-pace-mls'),'End-to-end keys for a dialog, so relays and hubs cannot read it.'],
  pacetel: ['a','PACE for Telephony','draft-nandakumar-agentproto-pace-telephony',GH('draft-nandakumar-agentproto-pace-telephony'),'Carries an agent dialog over SIP and the PSTN, and records what STIR attested about the call.'],
  ppagents: ['a','Privacy Pass for Delegated Agents','draft-nandakumar-privacypass-delegated-agents',GH('draft-nandakumar-privacypass-delegated-agents'),'Lets a delegated agent search unlinkably, proving authorization without revealing the person.'],
};

const CARDS = [
  [1,'Maya signs in to Pip','Who is the person, and can a statement be proven to come from them rather than their agent?',['oidc','oauth21','par','pkce','rar','dpop','oidcp','kbia']],
  [2,'Pip uses an unfamiliar tool','Can an agent get a narrow token for a tool it has never seen, with no prior registration?',['mcp','prm','asmeta','cimd','resind','tokex']],
  [3,'Agents get their own identities','Which agent is this, and does it hold its own key?',['wcreds','wpt','whttpsig','spiffe','aims','httpsig','sdcard','a2a']],
  [4,'Pip opens a dialog with Atlas','Are both ends authenticated end to end through relays, and is every message bound to one task?',['moqt','c4m','a2a','dbind','pace','pacehttp','wptmsg','dpopmsg','wptmoqt','topo']],
  [5,'Delegation down the housing branch','Does authority narrow at every hop, signed by the agent that delegates it?',['tokex','actor','asor','dsdjwt','dbc','rarn','withheld']],
  [6,'Crossing into the bank','How does delegated authority cross into another organization\'s authorization server?',['idchain','idjag','txn','jwtauth','abte']],
  [7,'Approving one transfer','May this one action happen, did the person approve it, and can only the approved agent use it?',['txnch','ciba','dtr','paceauthz','abte','pcg','kbia']],
  [8,'Need to know','Does each party learn only what it needs about the person and the task?',['sdjwt','mls','ohttp','pp','dbc','pacemls','ppagents']],
  [9,'"Stop the housing search"','Does a stop, and the revocation behind it, reach agents the person has never heard of?',['status','ssf','caep','bclogout','set','revoke','pace']],
  [10,'After the move','Whose side is the other party on, why is it calling, and can the person decline further contact?',['pace','pacetel','stir','rcd','unsub'],'Only PACE covers this for agents; existing standards cover phone and email'],
  [11,'Answering the regulator','Can anyone prove, months later, who authorized what and whether it was within the delegation?',['scitt','trail','roughtime','pace','paceauthz','dbc']],
];

const HOW = {
  1: {
    oidc: 'Pip receives an ID Token for Maya from the OpenID Provider, checks its signature, audience and nonce, and starts its own session. The pairwise subject keeps other parties from linking Maya.',
    oauth21: 'Pip, a confidential client, gets the relocation grant through the authorization code flow at AS-P.',
    par: 'Pip pushes the authorization request to AS-P over a back channel, so the browser carries only a request_uri.',
    pkce: 'Pip sends a code_challenge and redeems the code with the verifier, so an intercepted code is useless.',
    rar: 'The request carries authorization_details for the relocation, which Maya consents to.',
    dpop: 'Pip redeems the code with a DPoP proof from its own key k, so the relocation token T0 is bound to k.',
    oidcp: 'Says how Pip uses the sign-in for its own session and never forwards the ID Token or T0 as authority.',
    kbia: 'Maya\'s OpenID Provider binds Maya to a key m in the phone\'s secure hardware, usable only after the fingerprint, so a statement signed with m is provably Maya\'s.'
  },
  2: {
    mcp: 'Pip calls a listings tool it has never used, and the tool answers 401 to start authorization.',
    prm: 'The 401 points to the tool\'s metadata, which names its authorization server. Pip checks that the resource matches the URL it called.',
    asmeta: 'Pip fetches the authorization server\'s metadata and checks that the issuer matches.',
    cimd: 'Pip\'s client_id is a URL serving its metadata document, so the listings authorization server needs no prior registration.',
    resind: 'Pip asks for a token whose audience is this tool alone, so it cannot be reused at another.',
    tokex: 'When the tool calls an upstream API, it gets its own token by exchange rather than forwarding Pip\'s.'
  },
  3: {
    wcreds: 'Each platform issues its agents a Workload Identity Token naming the agent and a key only that instance holds.',
    wpt: 'Later, on each HTTP request, as to Ledger in step 6, Atlas proves it holds its key, bound to the target and to the other tokens on the request.',
    whttpsig: 'Pip signs its request and requires a signed answer, so the card Atlas returns is bound to Atlas\'s key and to this one request.',
    spiffe: 'Platforms attest each agent from node and container attributes before issuing its identity.',
    aims: 'Keeps which software is calling separate from on whose behalf, so each can be withdrawn alone.',
    httpsig: 'The signature format WIMSE uses to cover a request, or a response and the request it answers.',
    sdcard: 'An agent describes itself with claims it discloses selectively to the peer that asks.',
    a2a: 'Pip reads Atlas\'s Agent Card to learn what it offers. The card is a claim until the signature checks out.'
  },
  4: {
    moqt: 'Pip and Atlas share no server and talk through MOQT relays that terminate TLS on each hop.',
    c4m: 'Each relay authorizes only the tracks it carries.',
    a2a: 'Pip reads Atlas\'s Agent Card for claims about Atlas, but not proof that it is talking to Atlas.',
    dbind: 'HTTP calls made for the dialog carry the dialog context, covered by the workload proof.',
    pace: 'Pip opens d-task with OPEN, Atlas answers ACCEPT and Pip answers UPDATE. Each proof echoes the other\'s nonce, so both ends are authenticated end to end through the relays.',
    pacehttp: 'The same dialog over HTTP, which d-bank uses later when the bank hosts its side.',
    wptmsg: 'Pip\'s proof covers the hash of the OPEN itself, so a relay that copies the credentials into its own OPEN fails.',
    dpopmsg: 'An agent that holds only a DPoP-bound token makes the same message-bound proof with its DPoP key.',
    wptmoqt: 'The proof also covers the MOQT object\'s track and position, so a relay cannot move it.',
    topo: 'Compares a hub that composes two-party dialogs with one dialog the protocol carries, the choice behind d-task and the dialogs linked to it.'
  },
  5: {
    tokex: 'A scout presents its chain as the subject_token at the listings authorization server and gets a short-lived token bound to its key.',
    actor: 'The act claim records who acted for whom, but on its own only informs.',
    asor: 'Delegation tokens chained from agent to agent, the base the housing chain builds on.',
    dsdjwt: 'An alternative form for the same chain, as selectively disclosable SD-JWTs.',
    dbc: 'Pip signs DT_1 for Atlas, and Atlas signs DT_2 for the housing agent, each with its own key, the parent\'s hash and the dialog it came from, so only the delegator can make a link.',
    rarn: 'Gives the housing agent a defined way to check that "deposit, at most €400" is no broader than "housing, at most €1,000".',
    withheld: 'Lets a verifier down the chain check it without seeing every earlier actor.'
  },
  6: {
    idchain: 'Atlas trades the hand-off token at AS-P for a grant addressed to the bank\'s authorization server.',
    idjag: 'Plays the role of that grant when Maya\'s identity provider issues it instead.',
    txn: 'Inside the bank, internal calls carry a Transaction Token with the subject and the dialog, not Atlas\'s token.',
    jwtauth: 'Atlas presents the grant to AS-B as a JWT assertion.',
    abte: 'Binds the bank token to Atlas\'s key, so it stays usable only by Atlas after crossing authorization servers.'
  },
  7: {
    txnch: 'The payment API refuses the €1,520 transfer with a signed challenge naming exactly this transfer and Ledger\'s key.',
    ciba: 'Used when the approver is Maya\'s identity provider rather than the bank.',
    dtr: 'Atlas redeems the challenge with a deferred request and polls while the bank asks Maya.',
    paceauthz: 'Ledger\'s checkpoint request travels up through Atlas to Pip, and each signed response hashes the request it answers and may only narrow it, so €1,520 can become €1,500 but never more.',
    abte: 'Without a resource challenge, Atlas gets a single-use token bound to Ledger\'s key by actor-bound exchange.',
    pcg: 'Maya could confirm the relocation grant itself with m when it is set up, so every receiver sees that Maya set its limits.',
    kbia: 'Maya\'s phone signs the €1,500 confirmation with m after the fingerprint, and the KBIA proves it was Maya, not Pip.'
  },
  8: {
    sdjwt: 'Scouts receive Maya\'s budget and dates as disclosed claims, not Maya\'s name or bank.',
    mls: 'Each dialog\'s content is encrypted under its own group, and keys change when a scout leaves.',
    ohttp: 'Scouts search through an oblivious relay, so the listings server never sees their address.',
    pp: 'Unlinkable tokens let a scout prove it may search without saying who it is.',
    dbc: 'Each chain names Maya by a per-chain pseudonym that only the root issuer can resolve.',
    pacemls: 'Puts each PACE dialog under its own MLS group, so relays and hubs route without reading.',
    ppagents: 'The housing agent hands each scout 50 tokens from its delegation, so the listings server learns only that an authorized agent searched.'
  },
  9: {
    status: 'Pip marks DT_1 invalid in its status list, and the listings authorization server refuses any chain that contains it.',
    ssf: 'Carries the same cascade when it starts from Maya\'s identity provider.',
    caep: 'A session-revoked event from Maya\'s identity provider starts the same cascade from Pip.',
    bclogout: 'If Maya signs out at the OpenID Provider, the logout token starts the same cascade from Pip.',
    set: 'The signed envelope Pip\'s revocation event travels in, and each agent relays it wrapped in its own.',
    revoke: 'Pip revokes DT_1 by issuer and identifier, and Atlas and the housing agent relay it to every holder of a credential derived from it, including scouts Pip never heard of.',
    pace: 'CANCEL with scope subtree stops the work in every linked dialog, and the aggregated answer tells Maya the €400 deposit already took effect.'
  },
  10: {
    pace: 'The bank\'s agent must state a purpose and a basis to open a dialog. Pip ends it with contact limits, and later contact is refused as unwanted. Pairwise identifiers keep the bank from linking Maya elsewhere.',
    pacetel: 'Carries the same dialog over a phone call, and records what STIR attested about the caller.',
    stir: 'Attests the calling number for a phone call, but not on whose behalf an agent calls.',
    rcd: 'A phone call can carry a signed call reason, the closest analogue to a stated purpose.',
    unsub: 'Email can stop further contact with one action, the closest analogue to contact limits.'
  },
  11: {
    scitt: 'Each party logs the signed objects it relied on and keeps a receipt for each.',
    trail: 'An alternative audit log with witnessed tree heads, keyed by dialog.',
    roughtime: 'Gives verifiable time for when each record was accepted.',
    pace: 'The TERMINATE result and each dialog\'s log, naming every entry by sender and position, show that Ledger acted on Atlas\'s response and not another.',
    paceauthz: 'The checkpoints, the challenge and Maya\'s confirmation verify from public keys alone, so Maya\'s agreement to €1,500 does not rest on Pip\'s word.',
    dbc: 'On the housing branch every link verifies, and only resolving the pseudonym to Maya needs the root issuer.'
  }
};

const FLOWS = {
  1: { p: [['maya','Maya','in a browser'],['phone','Maya\'s phone','OP\'s app'],['pip','Pip','Domain P'],['op','Maya\'s OP','identity provider'],['asp','AS-P','Domain P']], m: [
    ['maya','pip','GET Pip\'s web app. Maya asks to sign in.',[]],
    ['pip','maya','302 redirect to Maya\'s OP, carrying Pip\'s login request',['oidc'],1],
    ['maya','op','GET /authorize: the browser carries Pip\'s login request, with a fresh nonce',['oidc'],0,'p1-auth'],
    ['op','maya','200 login page',['oidc'],1],
    ['maya','op','POST: Maya authenticates, for example with a passkey',['oidc']],
    ['op','maya','302 redirect back to Pip, with a one-time code',['oidc'],1],
    ['maya','pip','GET /cb: the browser delivers the code to Pip',['oidc']],
    ['-','While the browser waits, Pip redeems the code with the OP directly',[]],
    ['pip','op','POST /token: redeem the code',['oidc']],
    ['op','pip','200: ID Token for Pip alone, with a pairwise subject',['oidc'],1,'p1-idt'],
    ['pip','pip','Check signature, issuer, audience, expiry and nonce, then start Pip\'s own session',['oidc','oidcp']],
    ['pip','maya','200: Pip\'s page, with Maya signed in',[],1],
    ['=', 'Maya is signed in to Pip', ['Pip knows Maya as pw-3f9a71c2, an identifier only Pip sees', 'Pip has its own session for Maya, linked to the OP\'s session so a logout can end it', 'Pip has no authority yet. Sign-in proves who Maya is, not what Pip may do.']],
    ['maya','pip','POST: Maya asks Pip to plan the move',[]],
    ['?','Pushing keeps the grant and its limits out of the browser, where an extension or an edited URL could change them. The browser carries only a reference.',['par']],
    ['pip','asp','POST /par: the request for "relocation, up to €5,000", with a signed client assertion and a code challenge',['par','jwtauth','pkce','rar'],0,'p1-par'],
    ['asp','pip','201: request_uri, a reference to the pushed request',['par'],1,'p1-parr'],
    ['pip','maya','302 redirect to AS-P, carrying only client_id and request_uri',['par'],1],
    ['maya','asp','GET /authorize: the browser carries only client_id and request_uri',['par'],0,'p1-front'],
    ['-','AS-P signs Maya in through the OP with the same redirects as messages 2 to 7. Maya already has a session at the OP, so there is no new login.',['oidc']],
    ['asp','maya','200 consent page: relocation, up to €5,000, for Pip',['rar'],1],
    ['maya','asp','POST: Maya consents',['rar']],
    ['=', 'Maya has approved the relocation grant', ['AS-P records that Maya consented to relocation, up to €5,000, for Pip', 'Nothing is issued yet, and the browser saw only a reference to the grant']],
    ['asp','maya','302 redirect back to Pip, with the authorization code',['oauth21'],1,'p1-code'],
    ['maya','pip','GET /cb: the browser delivers the code to Pip',['oauth21']],
    ['?','The code alone is not enough. The verifier proves Pip started this request, and the DPoP proof ties the token to Pip\'s key, so a stolen code or token is useless.',['pkce','dpop']],
    ['pip','asp','POST /token: code, code verifier, a fresh client assertion, and a DPoP proof whose header carries Pip\'s public key k',['pkce','jwtauth','dpop'],0,'p1-tok'],
    ['asp','asp','Hash the key from the proof into a thumbprint, and bind the token to it',['dpop']],
    ['asp','pip','200: access token T0 bound to k, and a refresh token',['oauth21','dpop'],1,'p1-t0'],
    ['pip','maya','200: Pip\'s page. The move can start.',[],1],
    ['=', 'Pip holds the relocation grant', ['T0: relocation, up to €5,000, for Pip', 'T0 is bound to Pip\'s key k, so a copy is useless to anyone else', 'Pip can act for Maya within the grant, but cannot speak as Maya']],
    ['?','Pip relays everything Maya approves later, so a signature Pip could make would prove nothing. Maya needs a key that Pip never holds. This is set up once, when Maya installs the OP\'s app on the phone.',['kbia']],
    ['phone','op','Sign Maya in to the OP\'s app, with OpenID Connect as above',['oidc']],
    ['op','phone','ID Token for the app',['oidc'],1],
    ['phone','phone','Create key m in secure hardware, usable only after Maya\'s fingerprint',['kbia']],
    ['phone','op','POST /token: exchange the app\'s ID Token, with a DPoP proof made with m',['tokex','dpop'],0,'p1-kreq'],
    ['op','phone','200: KBIA binding Maya to m, with key_uv',['kbia'],1,'p1-kbia'],
    ['=', 'Maya can now approve things directly, without Pip', ['Maya\'s phone holds key m, which signs only after Maya\'s fingerprint', 'The OP has vouched, in a KBIA, that m belongs to Maya', 'A later signature by m is Maya\'s own approval, which Pip cannot make']],
    ['-','Pip never forwards the ID Token or T0. Other agents only ever get new credentials that name them.',['oidcp']],
  ]},
  2: { p: [['maya','Maya','in a browser'],['pip','Pip','Domain P, serves pip.example'],['mcp','Listings MCP server','Domain L'],['las','Listings AS','Domain L'],['up','Upstream API','Domain L']], m: [
    ['maya','pip','POST: Maya asks Pip to search for flats',[]],
    ['pip','mcp','POST tools/call, with no token',['mcp']],
    ['mcp','pip','401 Unauthorized. WWW-Authenticate gives the tool\'s metadata URL.',['mcp','prm'],1,'p2-401'],
    ['?','Pip has never used this tool. The tool\'s own metadata says which authorization server it trusts, so Pip does not have to guess, or believe a name in the tool\'s reply.',['prm']],
    ['pip','mcp','GET /.well-known/oauth-protected-resource',['prm']],
    ['mcp','pip','200: resource is this URL, and its authorization server is the Listings AS',['prm'],1,'p2-prm'],
    ['pip','las','GET /.well-known/oauth-authorization-server',['asmeta']],
    ['las','pip','200: issuer, endpoints, and support for client metadata URLs and DPoP',['asmeta'],1,'p2-asm'],
    ['pip','pip','Check the issuer is the one the tool named',['asmeta']],
    ['=', 'Pip knows where to get a token', ['The tool\'s metadata names the Listings AS, and the AS\'s metadata confirms its issuer', 'Pip has shared nothing about Maya yet']],
    ['pip','maya','302 redirect to the Listings AS, carrying the authorization request',['oauth21'],1],
    ['maya','las','GET /authorize: client_id is Pip\'s metadata URL, resource is the tool, scope is search only',['cimd','resind','oauth21'],0,'p2-auth'],
    ['?','The AS has never seen Pip either. Because Pip\'s client_id is a URL on Pip\'s own domain, the AS can fetch Pip\'s keys and redirect URIs from it while the browser waits, with no registration step.',['cimd']],
    ['las','pip','GET https://pip.example/client',['cimd']],
    ['pip','las','200: Pip\'s Client ID Metadata Document, with redirect URIs and jwks_uri',['cimd'],1,'p2-cimd'],
    ['las','las','Check the redirect_uri in the request is one the document lists',['cimd']],
    ['=', 'The Listings AS knows who Pip is', ['It learned Pip\'s redirect URIs and signing keys from Pip\'s metadata URL, with no prior registration']],
    ['las','maya','200 sign-in and consent page: search listings, for Pip',['oauth21'],1],
    ['maya','las','POST: Maya signs in and approves',['oauth21']],
    ['las','maya','302 redirect back to Pip, with the authorization code',['oauth21'],1,'p2-code'],
    ['maya','pip','GET /cb: the browser delivers the code to Pip',['oauth21']],
    ['-','While the browser waits, Pip redeems the code with the Listings AS directly',[]],
    ['pip','las','POST /token: the code, code verifier, a client assertion, and a DPoP proof whose header carries Pip\'s public key',['pkce','jwtauth','dpop'],0,'p2-tok'],
    ['las','las','Take the key from the proof, hash it into a thumbprint, and put that in the token\'s cnf',['dpop']],
    ['las','pip','200: token whose aud is this tool alone and whose cnf is the thumbprint of Pip\'s DPoP key',['resind','dpop'],1,'p2-tokr'],
    ['=', 'Pip holds a token for this tool alone', ['Maya approved search access', 'aud is the Listings MCP server, so no other server accepts the token', 'cnf is the thumbprint of Pip\'s DPoP key, so only Pip can use it']],
    ['pip','maya','200: Pip\'s page. The search is under way.',[],1],
    ['pip','mcp','POST tools/call, with the token and a fresh DPoP proof',['mcp','dpop'],0,'p2-call'],
    ['mcp','mcp','Check signature, aud, exp, scope, and that the proof was made with the cnf key',['dpop']],
    ['?','Only if the tool needs another API to answer, here a geocoding API. Pip\'s token is addressed to the tool alone, and forwarding it would make the tool a confused deputy, so the tool gets a token of its own.',['tokex']],
    ['mcp','las','POST /token: exchange Pip\'s token for one for the upstream API',['tokex'],0,'p2-up'],
    ['las','mcp','200: a token for the upstream API, naming the tool',['tokex'],1],
    ['mcp','up','GET listings, with the tool\'s own token, never Pip\'s',['tokex']],
    ['up','mcp','200: listings',[],1],
    ['mcp','pip','200: tools/call result. Listings are data, never authorization.',['mcp'],1],
    ['=', 'Pip has listings, and no more authority than before', ['The upstream API saw the tool\'s own token, never Pip\'s', 'Nothing in the results can grant Pip anything']],
  ]},
  3: { p: [['pip','Pip','Domain P'],['atlas','Atlas','Domain A'],['plat','Atlas\'s platform','Domain A']], m: [
    ['?','A token says on whose behalf an agent acts, not which software is calling. Atlas needs its own identity from its platform, bound to a key on this instance, so Pip now, and Ledger later, can tell a genuine Atlas from an impostor.',['wcreds']],
    ['atlas','atlas','Generate a key that never leaves this instance',['wcreds']],
    ['atlas','plat','Ask for a workload identity, proving possession of the key',['wcreds']],
    ['plat','plat','Attest the workload from node and container attributes',['spiffe']],
    ['plat','atlas','Workload Identity Token (WIT) naming the agent and confirming the key',['wcreds'],1,'p3-wit'],
    ['-','The platform usually issues the WIT when Atlas starts, and renews it while Atlas runs, so Atlas already holds one when Pip arrives',[]],
    ['=', 'Atlas has a workload identity', ['Atlas holds a WIT from its platform, naming the agent and confirming its key', 'The key never leaves this instance, so a copied WIT is useless']],
    ['?','This is the trigger. Pip wants to hire Atlas for the move, so before relying on it Pip asks what it offers and checks which software is answering. Disclosing only some claims keeps Atlas from revealing more about itself than Pip needs.',['sdcard','a2a']],
    ['-','Pip runs on Domain P\'s platform and holds its own WIT, obtained the same way',['wcreds']],
    ['pip','atlas','GET Atlas\'s Agent Card or SD-Card, signed with Pip\'s WIT key and requiring a signed response (wimse-sign-response)',['a2a','sdcard','whttpsig','httpsig'],0,'p3-get'],
    ['atlas','atlas','Verify Pip\'s WIT under Domain P\'s trust bundle, then the request signature',['wcreds','whttpsig']],
    ['atlas','pip','200: the card, disclosing only the claims Pip needs, with Atlas\'s WIT and a signature that echoes Pip\'s nonce (wimse-req-nonce)',['sdcard','whttpsig','httpsig'],1,'p3-desc'],
    ['pip','pip','Verify the WIT under Domain A\'s trust bundle, then the signature under the key the WIT confirms',['wcreds','whttpsig']],
    ['pip','pip','The WIT says which software is answering. The card\'s contents are still claims, and delegation will say on whose behalf.',['aims']],
    ['=', 'Pip knows which software it is about to hire', ['The card came from Atlas, under Domain A\'s trust bundle, and was not altered on the way', 'Whose behalf Atlas acts on is still open. Pip\'s delegations answer that in step 4.']],
    ['-','From here on, everything Atlas sends carries the WIT with a fresh proof from the same key: a WPT inside each PACE message in step 4, and with each HTTP request to Ledger in step 6',['wpt','wptmsg']],
  ]},
  4: { p: [['pip','Pip','Domain P'],['relays','MOQT relays','relay operators'],['atlas','Atlas','Domain A']], m: [
    ['-','Pip already has Atlas\'s card and has checked its WIT, in step 3',['a2a']],
    ['?','Relays let one dialog reach many agents. Because each credential is bound to a key and each proof to one message, a relay that reads them still cannot reuse them.',['moqt','wptmsg']],
    ['pip','relays','PACE OPEN of d-task, with nonce N_a, the delegations for Atlas, and a WPT whose mth hashes this OPEN',['pace','wptmsg'],0,'p4-open'],
    ['relays','relays','Authorize only the tracks they carry. They can read the credentials but not reuse them.',['moqt','c4m']],
    ['relays','atlas','Forward the OPEN as MOQT objects',['moqt','wptmoqt']],
    ['atlas','atlas','Verify the delegations and the proof, and check mth against the OPEN received',['pace','wptmsg']],
    ['=', 'Atlas has checked Pip\'s opening', ['The OPEN came from Pip, unchanged by the relays', 'Atlas has the delegations Pip offers for the task']],
    ['?','Each side signs a fresh value the other chose. A recorded OPEN or ACCEPT therefore cannot be replayed to open a dialog later.',['pace']],
    ['atlas','relays','PACE ACCEPT, whose proof echoes N_a and adds N_b',['pace'],1,'p4-acc'],
    ['relays','pip','Forward the ACCEPT',['moqt'],1],
    ['pip','relays','PACE UPDATE, whose proof echoes N_b',['pace'],0,'p4-upd'],
    ['relays','atlas','Forward the UPDATE',['moqt']],
    ['=', 'd-task is open, and both ends are authenticated', ['Each end has signed the other\'s fresh nonce', 'The relays carried the messages, but cannot reuse the credentials']],
    ['-','Calls that are not dialog messages go directly over HTTP',[]],
    ['pip','atlas','POST tools/call for the dialog, carrying the dialog context, covered by the proof',['dbind','pacehttp'],0,'p4-ctx'],
    ['atlas','pip','200: result',[],1],
    ['-','An agent with only a DPoP-bound token makes the same message-bound proof with its DPoP key',['dpopmsg']],
    ['-','One dialog carries the task, instead of a hub joining two-party dialogs',['topo']],
  ]},
  5: { p: [['asp','AS-P','Domain P'],['pip','Pip','Domain P'],['atlas','Atlas','Domain A'],['ha','Housing agent','Domain A'],['sc','8 scouts','Domain A'],['las','Listings AS','Domain L']], m: [
    ['?','T0 is for Pip alone and cannot be extended. Handing authority to other agents needs a token designed to be narrowed link by link, with each link signed by the agent that delegates it.',['dbc']],
    ['pip','asp','POST /token: ask for a root delegation token for the relocation grant, presenting T0',['dbc']],
    ['asp','pip','200: root DT_0 for "relocation, at most €5,000", naming Maya by a per-chain pseudonym, del_bind delegator',['dbc','asor'],1,'p5-dt0'],
    ['=', 'Pip holds the root of the chain', ['DT_0 from AS-P: relocation, at most €5,000, for Pip\'s key', 'Maya appears only as a per-chain pseudonym']],
    ['?','Pip signs the next link itself, with no server round trip. The chain then shows exactly who delegated what to whom.',['dbc']],
    ['pip','atlas','PACE message in d-task, carrying DT_1 signed by Pip: "housing, at most €1,000", for Atlas\'s key, with DT_0\'s hash',['dbc','asor','pace'],0,'p5-dt1'],
    ['atlas','atlas','Check DT_1 is signed with the key DT_0 names, and only narrows it',['dbc','rarn']],
    ['=', 'Atlas holds housing authority', ['DT_1, signed by Pip: housing, at most €1,000, for Atlas\'s key', 'AS-P was not contacted. Pip signed the link itself.']],
    ['atlas','ha','PACE OPEN of d-housing with DT_0, DT_1 and DT_2, where DT_2 is "deposit, at most €400" and ctx is d-task',['dbc','pace'],0,'p5-dt2'],
    ['ha','ha','Check each link\'s signer, that it only narrows, parent hash, no repeated agent, and the dialog',['dbc','rarn','withheld']],
    ['ha','atlas','PACE ACCEPT',['pace'],1],
    ['=', 'The housing agent holds a verified chain', ['DT_0, then DT_1, then DT_2: deposit, at most €400', 'Each link was signed by its delegator and only narrows the one before']],
    ['ha','sc','PACE OPEN of d-scouts. Each scout gets its own narrower, search-only link.',['dbc','pace']],
    ['sc','ha','PACE ACCEPT, from each scout',['pace'],1],
    ['?','The listings tool should not have to understand delegation chains. The Listings AS checks the chain once and issues an ordinary short-lived token that the tool already accepts.',['tokex','dbc']],
    ['sc','las','POST /token: token exchange with the chain as subject_token, and a DPoP proof made with the key the scout\'s link names',['tokex','actor','dpop'],0,'p5-tx'],
    ['las','las','Verify the chain and the status of every link, and that the proof key matches the last link\'s cnf',['dbc','status']],
    ['las','sc','200: short-lived token bound to the scout\'s key',['tokex','dpop'],1,'p5-tok'],
    ['=', 'Each scout can search, and only search', ['Each scout has a short-lived token from the Listings AS, bound to its own key', 'The AS checked the whole chain and the status of every link first']],
    ['-','The same chain could also be carried as Delegate SD-JWTs',['dsdjwt']],
  ]},
  6: { p: [['pip','Pip','Domain P'],['asp','AS-P','Domain P'],['atlas','Atlas','Domain A'],['asb','AS-B','Domain B'],['ledger','Ledger','Domain B'],['bank','Bank services','Domain B']], m: [
    ['?','Pip does not give Atlas T0. T0 is bound to Pip\'s key and covers all of the relocation. H covers only the account closure, and only Atlas may use it.',['tokex']],
    ['pip','asp','POST /token: exchange T0 for hand-off H, "close the account, at most €2,000", may_act Atlas',['tokex']],
    ['asp','pip','200: hand-off H, whose audience is AS-P only',['tokex'],1,'p6-h'],
    ['=', 'Pip has made a hand-off for Atlas', ['H: close the account, at most €2,000', 'Only Atlas may exchange it, and only at AS-P']],
    ['pip','atlas','PACE message in d-task, carrying H',['pace']],
    ['?','The bank does not accept AS-P\'s tokens at its own services. It trusts AS-P to vouch for Maya, so AS-P issues a grant that the bank\'s own AS can turn into a bank token.',['idchain']],
    ['atlas','asp','POST /token: exchange H, with Atlas\'s own credential as the actor token',['tokex','idchain'],0,'p6-greq'],
    ['asp','asp','Check the actor is the one may_act names',['tokex']],
    ['asp','atlas','200: JWT authorization grant G, addressed to AS-B',['idchain','idjag'],1,'p6-g'],
    ['=', 'Atlas holds a grant for the bank', ['G from AS-P, usable only at AS-B, naming Atlas acting for Pip on Maya\'s behalf']],
    ['atlas','asb','POST /token: present G, with a DPoP proof made with Atlas\'s key',['jwtauth','dpop'],0,'p6-gp'],
    ['asb','asb','Verify G under AS-P\'s key, apply bank policy, map Maya to the bank\'s identifier',['idchain']],
    ['asb','atlas','200: bank token, act is Atlas with Pip beneath, cnf is Atlas\'s key',['actor','abte','dpop'],1,'p6-bt'],
    ['=', 'Atlas can act at the bank', ['The bank token names the bank\'s own identifier for Maya, with Atlas acting and Pip beneath', 'It is bound to Atlas\'s key', 'The bank decided under its own policy. AS-P\'s grant was evidence, not a command.']],
    ['atlas','ledger','PACE OPEN of d-bank over HTTP, with the token, purpose "close the account" and basis "existing relationship", carrying Atlas\'s WIT and a WPT',['pacehttp','pace','wpt'],0,'p6-open'],
    ['ledger','ledger','Check the token, and the bank\'s own records of Maya',['pace']],
    ['ledger','atlas','PACE ACCEPT',['pace'],1],
    ['?','Each side should know whether the other is a person or an agent, and whose side it is on, before anything is agreed.',['pace']],
    ['atlas','ledger','PACE DECLARE: acting for Maya, adversarial posture',['pace'],0,'p6-decl'],
    ['ledger','atlas','PACE DECLARE: an AI agent acting for the bank',['pace'],0,'p6-ldecl'],
    ['=', 'd-bank is open, and each side knows what the other is', ['The bank checked its own records of Maya', 'Atlas acts for Maya, as an adversary. Ledger is an AI agent acting for the bank.']],
    ['ledger','atlas','Proposed commitment: close once the balance moves, no fee, with terms_hash',['paceauthz'],0,'p6-commit'],
    ['-','Atlas gets Maya\'s confirmation of terms_hash through Pip, as step 7 shows. Ledger gets the bank\'s.',[]],
    ['atlas','ledger','Commitment confirmed, with Maya\'s confirmation over terms_hash',['paceauthz'],1],
    ['=', 'The closure terms are agreed', ['Close once the balance moves, with no fee', 'Both principals confirmed the same terms_hash, so neither agent can change the terms']],
    ['?','Inside the bank, services should never see Atlas\'s token. A Transaction Token carries only what each internal call needs, and only inside the bank.',['txn']],
    ['ledger','bank','Internal call, carrying a Transaction Token bound to each WPT, never Atlas\'s token',['txn','wpt'],0,'p6-txn'],
    ['bank','ledger','200: result',[],1],
  ]},
  7: { p: [['api','Payment API','Domain B'],['ledger','Ledger','Domain B'],['atlas','Atlas','Domain A'],['pip','Pip','Domain P'],['phone','Maya\'s phone','OP\'s app'],['asb','AS-B','Domain B'],['maya','Maya','in the bank\'s app']], m: [
    ['ledger','api','POST /payments: €1,520, with Ledger\'s token, a DPoP proof and Accept-Txn-Challenge',['dpop','txnch'],0,'p7-req'],
    ['api','ledger','403 with a signed challenge naming exactly this transfer, a txn id and Ledger\'s key',['txnch','rar'],1,'p7-ch'],
    ['=', 'The transfer is on hold', ['The payment API will move money only with approval for exactly this transfer']],
    ['?','Ledger\'s token allows transfers in general. The bank wants approval for this exact transfer, and names it in the challenge, so the approval cannot be reused for another.',['txnch']],
    ['ledger','atlas','PACE checkpoint request in d-bank, signed, with the challenge inside unmodified and the amount marked as an upper bound',['paceauthz'],0,'p7-cp'],
    ['atlas','atlas','Verify Ledger\'s signature and the challenge under the payment API\'s key',['paceauthz','txnch']],
    ['?','Only Pip can reach Maya\'s phone, but Pip must not be able to approve for Maya. Pip passes the request on, and returns Maya\'s signed answer unchanged.',['paceauthz','kbia']],
    ['atlas','pip','PACE checkpoint request in d-task, relaying Ledger\'s request',['paceauthz'],0,'p7-relay'],
    ['pip','phone','Show the challenge\'s validated details, never text an agent wrote',['paceauthz']],
    ['phone','phone','Maya approves €1,500 instead, and the phone signs with m after the fingerprint',['kbia']],
    ['phone','pip','Principal confirmation over the modified request',['kbia','paceauthz'],1,'p7-conf'],
    ['pip','atlas','PACE checkpoint response in d-task: approve-modified at €1,500, with request_hash and Maya\'s confirmation',['paceauthz'],1,'p7-presp'],
    ['atlas','atlas','Verify the KBIA under the OP\'s key, key_uv and the signature, so Maya, not Pip, agreed',['kbia']],
    ['=', 'Maya has approved €1,500', ['Maya lowered €1,520 to €1,500 and signed with m after Maya\'s fingerprint', 'Atlas has checked that Maya agreed, not Pip']],
    ['?','The chain has consented, but the bank decides under its own policy, and asks Maya again in its own app. Ledger\'s checkpoint waits for Atlas\'s answer meanwhile.',['txnch']],
    ['atlas','asb','POST /token: redeem the challenge, completion_mode deferred',['txnch','dtr'],0,'p7-redeem'],
    ['asb','atlas','200: deferral_code',['dtr'],1,'p7-def'],
    ['asb','maya','Push notification in the bank\'s app, with the challenge details',[]],
    ['maya','asb','Maya confirms €1,500',[],1],
    ['atlas','asb','POST /token: poll with the deferral_code',['dtr']],
    ['asb','atlas','200: single-use token for €1,500, carrying txn, cnf is Ledger\'s key, no refresh token',['txnch'],1,'p7-tok'],
    ['=', 'The bank has approved €1,500', ['Maya confirmed again in the bank\'s own app', 'AS-B issued a single-use token for €1,500, bound to Ledger\'s key']],
    ['atlas','ledger','PACE checkpoint response in d-bank: approve-modified at €1,500, with the token in credentials',['paceauthz'],1,'p7-aresp'],
    ['ledger','ledger','Check it answers its own request, comes from its approver, is the first response and only narrows',['paceauthz']],
    ['ledger','api','POST /payments: €1,500, with the approval token and a DPoP proof',['txnch','dpop','dpophs'],0,'p7-x2'],
    ['api','api','Verify the token, its cnf against Ledger\'s proof, the details, and that txn is unused',['txnch']],
    ['api','ledger','201: transfer done',[],1],
    ['=', '€1,500 has moved', ['The txn id is used, so the approval cannot be spent again']],
    ['ledger','atlas','PACE message in d-bank: closure complete',['pace']],
    ['atlas','ledger','PACE TERMINATE of d-bank, with a completed result',['pace'],0,'p7-term'],
    ['=', 'The account closure is complete', ['d-bank is closed, with a completed result for the auditor']],
    ['-','Without a resource challenge, actor-bound token exchange at AS-B gives the same single-use token',['abte']],
    ['-','If Maya\'s identity provider approves instead of the bank, CIBA carries the request',['ciba']],
    ['-','Maya could also confirm the whole grant with m when it is set up',['pcg']],
  ]},
  8: { p: [['ha','Housing agent','Domain A'],['sc','Scout','Domain A'],['att','Delegation Attester','Domain P'],['oh','Oblivious relay'],['mcp','Listings server','Domain L']], m: [
    ['ha','sc','PACE message in d-scouts: Maya\'s budget and dates as selectively disclosed claims, not Maya\'s name or bank',['sdjwt'],0,'p8-sd'],
    ['-','All d-scouts content is encrypted under the dialog\'s own MLS group',['mls','pacemls']],
    ['=', 'Scouts know only what they need', ['Budget and dates, but not Maya\'s name or bank']],
    ['?','The listings server needs to know that a scout is authorized, not whom it searches for. An anonymous token proves the first without revealing the second.',['pp']],
    ['sc','att','Ask for Privacy Pass tokens, presenting the delegation chain',['pp','ppagents']],
    ['att','sc','50 tokens. The Attester learns counts, not the sites searched.',['ppagents'],1],
    ['=', 'Each scout holds anonymous tokens', ['The Attester checked the chain, but does not learn which sites a scout searches']],
    ['?','An anonymous token still leaks the scout\'s network address. The relay hides the address from the server, and encryption hides the search from the relay.',['ohttp']],
    ['sc','oh','POST /relay: encrypted search, with a token and a proof by a one-time key',['ohttp','pp'],0,'p8-oh'],
    ['oh','mcp','Forward the encrypted search, without the scout\'s address',['ohttp']],
    ['mcp','mcp','Decrypt, and check the token. A valid token means some authorized agent searched.',['pp'],0,'p8-pp'],
    ['mcp','oh','200: encrypted results',['ohttp'],1],
    ['oh','sc','Forward the encrypted results',['ohttp'],1],
    ['=', 'The search is done, unlinked to Maya', ['The relay saw the scout\'s address, not the content', 'The listings server saw the content, not who asked']],
    ['-','Each chain names Maya by a pseudonym that only the root issuer can resolve',['dbc']],
  ]},
  9: { p: [['maya','Maya','in a browser'],['op','Maya\'s OP'],['pip','Pip','Domain P'],['atlas','Atlas','Domain A'],['ha','Housing agent','Domain A'],['sc','Scouts','Domain A'],['las','Listings AS','Domain L']], m: [
    ['maya','pip','POST: "Stop the housing search"',[]],
    ['pip','atlas','PACE CANCEL in d-task, with scope subtree',['pace'],0,'p9-cancel'],
    ['atlas','ha','PACE CANCEL in d-housing',['pace']],
    ['ha','sc','PACE CANCEL in d-scouts',['pace']],
    ['sc','ha','PACE CANCEL_ACK: stopped',['pace'],1],
    ['ha','atlas','PACE CANCEL_ACK: irreversible, the €400 deposit was paid, compensation is a refund',['pace'],1,'p9-ack'],
    ['atlas','pip','PACE CANCEL_ACK, with the least favorable outcome and the details',['pace'],1],
    ['pip','maya','200: search stopped, deposit already paid, refund requested',[],1],
    ['=', 'The housing search has stopped', ['Every agent below Atlas has stopped', 'One action could not be undone. The €400 deposit was paid, and a refund is requested.', 'The agents still hold their delegations']],
    ['?','Stopping the work does not remove the authority. Until DT_1 is revoked, an agent could still use the chain to start again.',['status','revoke']],
    ['pip','pip','Set DT_1\'s bit in Pip\'s Token Status List',['status']],
    ['pip','atlas','SET with a delegation-revoked event naming DT_1',['set','revoke'],0,'p9-set'],
    ['atlas','ha','Relay it inside a SET of its own, and PACE TERMINATE of d-housing',['set','revoke','pace']],
    ['ha','sc','Relay it, and PACE TERMINATE of d-scouts',['revoke','pace']],
    ['sc','las','POST /token: a scout that missed the event asks for a new token',['tokex']],
    ['?','Events can be missed. Verifiers also check the status list, so an agent that missed the event still cannot use the chain.',['status']],
    ['las','pip','GET https://pip.example/status/3, the status list DT_1 points to',['status']],
    ['pip','las','200: signed status list, with DT_1\'s bit set',['status'],1,'p9-status'],
    ['las','las','Find DT_1 revoked. If a status list were stale, fail closed.',['status']],
    ['las','sc','400: refused, and tokens issued from the chain revoked',['revoke'],1,'p9-refuse'],
    ['=', 'The housing authority is gone', ['DT_1 is revoked, so every link below it fails', 'A scout that missed the event still cannot get a new token']],
    ['-','If Maya\'s session ends instead, the same cascade starts at Pip',[]],
    ['op','pip','Back-Channel Logout token or a CAEP session-revoked event',['bclogout','caep','ssf'],0,'p9-logout'],
    ['pip','op','200: received',[],1],
  ]},
  10: { p: [['pip','Pip','Domain P'],['bank','Bank\'s company agent','Domain B'],['asb','AS-B','Domain B']], m: [
    ['?','Pip finds the bank\'s real agent from the bank\'s own domain, not from a link in a message, which could be forged.',['pace']],
    ['pip','bank','GET the bank\'s published poppy.json',['pace']],
    ['bank','pip','200: where the bank\'s agent listens, and its keys',['pace'],1],
    ['?','The bank already knows Maya, but should not be able to link this conversation to Maya\'s other agents and tasks.',['pace']],
    ['pip','bank','PACE OPEN, with an identifier used only with this bank',['pace']],
    ['bank','pip','PACE ACCEPT, asking for account access',['pace'],1],
    ['pip','asb','POST /token: ask for access to the account, with a DPoP proof made with Pip\'s key',['oauth21','dpop']],
    ['asb','pip','200: DPoP-bound token',['dpop'],1],
    ['pip','bank','PACE UPDATE, carrying the token',['pace','dpop']],
    ['bank','pip','PACE message: closing statement, and an offer to keep the account open',['pace'],1],
    ['=', 'Pip can act at the bank\'s agent', ['The bank knows Pip by an identifier used only with this bank', 'Pip\'s token is bound to its key']],
    ['?','Contacting an agent costs almost nothing, so offers could repeat forever. Maya\'s opt-out travels in the dialog, so the bank\'s agent cannot claim it never received it.',['pace']],
    ['pip','bank','PACE TERMINATE, with contact_limits opting out of further contact',['pace'],0,'p10-term'],
    ['bank','pip','Later: a new PACE OPEN, with an offer',['pace']],
    ['pip','bank','PACE ERROR unwanted-contact',['pace'],1,'p10-err'],
    ['=', 'Maya\'s opt-out holds', ['The bank has Maya\'s signed opt-out, and later offers are refused']],
    ['-','If the bank calls by phone instead',[]],
    ['?','On a phone call, the number and the reason for calling are all the callee sees, and both are easy to fake without a signature.',['stir','rcd']],
    ['bank','pip','SIP INVITE, with an attested number and a signed call reason',['stir','rcd','pacetel'],0,'p10-sip'],
    ['pip','pip','Record what STIR attested, and apply the same contact limits',['pacetel']],
    ['-','For email, one-click unsubscribe is the nearest equivalent to contact limits',['unsub']],
  ]},
  11: { p: [['all','Every party'],['log','Transparency log','and witnesses'],['reg','Regulator']], m: [
    ['?','Each party keeps its own records, and any of them could later lose or change them. A shared, witnessed log makes an omission or a rewrite detectable.',['scitt','trail']],
    ['all','log','Register each signed object it relied on, keyed by dialog identifier',['scitt','trail','paceauthz'],0,'p11-entry'],
    ['?','Order matters, for example whether Maya approved before the money moved, so the time of each entry must be verifiable too.',['roughtime']],
    ['log','log','Record when each entry was accepted, with verifiable time',['roughtime']],
    ['log','all','Receipts, or inclusion in witnessed tree heads',['scitt','trail'],1,'p11-rcpt'],
    ['=', 'Every decision is on the record', ['Each signed object has a receipt, with verifiable time']],
    ['reg','log','Ask for the records of the €1,500 transfer',[]],
    ['log','reg','Records with inclusion proofs',['scitt','trail'],1],
    ['reg','reg','Who started it, from H and the bank token under their issuers\' keys',[]],
    ['reg','reg','What was asked, from Ledger\'s and Atlas\'s signed checkpoint requests',['paceauthz']],
    ['reg','reg','What was approved, from Maya\'s confirmation under the KBIA and the signed responses',['paceauthz','kbia']],
    ['reg','reg','What was done, from the TERMINATE result and the bank\'s record of the single-use token',['pace']],
    ['reg','reg','Nothing missing, from each dialog\'s ordered log and the witnessed tree heads',['pace','trail']],
    ['reg','reg','The housing branch verifies link by link. Only resolving the pseudonym needs the root issuer.',['dbc']],
    ['=', 'The regulator can reconstruct the transfer', ['Who started it, what was asked, what was approved, what was done, and that nothing is missing', 'None of it rests on any single party\'s word']],
  ]},
};

const EX = {
'p1-auth': [['Pip\'s login request, as the browser sends it to Maya\'s OP', `GET /authorize?response_type=code
  &client_id=https://pip.example/client  ⟸ Pip is the relying party, so the ID Token will be addressed to Pip
  &redirect_uri=https://pip.example/cb
  &scope=openid%20email
  &state=af0ifjsldkj
  &nonce=n-0S6_WzA2Mj  ⟸ A fresh value that must come back inside the ID Token, so an old token cannot be replayed
Host: op.example`]],
'p1-idt': [['ID Token, decoded payload', `{
  "iss": "https://op.example",
  "sub": "pw-3f9a71c2",  ⟸ Pairwise identifier, different at every relying party, so others cannot link Maya
  "aud": "https://pip.example/client",  ⟸ Addressed to Pip alone. No other party accepts it.
  "nonce": "n-0S6_WzA2Mj",  ⟸ Matches the nonce Pip sent
  "sid": "08a5019c-17e1-4977-8f42-65a12843ea02",  ⟸ Session id Pip records, so a later logout can find this session
  "auth_time": 1796700000,
  "iat": 1796700002,
  "exp": 1796700302
}`]],
'p1-par': [['Pushed authorization request', `POST /par HTTP/1.1
Host: as-p.example
Content-Type: application/x-www-form-urlencoded

client_id=https://pip.example/client
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJhbGciOiJFUzI1NiIsImtpZCI6InBpcC0xIn0…  ⟸ A JWT signed with Pip's client key, proving the request comes from Pip
&response_type=code
&redirect_uri=https://pip.example/cb
&state=Zm9vYmFy
&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM  ⟸ Hash of a secret only Pip knows. Pip reveals it when redeeming the code.
&code_challenge_method=S256
&authorization_details=[…]  ⟸ The grant itself, decoded below`],
 ['authorization_details, decoded', `[{
  "type": "relocation",  ⟸ Not standard. A type defined for this example. RFC 9396 has no registry of types. Each AS or API defines its own.
  "actions": ["plan", "book", "pay", "close_account"],  ⟸ Standard field name from RFC 9396. The values are defined by the relocation type.
  "locations": ["https://atlas.example", "https://as-b.bank.example"],  ⟸ Standard field from RFC 9396. It lists the servers where the grant may be used.
  "limit": {"currency": "EUR", "amount": "5000.00"},  ⟸ Not standard. Defined by the relocation type. The ceiling every later delegation must stay under.
  "valid_until": "2026-12-31T00:00:00Z"  ⟸ Not standard. RFC 9396 has no expiry field. Tokens expire through their own exp.
}]`]],
'p1-parr': [['Response from AS-P', `HTTP/1.1 201 Created
Content-Type: application/json

{
  "request_uri": "urn:ietf:params:oauth:request_uri:6esc_11ACC5bwc014ltc14eY22c",  ⟸ An opaque reference. Only this passes through the browser.
  "expires_in": 60
}`]],
'p1-front': [['Front-channel request', `GET /authorize?client_id=https://pip.example/client
  &request_uri=urn:ietf:params:oauth:request_uri:6esc_11ACC5bwc014ltc14eY22c  ⟸ The browser sees this reference, never the grant or its limits
Host: as-p.example`]],
'p1-code': [['AS-P\'s redirect, which sends the browser back to Pip', `HTTP/1.1 302 Found
Location: https://pip.example/cb
  ?code=SplxlOBeZQQYbYS6WxSbIA  ⟸ One-time code, useless without the PKCE verifier
  &state=Zm9vYmFy  ⟸ The state Pip sent, so Pip knows this answers its own request`]],
'p1-tok': [['Token request', `POST /token HTTP/1.1
Host: as-p.example
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ Proof of possession, decoded below. This is how AS-P learns key k.

grant_type=authorization_code
&code=SplxlOBeZQQYbYS6WxSbIA
&redirect_uri=https://pip.example/cb
&code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk  ⟸ The secret behind code_challenge. Only Pip has it.
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJhbGciOiJFUzI1NiIsImtpZCI6InBpcC0xIn0…`],
 ['DPoP proof, decoded', `// JOSE header
{
  "typ": "dpop+jwt",
  "alg": "ES256",
  "jwk": {  ⟸ Pip's public key k, carried in the proof itself, so no registration is needed
    "kty": "EC", "crv": "P-256",
    "x": "l8tFrhx-34tV3hRICRDY9zCkDlpBhF42UQUfWVAWBFs",
    "y": "9VE4jf_Ok_o64zbTTlcuNJajHmt6v9TDVrU0CdvGRDA"
  }
}
// payload, signed with the private half of k
{
  "jti": "-BwC3ESc6acc2lTc",  ⟸ Unique per proof, so a captured proof cannot be replayed
  "htm": "POST",
  "htu": "https://as-p.example/token",  ⟸ Valid only for this method and URL
  "iat": 1796700060
}`]],
'p1-t0': [['Token response', `HTTP/1.1 200 OK
Content-Type: application/json

{
  "access_token": "eyJhbGciOiJFUzI1NiIsImtpZCI6ImFzLXAtMSJ9…",
  "token_type": "DPoP",  ⟸ Usable only together with a fresh proof from key k
  "expires_in": 300,
  "refresh_token": "Q..Zkm29sexh"
}`],
 ['Access token T0, decoded payload', `{
  "iss": "https://as-p.example",
  "sub": "pw-77d0e1",
  "client_id": "https://pip.example/client",
  "exp": 1796700360,
  "cnf": {
    "jkt": "0ZcOCORZNYy-DWpqq30jZyJGHTN0d2HglBV3uiguA4I"  ⟸ SHA-256 thumbprint of the jwk in Pip's DPoP proof. Binds T0 to key k.
  },
  "authorization_details": [{
    "type": "relocation",
    "limit": {"currency": "EUR", "amount": "5000.00"}
  }]
}`]],
'p1-kreq': [['Token exchange from the OP\'s app on Maya\'s phone', `POST /token HTTP/1.1
Host: op.example
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ Proof made with key m, so the OP learns m and sees this app holds it

grant_type=urn:ietf:params:oauth:grant-type:token-exchange
&subject_token=eyJhbGciOiJSUzI1NiIs…  ⟸ The phone app's own ID Token for Maya
&subject_token_type=urn:ietf:params:oauth:token-type:id_token
&requested_token_type=urn:ietf:params:oauth:token-type:kbia  ⟸ Asks for a Key-Bound Identity Assertion. The exact URI is set by the KBIA draft.`]],
'p1-kbia': [['KBIA, decoded payload', `{
  "iss": "https://op.example",
  "sub": "pw-a10c55",
  "cnf": {
    "jwk": {"kty": "EC", "crv": "P-256", "x": "Ztx1Qw…", "y": "Qw3mZt…"}  ⟸ Maya's phone key m. A signature by m is Maya's.
  },
  "key_uv": true,  ⟸ m signs only after user verification, here Maya's fingerprint
  "_sd": ["CrQe7S5kqBAHt-nMYXgc6bdt2SH5aTY1sU_M-PgkjPI"],  ⟸ Maya's verified email, disclosed only when needed
  "_sd_alg": "sha-256",
  "iat": 1796700000,
  "exp": 1799292000
}`]],

'p2-401': [['Response from the MCP server', `HTTP/1.1 401 Unauthorized
WWW-Authenticate: DPoP algs="ES256",
  resource_metadata="https://listings.example/.well-known/oauth-protected-resource/mcp"  ⟸ Where to read who issues tokens for this tool`]],
'p2-prm': [['Protected Resource Metadata', `{
  "resource": "https://listings.example/mcp",  ⟸ Pip checks this equals the URL it called
  "authorization_servers": ["https://as.listings.example"],  ⟸ The only AS whose tokens this tool accepts
  "scopes_supported": ["listings.search", "listings.apply"],
  "dpop_bound_access_tokens_required": true  ⟸ Tokens must be bound to a key, so Pip will have to send a DPoP proof
}`]],
'p2-asm': [['Authorization server metadata', `{
  "issuer": "https://as.listings.example",  ⟸ Must equal the AS the tool's metadata named
  "authorization_endpoint": "https://as.listings.example/authorize",
  "token_endpoint": "https://as.listings.example/token",
  "client_id_metadata_document_supported": true,  ⟸ Accepts a URL as client_id, so Pip needs no registration
  "dpop_signing_alg_values_supported": ["ES256"],
  "code_challenge_methods_supported": ["S256"]
}`]],
'p2-auth': [['Authorization request, as the browser sends it to the Listings AS', `GET /authorize?response_type=code
  &client_id=https://pip.example/client  ⟸ A URL. The AS fetches it to learn who Pip is.
  &redirect_uri=https://pip.example/cb
  &resource=https://listings.example/mcp  ⟸ Resource indicator. The token will be valid at this tool only.
  &scope=listings.search  ⟸ Narrow scope, search only
  &code_challenge=K2-ltc83acc4h0c9w6ESC_rEMTJ3bww-uCHaoeK1t8U
  &code_challenge_method=S256
  &state=b7Qd
Host: as.listings.example`]],
'p2-cimd': [['Pip\'s Client ID Metadata Document, served at its client_id', `GET /client HTTP/1.1
Host: pip.example

HTTP/1.1 200 OK
Content-Type: application/json

{
  "client_id": "https://pip.example/client",  ⟸ Must equal the URL it was fetched from
  "client_name": "Pip",
  "redirect_uris": ["https://pip.example/cb"],  ⟸ The AS will send the code only here
  "token_endpoint_auth_method": "private_key_jwt",
  "jwks_uri": "https://pip.example/jwks.json"  ⟸ Keys for Pip's client assertion. The DPoP key is not listed here. It arrives in the proof.
}`]],
'p2-code': [['The Listings AS\'s redirect, which sends the browser back to Pip', `HTTP/1.1 302 Found
Location: https://pip.example/cb?code=Hk9sq2Ld0aPz&state=b7Qd  ⟸ Sent to the redirect URI from Pip's metadata document`]],
'p2-tok': [['Token request', `POST /token HTTP/1.1
Host: as.listings.example
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ This is how the Listings AS gets Pip's key. The public key is in this proof's header.

grant_type=authorization_code
&code=Hk9sq2Ld0aPz
&redirect_uri=https://pip.example/cb
&code_verifier=7aY3m0QwLx2b…
&resource=https://listings.example/mcp
&client_id=https://pip.example/client
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJhbGciOiJFUzI1NiIsImtpZCI6InBpcC0xIn0…  ⟸ Signed with a key listed at jwks_uri, so the AS knows this is Pip`],
 ['DPoP proof, decoded', `// JOSE header
{
  "typ": "dpop+jwt",
  "alg": "ES256",
  "jwk": {  ⟸ Pip's public key. The AS computes its SHA-256 thumbprint (RFC 7638).
    "kty": "EC", "crv": "P-256",
    "x": "l8tFrhx-34tV3hRICRDY9zCkDlpBhF42UQUfWVAWBFs",
    "y": "9VE4jf_Ok_o64zbTTlcuNJajHmt6v9TDVrU0CdvGRDA"
  }
}
// payload, signed with the matching private key, which proves Pip holds it
{
  "jti": "e1j3V_bKic8-LAEB",
  "htm": "POST",
  "htu": "https://as.listings.example/token",
  "iat": 1796700400
}`]],
'p2-tokr': [['Token response', `{
  "access_token": "eyJhbGciOiJFUzI1NiIsImtpZCI6ImxzLTEifQ…",
  "token_type": "DPoP",
  "expires_in": 600
}`],
 ['Access token, decoded payload', `{
  "iss": "https://as.listings.example",
  "sub": "pw-c2e0f8",
  "client_id": "https://pip.example/client",
  "aud": "https://listings.example/mcp",  ⟸ Valid at this tool only, from the resource parameter
  "scope": "listings.search",
  "exp": 1796701000,
  "cnf": {
    "jkt": "0ZcOCORZNYy-DWpqq30jZyJGHTN0d2HglBV3uiguA4I"  ⟸ Thumbprint of the jwk in the token request's DPoP proof. Only the holder of that key can use the token.
  }
}`]],
'p2-call': [['Tool call', `POST /mcp HTTP/1.1
Host: listings.example
Authorization: DPoP eyJhbGciOiJFUzI1NiIsImtpZCI6ImxzLTEifQ…  ⟸ The token, presented with scheme DPoP
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ A fresh proof for this call, decoded below
Content-Type: application/json

{"jsonrpc": "2.0", "id": 7, "method": "tools/call",
 "params": {"name": "search_listings",
            "arguments": {"city": "Lisbon", "max_rent_eur": 1800, "move_in": "2027-01-02"}}}`],
 ['DPoP proof payload', `{
  "jti": "7d1Fq0-Lm2",
  "htm": "POST",
  "htu": "https://listings.example/mcp",
  "iat": 1796700420,
  "ath": "fUHyO2r2Z3DZ53EsNrWBb0xWXoaNy59IiKCAqksmQEo"  ⟸ Hash of the access token, which ties this proof to this token
}`]],
'p2-up': [['Token exchange by the MCP server', `POST /token HTTP/1.1
Host: as.listings.example
Content-Type: application/x-www-form-urlencoded

grant_type=urn:ietf:params:oauth:grant-type:token-exchange
&subject_token=eyJhbGciOiJFUzI1NiIsImtpZCI6ImxzLTEifQ…  ⟸ Pip's token, shown only to the AS that issued it
&subject_token_type=urn:ietf:params:oauth:token-type:access_token
&actor_token=eyJ0eXAiOiJ3aXQrand0IiwiYWxnIjoi…  ⟸ The MCP server's own credential. It becomes the actor.
&actor_token_type=urn:ietf:params:oauth:token-type:jwt
&audience=https://geo.listings.example  ⟸ The new token works only at the upstream API`]],

'p3-wit': [['Workload Identity Token, decoded', `// JOSE header
{"typ": "wit+jwt", "alg": "ES256", "kid": "atlas-ca-2026"}
// payload
{
  "iss": "wimse://atlas.example",  ⟸ Atlas's platform. Receivers check this against Domain A's trust bundle.
  "sub": "wimse://atlas.example/agents/atlas",  ⟸ Which software this is
  "jti": "wit-81d2",
  "exp": 1796703600,
  "cnf": {
    "jwk": {"kty": "OKP", "crv": "Ed25519", "x": "11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo"}  ⟸ Key held only by this running instance
  }
}`]],
'p3-get': [['Signed request from Pip', `GET /.well-known/agent-card.json HTTP/1.1
Host: atlas.example
Workload-Identity-Token: eyJ0eXAiOiJ3aXQrand0IiwiYWxnIjoi…  ⟸ Pip's own WIT, from Domain P's platform
Signature-Input: wimse=("@method" "@path" "@query" "workload-identity-token");created=1796700200;expires=1796700260;nonce="r4Tq9ZbX2mLk7vNe";tag="wimse-workload-to-workload";wimse-aud="https://atlas.example";wimse-sign-response  ⟸ wimse-sign-response: Atlas must sign its answer, or fail
Signature: wimse=:Hn3xQ0vKp7w…:  ⟸ Made with the key Pip's WIT confirms`]],
'p3-desc': [['Signed response from Atlas', `HTTP/1.1 200 OK
Content-Type: application/json
Content-Digest: sha-256=:k7Pq2vN0aYc3LwX9mE1rT5sJbH8uF4gD6oZiQyRlM0A=:  ⟸ Hash of the body, so the card cannot be altered on the way
Workload-Identity-Token: eyJ0eXAiOiJ3aXQrand0IiwiYWxnIjoi…  ⟸ Atlas's WIT from message 4
Signature-Input: wimse=("@status" "@method";req "@path";req "@query";req "content-type" "content-digest" "workload-identity-token");created=1796700201;expires=1796700261;nonce="Jm8sW1cQy5Pd0aRh";tag="wimse-workload-to-workload";wimse-req-nonce="r4Tq9ZbX2mLk7vNe"  ⟸ Echoes Pip's nonce, so this answer cannot be replayed to another request
Signature: wimse=:pQ7vR0kXm2y…:  ⟸ Made with the key Atlas's WIT confirms

{"name": "Atlas trip agent",
 "skills": ["plan_trip", "book_travel", "pay_supplier"],
 "_sd": ["Xq3…", "b9L…"]}  ⟸ SD-Card. Other claims stay hidden unless disclosed.`]],

'p4-open': [['PACE OPEN for d-task', `{
  "version": 1,
  "type": "OPEN",
  "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",  ⟸ d-task. Every later message and credential is tied to it.
  "generation": 0,
  "sender_id": "pip-7k2",  ⟸ An identifier Pip uses with Atlas only
  "message_id": "c1a4f0e2-6b3d-4a17-8e5c-9d0b2f7a1c33",
  "context": {
    "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",
    "generation": 0,
    "controller_id": "pip-7k2",
    "state": "pending",
    "participants": [
      {"participant_id": "pip-7k2", "state": "active"},
      {"participant_id": "atlas", "state": "invited"}
    ]
  },
  "nonce": "Na-Tq8m0vB1kRj3zXc5aYp2Lw",  ⟸ N_a. Atlas must sign this in its reply.
  "credentials": {  ⟸ Format chosen by the deployment, shown here as an object
    "delegations": ["eyJ…DT_0", "eyJ…DT_1", "eyJ…flights", "eyJ…H"],  ⟸ Atlas's authority for housing, flights and the bank
    "proof": "eyJ0eXAiOiJ3cHQrand0IiwiYWxnIjoi…"
  }
}`],
 ['Pip\'s WPT, decoded payload', `{
  "aud": "atlas",
  "jti": "wpt-0a9e",
  "exp": 1796700330,
  "wth": "Rk2s9mPq…",
  "mth": {"p": "json-jcs", "h": "pLk2tQ3m…Gv0"}  ⟸ Hash of this OPEN without its credentials. A relay that pastes the credentials into its own OPEN fails this check.
}`]],
'p4-acc': [['PACE ACCEPT from Atlas', `{
  "version": 1,
  "type": "ACCEPT",
  "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",
  "generation": 1,
  "sender_id": "atlas",
  "message_id": "5e0b7d21-9c4a-4f3e-b812-6a2d0c9f4e57",
  "in_reply_to": "c1a4f0e2-6b3d-4a17-8e5c-9d0b2f7a1c33",  ⟸ Answers Pip's OPEN
  "nonce": "Nb-3zXc5aYp2Lw0vB1kRjTq8m",  ⟸ N_b. Pip must sign this next.
  "credentials": {"proof": "eyJ0eXAiOiJ3cHQrand0IiwiYWxnIjoi…"}
}`],
 ['Atlas\'s WPT, decoded payload', `{
  "aud": "pip-7k2",
  "nonce": "Na-Tq8m0vB1kRj3zXc5aYp2Lw",  ⟸ Echo of N_a, which proves Atlas is live and holds its key
  "wth": "Hw4c0Tz…",
  "mth": {"p": "json-jcs", "h": "q81Lx0Zr…T2a"}
}`]],
'p4-upd': [['Pip\'s WPT on UPDATE, decoded payload', `{
  "aud": "atlas",
  "nonce": "Nb-3zXc5aYp2Lw0vB1kRjTq8m",  ⟸ Echo of N_b. A relay that replayed Pip's OPEN could not produce this.
  "wth": "Rk2s9mPq…",
  "mth": {"p": "json-jcs", "h": "Zt7vQ1n…8Rb"}
}`]],
'p4-ctx': [['An MCP call made for the dialog', `{
  "jsonrpc": "2.0", "id": 12, "method": "tools/call",
  "params": {
    "name": "plan_move",
    "arguments": {"from": "Berlin", "to": "Lisbon"},
    "_meta": {
      "org.ietf.agentproto/dialog-context": {  ⟸ Joins this call to d-task. Over HTTP the WPT covers it through dth.
        "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",
        "generation": 2
      }
    }
  }
}`]],

'p5-dt0': [['DT_0, the root, decoded payload', `{
  "iss": "https://as-p.example",  ⟸ The root. Verifiers trust AS-P's key.
  "sub": "ps-9Qe2LmX0",  ⟸ A per-chain pseudonym for Maya
  "sub_kind": "pseudonym",
  "client_id": "pip-7k2",
  "aud": ["housing", "flights", "bank"],
  "authorization_details": [{"type": "relocation",
    "limit": {"currency": "EUR", "amount": "5000.00"}}],
  "cnf": {"jkt": "0ZcOCORZNYy-DWpqq30jZyJGHTN0d2HglBV3uiguA4I"},  ⟸ Pip's key. Only Pip can sign the next link.
  "del_bind": "delegator",  ⟸ Every later link must be signed by its delegator
  "jti": "dt0-5a1",
  "exp": 1798000000
}`]],
'p5-dt1': [['DT_1, signed by Pip, decoded', `// JOSE header
{"alg": "ES256", "jwk": {"kty": "EC", "crv": "P-256", "x": "l8tF…", "y": "9VE4…"}}  ⟸ Pip's key k, included because DT_0's cnf has only a thumbprint
// payload
{
  "iss": "pip-7k2",  ⟸ Must equal DT_0's client_id
  "sub": "ps-9Qe2LmX0",  ⟸ The same pseudonym on every link
  "sub_kind": "pseudonym",
  "client_id": "atlas",  ⟸ The next agent
  "aud": ["housing"],
  "authorization_details": [{"type": "relocation", "actions": ["housing"],
    "limit": {"currency": "EUR", "amount": "1000.00"}}],  ⟸ Narrower than €5,000
  "cnf": {"jkt": "nH8a3Lr2Vb0kQ5…"},  ⟸ Atlas's key
  "par_hash": "u3RkW0bZ…",  ⟸ Hash of DT_0, so this link cannot be moved to another chain
  "ctx": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",  ⟸ d-task, where Pip delegated
  "del_bind": "delegator",
  "jti": "dt1-c90"
}`]],
'p5-dt2': [['PACE OPEN for d-housing, excerpt', `{
  "version": 1,
  "type": "OPEN",
  "dialog_id": "a41e93b0-2d6f-4c8a-b0e7-5f1c9d3a8e26",
  "sender_id": "atlas",
  "context": {
    "controller_id": "atlas",
    "parent_dialog_ids": ["7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012"],  ⟸ Lineage to d-task, so a cancel there reaches here
    …
  },
  "credentials": {
    "delegations": ["eyJ…DT_0", "eyJ…DT_1", "eyJ…DT_2"],  ⟸ The whole chain, so the housing agent can check it back to AS-P
    "proof": "eyJ…"
  }
}`],
 ['DT_2, signed by Atlas, decoded payload', `{
  "iss": "atlas",
  "sub": "ps-9Qe2LmX0",
  "sub_kind": "pseudonym",
  "client_id": "housing-agent",
  "aud": ["housing"],
  "authorization_details": [{"type": "relocation", "actions": ["deposit"],
    "limit": {"currency": "EUR", "amount": "400.00"}}],  ⟸ Narrower again
  "cnf": {"jkt": "Hq2v8sT1…"},
  "par_hash": "c7pN1aQx…",
  "ctx": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",  ⟸ d-task, the dialog in which Atlas received the authority it now delegates
  "del_bind": "delegator",
  "jti": "dt2-71b"
}`]],
'p5-tx': [['Token exchange by a scout', `POST /token HTTP/1.1
Host: as.listings.example
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ Made with the scout's key. Its thumbprint must equal the cnf of the scout's own link.

grant_type=urn:ietf:params:oauth:grant-type:token-exchange
&subject_token=eyJ…DT_0~eyJ…DT_1~eyJ…DT_2~eyJ…DT_3  ⟸ The whole chain, down to this scout's link
&subject_token_type=urn:ietf:params:oauth:token-type:delegation-chain  ⟸ Illustrative type URI
&resource=https://listings.example/mcp
&scope=listings.search`]],
'p5-tok': [['Token issued to the scout, decoded payload', `{
  "iss": "https://as.listings.example",
  "sub": "ps-9Qe2LmX0",  ⟸ Still only the pseudonym
  "aud": "https://listings.example/mcp",
  "scope": "listings.search",
  "act": {"sub": "scout-3", "act": {"sub": "housing-agent", "act": {"sub": "atlas"}}},
  "cnf": {"jkt": "Sc3kT9wq…"},  ⟸ The scout's key, from its DPoP proof
  "exp": 1796701020  ⟸ Short-lived, so revocation takes effect quickly
}`]],

'p6-h': [['Hand-off token H, decoded payload', `{
  "iss": "https://as-p.example",
  "aud": "https://as-p.example",  ⟸ Only AS-P accepts it, so it is good only for the next exchange
  "sub": "pw-77d0e1",
  "client_id": "https://pip.example/client",
  "may_act": {"sub": "https://atlas.example/client"},  ⟸ Only Atlas may exchange it
  "authorization_details": [{
    "type": "account_closure",  ⟸ Not standard. Another type defined for this example. AS-P and the bank must agree on what it means.
    "account": "DE89370400440532013000",  ⟸ Not standard. Defined by the account_closure type, like transfer_to and limit
    "transfer_to": "PT50000201231234567890154",
    "limit": {"currency": "EUR", "amount": "2000.00"}  ⟸ Narrowed from the €5,000 relocation grant. The type has to define how two limits are compared.
  }],
  "exp": 1796703600
}`]],
'p6-greq': [['Token exchange by Atlas at AS-P', `POST /token HTTP/1.1
Host: as-p.example
Content-Type: application/x-www-form-urlencoded

grant_type=urn:ietf:params:oauth:grant-type:token-exchange
&subject_token=eyJ…H  ⟸ The hand-off Pip gave Atlas
&subject_token_type=urn:ietf:params:oauth:token-type:access_token
&actor_token=eyJ0eXAiOiJ3aXQrand0IiwiYWxnIjoi…  ⟸ Atlas's own credential. AS-P checks it matches may_act.
&actor_token_type=urn:ietf:params:oauth:token-type:jwt
&audience=https://as-b.bank.example  ⟸ The grant will be addressed to the bank's AS
&requested_token_type=urn:ietf:params:oauth:token-type:jwt
&client_id=https://atlas.example/client
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJ…`]],
'p6-g': [['JWT authorization grant G, decoded payload', `{
  "iss": "https://as-p.example",  ⟸ AS-B trusts this issuer's key by agreement
  "aud": "https://as-b.bank.example",  ⟸ Usable only at the bank's AS
  "sub": "pw-b-1c4e",  ⟸ Maya's identifier at AS-P for the bank. AS-B maps it to its own customer record.
  "act": {"sub": "https://atlas.example/client",
          "act": {"sub": "https://pip.example/client"}},  ⟸ Atlas acting, with Pip beneath
  "authorization_details": [{"type": "account_closure",
    "account": "DE89370400440532013000",
    "limit": {"currency": "EUR", "amount": "2000.00"}}],
  "jti": "g-5520",
  "exp": 1796700600  ⟸ Minutes, not hours
}`]],
'p6-gp': [['Grant presented to AS-B', `POST /token HTTP/1.1
Host: as-b.bank.example
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…  ⟸ Made with Atlas's key. The bank token will be bound to it.

grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer
&assertion=eyJ…G  ⟸ The grant from AS-P
&client_id=https://atlas.example/client
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJ…`]],
'p6-bt': [['Bank access token, decoded payload', `{
  "iss": "https://as-b.bank.example",
  "sub": "cust-55102",  ⟸ The bank's own identifier for Maya
  "aud": "https://ledger.bank.example",
  "client_id": "https://atlas.example/client",
  "act": {"sub": "https://atlas.example/client",
          "act": {"sub": "https://pip.example/client"}},  ⟸ Who acted for whom. Earlier actors are informational only.
  "authorization_details": [{"type": "account_closure",
    "account": "DE89370400440532013000",
    "limit": {"currency": "EUR", "amount": "2000.00"}}],
  "cnf": {"jkt": "nH8a3Lr2Vb0kQ5…"},  ⟸ Atlas's key, so only Atlas can present it
  "exp": 1796701800
}`]],
'p6-open': [['PACE OPEN for d-bank, excerpt', `{
  "version": 1,
  "type": "OPEN",
  "dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18",  ⟸ No parent_dialog_ids. Atlas keeps the link to d-task to itself.
  "sender_id": "atlas",
  "purpose": "Close Maya's account and move the balance to Maya's new account",  ⟸ Why Atlas is making contact
  "basis": "existing-relationship",  ⟸ Ledger checks this against the bank's own records of Maya
  "nonce": "Nc-9fQ2rT7mLx0bZ4",
  "credentials": {
    "access_token": "eyJhbGciOiJFUzI1NiIsImtpZCI6ImFzLWItMSJ9…",
    "proof": "eyJ…"
  }
}`],
 ['The HTTP request around it, carrying the WIT and a WPT', `POST /pace HTTP/1.1
Host: ledger.bank.example
Content-Type: application/pace+json
Workload-Identity-Token: eyJ0eXAiOiJ3aXQrand0IiwiYWxnIjoi…  ⟸ Atlas's WIT from step 3
Workload-Proof-Token: eyJ0eXAiOiJ3cHQrand0IiwiYWxnIjoi…  ⟸ A fresh proof for this request, decoded below`],
 ['Workload Proof Token, decoded payload', `{
  "aud": "https://ledger.bank.example/pace",  ⟸ Valid only at this target
  "jti": "wpt-4c1b",
  "exp": 1796700330,
  "wth": "M4Hb1xQ0n…",  ⟸ Hash of the WIT, so the proof cannot be paired with another WIT
  "ath": "fUHyO2r2Z3…"  ⟸ Hash of the access token in the OPEN
}`]],
'p6-decl': [['Atlas\'s DECLARE, excerpt', `{
  "type": "DECLARE",
  "sender_id": "atlas",
  "declaration": {
    "kind": "agent",
    "acts_for": "cust-55102",  ⟸ Atlas works for Maya
    "posture": "adversarial"  ⟸ Interests differ, so each side shares only what the closure needs
  }
}`]],
'p6-ldecl': [['Ledger\'s DECLARE, excerpt', `{
  "type": "DECLARE",
  "sender_id": "ledger",
  "declaration": {
    "kind": "agent",  ⟸ An AI agent, stated by Ledger itself. The controller cannot alter it.
    "acts_for": "bank.example"  ⟸ Ledger works for the bank, not for Maya
  }
}`]],
'p6-commit': [['Commitment proposed by Ledger', `{
  "type": "commitment",
  "commitment_id": "2b9d4c7e-1f3a-4e8b-9c6d-5a0f7e2b8d14",
  "dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18",
  "proposer": "ledger",
  "parties": ["atlas", "ledger"],
  "terms": [{
    "type": "agent_action",
    "action": "close_account",
    "parameters": {"account": "DE89370400440532013000",
                   "after": "balance transferred", "fee": "0.00"}
  }],
  "terms_hash": "Qm9sX2cL…",  ⟸ Maya and the bank each confirm this same hash. Until both do, nothing is agreed.
  "status": "proposed",
  "confirmations": [],
  "signature": "eyJ…"
}`]],
'p6-txn': [['Transaction Token inside the bank, decoded payload', `{
  "iss": "https://txn.bank.example",
  "aud": "bank.example",  ⟸ Valid only inside the bank
  "txn": "97053963-771d-49cc-a4e3-20aad399c312",
  "sub_id": {"format": "opaque", "id": "cust-55102"},  ⟸ The customer, not Atlas's token
  "scope": "account.close",
  "tctx": {"dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18"},  ⟸ Ties internal calls to d-bank
  "rctx": {"req_wl": "wimse://bank.example/ledger"},
  "exp": 1796700360
}`]],

'p7-req': [['Transfer request from Ledger', `POST /payments HTTP/1.1
Host: pay.bank.example
Authorization: DPoP eyJhbGciOiJFUzI1NiIsImtpZCI6ImFzLWItMSJ9…
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7…
Accept-Txn-Challenge: ?1  ⟸ Ledger can handle a challenge instead of a plain refusal
Content-Type: application/json

{"amount": {"value": "1520.00", "currency": "EUR"},
 "debtor_iban": "DE89370400440532013000",
 "creditor_iban": "PT50000201231234567890154"}`]],
'p7-ch': [['Refusal with a challenge, simplified', `HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error": "transaction_authorization_required",
 "transaction_challenge": "eyJ0eXAiOiJ0eG4tY2hhbGxlbmdlK2p3dCIs…"}  ⟸ Signed by the payment API, decoded below. The exact layout follows the Transaction Challenge draft.`],
 ['Challenge, decoded payload', `{
  "iss": "https://pay.bank.example",
  "jti": "ch-7741",  ⟸ AS-B accepts each challenge only once
  "txn": "txn-9f2e",  ⟸ The transaction id the approval token will carry
  "exp": 1796701200,
  "authorization_details": [{
    "type": "payment_initiation",
    "instructedAmount": {"currency": "EUR", "amount": "1520.00"},  ⟸ Exactly this transfer
    "creditorAccount": {"iban": "PT50000201231234567890154"}
  }],
  "cnf": {"jkt": "Lq7Zr0eW…"}  ⟸ Ledger's key, taken from the token on the refused request. The approval will be usable only by Ledger.
}`]],
'p7-cp': [['Checkpoint request from Ledger to Atlas', `{
  "type": "request",
  "checkpoint_id": "6f1c0e9a-3c2d-4b7e-9a51-0d6c2f4e8b10",
  "dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18",
  "requester": "ledger",
  "approver": "atlas",  ⟸ The controller of d-bank answers by default
  "action": "transfer",
  "parameters": {"amount": "1520.00", "currency": "EUR",
                 "to": "PT50000201231234567890154"},
  "deadline": "2026-12-09T17:00:00Z",  ⟸ No answer by then means no transfer
  "nonce": "Tq8m0vB1kRj3zXc5aYp2Lw",
  "authorization_details": [{
    "type": "agent_action",
    "checkpoint_id": "6f1c0e9a-3c2d-4b7e-9a51-0d6c2f4e8b10",
    "action": "transfer",
    "parameters": {"amount": "1520.00", "currency": "EUR",
                   "to": "PT50000201231234567890154"},
    "bounds": {"amount": "max"}  ⟸ An approver may lower the amount, never raise it or change anything else
  }],
  "resource_challenge": {"format": "oauth-txn-challenge",
                         "value": "eyJ0eXAiOiJ0eG4tY2hhbGxlbmdlK2p3dCIs…"},  ⟸ The bank's challenge, unmodified
  "signature": "eyJhbGciOiJFUzI1NiJ9..Mc4p…"  ⟸ Detached JWS over the JCS form, by Ledger's key
}`]],
'p7-relay': [['Atlas\'s relayed request in d-task, excerpt', `{
  "type": "request",
  "checkpoint_id": "0d3a9f61-5b2e-4c7d-8e1f-a4b6c9d2e0f3",
  "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",
  "requester": "atlas",  ⟸ Atlas asks Pip in its own name
  "approver": "pip-7k2",
  "action": "transfer",
  "parameters": {"amount": "1520.00", "currency": "EUR",
                 "to": "PT50000201231234567890154"},
  "relayed_request": { … Ledger's signed request … },  ⟸ Evidence of what the performing agent asked for. Pip answers the outer request.
  "resource_challenge": {"format": "oauth-txn-challenge", "value": "eyJ…"},  ⟸ Still unmodified
  "signature": "eyJhbGciOiJFUzI1NiJ9..R9tw…"
}`]],
'p7-conf': [['Principal confirmation from Maya\'s phone', `"principal_confirmation": {
  "format": "idp-key",  ⟸ A JWS by a key that Maya's identity provider binds to Maya
  "value": "eyJhbGciOiJFUzI1NiJ9.eyJhdWQiOiJhdGxhcyIs…~eyJ…KBIA"
}`],
 ['The JWS, decoded payload', `{
  "aud": "atlas",
  "nonce": "Tq8m0vB1kRj3zXc5aYp2Lw",  ⟸ The checkpoint's nonce, so it cannot be reused for another checkpoint
  "request_hash": "b2Wq9Lx…",  ⟸ Hash of Atlas's request with the amount replaced by €1,500. Maya confirms the modified action.
  "iat": 1796701500
}`]],
'p7-presp': [['Pip\'s response to Atlas', `{
  "type": "response",
  "checkpoint_id": "0d3a9f61-5b2e-4c7d-8e1f-a4b6c9d2e0f3",
  "request_hash": "x7RbQ0m…",  ⟸ Hash of Atlas's signed request. The answer applies to nothing else.
  "approver": "pip-7k2",
  "outcome": "approve-modified",  ⟸ Approved, but not as asked
  "parameters": {"amount": "1500.00", "currency": "EUR",
                 "to": "PT50000201231234567890154"},  ⟸ Lowered from €1,520
  "principal_confirmation": {"format": "idp-key", "value": "eyJ…"},  ⟸ Maya's own signature. Atlas can tell Maya, not Pip, agreed.
  "signature": "eyJhbGciOiJFUzI1NiJ9..Pw2e…"
}`]],
'p7-redeem': [['Token request from Atlas to AS-B', `POST /token HTTP/1.1
Host: as-b.bank.example
Content-Type: application/x-www-form-urlencoded

grant_type=urn:ietf:params:oauth:grant-type:txn-authz-challenge
&transaction_challenge=eyJ0eXAiOiJ0eG4tY2hhbGxlbmdlK2p3dCIs…  ⟸ The challenge defines the operation and the key, so nothing else is needed
&completion_mode=deferred  ⟸ Approval will take time, so AS-B answers later
&client_id=https://atlas.example/client
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion=eyJ…

(no DPoP header)  ⟸ The token will be bound to the challenge's cnf, Ledger's key, not to Atlas`]],
'p7-def': [['Deferred response', `HTTP/1.1 200 OK
Content-Type: application/json

{
  "deferral_code": "dfr-6Qm2Lz",  ⟸ Atlas polls with this until the bank has asked Maya
  "interval": 5,
  "expires_in": 600
}`]],
'p7-tok': [['Approval token, decoded payload', `{
  "iss": "https://as-b.bank.example",
  "sub": "cust-55102",
  "aud": "https://pay.bank.example",
  "txn": "txn-9f2e",  ⟸ The challenge's transaction. The API accepts one token per txn.
  "authorization_details": [{
    "type": "payment_initiation",
    "instructedAmount": {"currency": "EUR", "amount": "1500.00"},  ⟸ Narrowed to what Maya confirmed. An AS may narrow, never broaden.
    "creditorAccount": {"iban": "PT50000201231234567890154"}
  }],
  "cnf": {"jkt": "Lq7Zr0eW…"},  ⟸ Ledger's key. Atlas holds the token but cannot use it.
  "exp": 1796702100
}`]],
'p7-aresp': [['Atlas\'s response to Ledger', `{
  "type": "response",
  "checkpoint_id": "6f1c0e9a-3c2d-4b7e-9a51-0d6c2f4e8b10",
  "request_hash": "Gm4tY1q…",  ⟸ Hash of Ledger's own request
  "approver": "atlas",
  "outcome": "approve-modified",
  "parameters": {"amount": "1500.00", "currency": "EUR",
                 "to": "PT50000201231234567890154"},  ⟸ The same or stricter than what Pip returned, never looser
  "credentials": "eyJhbGciOiJFUzI1NiIsImtpZCI6ImFzLWItMSJ9…",  ⟸ The single-use approval token
  "signature": "eyJhbGciOiJFUzI1NiJ9..Kd8s…"
}`]],
'p7-x2': [['Transfer request, second attempt', `POST /payments HTTP/1.1
Host: pay.bank.example
Authorization: DPoP eyJhbGciOiJFUzI1NiIsImtpZCI6ImFzLWItMSJ9…  ⟸ The approval token
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIs…  ⟸ Made with Ledger's key, matching the token's cnf
Content-Type: application/json

{"amount": {"value": "1500.00", "currency": "EUR"},  ⟸ Must match the token's authorization_details
 "debtor_iban": "DE89370400440532013000",
 "creditor_iban": "PT50000201231234567890154"}`]],
'p7-term': [['TERMINATE of d-bank, excerpt', `{
  "type": "TERMINATE",
  "dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18",
  "sender_id": "atlas",
  "result": {
    "category": "completed",  ⟸ The outcome the auditor reads later
    "commitments": ["2b9d4c7e-1f3a-4e8b-9c6d-5a0f7e2b8d14"]  ⟸ The closure commitment this result fulfils
  }
}`]],

'p8-sd': [['Selectively disclosed credential, what a scout sees', `// issuer-signed payload
{
  "iss": "https://as-p.example",
  "sub": "ps-9Qe2LmX0",
  "_sd": ["09vKrJMOlyTWM0sjpu_pdOBVBQ2M1y3KhpH515nXkpY",
          "2rsjGbaC0ky8mT0pJrPioWTq0_daw1sX76poUlgCwbI",
          "EkO8dhW0dHEJbvUHlE_VCeuC9uRELOieLZhh7XbUTtA"],  ⟸ Name, bank and address stay hidden as digests
  "_sd_alg": "sha-256"
}
// disclosures the housing agent passes on
["2GLC42sKQveCfGfryNRN9w", "budget", {"currency": "EUR", "max_rent": "1800"}]  ⟸ Revealed
["eluV5Og3gSNII8EYnsxA_A", "move_in", "2027-01-02"]  ⟸ Revealed`]],
'p8-oh': [['Oblivious HTTP request to the relay', `POST /relay HTTP/1.1
Host: ohttp-relay.example
Content-Type: message/ohttp-req  ⟸ Encrypted to the listings server's gateway key. The relay cannot read it.

<encapsulated request bytes>`],
 ['The inner request, as the listings server sees it', `GET /search?city=Lisbon&max_rent=1800 HTTP/1.1
Host: listings.example
Authorization: PrivateToken token="AAIAAWZ…"  ⟸ Privacy Pass token. Proves authorization without saying which agent.`]],
'p8-pp': [['What the server can and cannot tell', `token_type   = 0x0002 (publicly verifiable)
nonce        = random, per token
issuer       = Delegation Attester run by Pip's provider  ⟸ The server learns only that this issuer vouched for the client
client id    = none  ⟸ No agent, chain or person in the token
source IP    = the oblivious relay  ⟸ The scout's address never reaches the server`]],

'p9-cancel': [['PACE CANCEL in d-task', `{
  "version": 1,
  "type": "CANCEL",
  "dialog_id": "7d2f6c1e-3b8a-4e55-9c0d-2a61f4b9e012",
  "sender_id": "pip-7k2",
  "message_id": "3f8e1c2a-7b4d-4e9f-a0c6-1d5b8e2f7a94",
  "scope": "subtree",  ⟸ Stops work in every dialog whose parent_dialog_ids include d-task
  "target": {"branch": "housing"}  ⟸ Illustrative. The binding defines the target's form.
}`]],
'p9-ack': [['CANCEL_ACK from the housing agent', `{
  "type": "CANCEL_ACK",
  "dialog_id": "a41e93b0-2d6f-4c8a-b0e7-5f1c9d3a8e26",
  "sender_id": "housing-agent",
  "in_reply_to": "9a0c…",
  "outcome": "irreversible",  ⟸ Stopped, but the deposit cannot be undone
  "compensation": {
    "description": "Refund of the EUR 400 deposit requested from the landlord",
    "reference": "dep-RF-20261208-17"  ⟸ What Maya can follow up on
  }
}`]],
'p9-status': [['Status list token published by Pip, decoded payload', `{
  "sub": "https://pip.example/status/3",
  "iat": 1796790000,
  "ttl": 300,  ⟸ Verifiers refetch within this time, so revocation spreads quickly
  "status_list": {
    "bits": 1,
    "lst": "eNrbuRgAAhcBXQ"  ⟸ Compressed bit list. The bit at DT_1's index is now 1, meaning invalid.
  }
}
// DT_1 carries its own entry
"status": {"status_list": {"idx": 41, "uri": "https://pip.example/status/3"}}`]],
'p9-set': [['Security Event Token from Pip, decoded payload', `{
  "iss": "pip-7k2",
  "iat": 1796790000,
  "jti": "set-0b51",
  "aud": "atlas",
  "sub_id": {
    "format": "delegation",
    "iss": "pip-7k2",
    "jti": "dt1-c90"  ⟸ DT_1, named by issuer and identifier
  },
  "events": {
    "urn:ietf:params:oauth:event-type:delegation-revoked": {  ⟸ Revokes DT_1 and every token derived from it
      "revoked_at": 1796790000,
      "reason": "principal_request"  ⟸ Maya asked
    }
  }
}`]],
'p9-refuse': [['Refusal from the Listings AS', `HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": "invalid_grant",
  "error_description": "delegation dt1-c90 in the chain is revoked"  ⟸ Found from the status list, even though the scout never got the notice
}`]],
'p9-logout': [['Back-Channel Logout token, decoded payload', `{
  "iss": "https://op.example",
  "aud": "https://pip.example/client",
  "iat": 1796790100,
  "jti": "bcl-77a0",
  "sid": "08a5019c-17e1-4977-8f42-65a12843ea02",  ⟸ The session Pip recorded in step 1
  "events": {"http://schemas.openid.net/event/backchannel-logout": {}}
}`]],

'p10-term': [['TERMINATE from Pip, excerpt', `{
  "type": "TERMINATE",
  "sender_id": "pip-bank-2q",  ⟸ An identifier Pip uses only with this bank
  "result": {"category": "completed"},
  "contact_limits": {
    "scope": "sender",  ⟸ Applies to any dialog from this bank
    "opt_out": true  ⟸ No further contact of this kind
  }
}`]],
'p10-err': [['ERROR returned to a later contact', `{
  "type": "ERROR",
  "sender_id": "pip-bank-2q",
  "reason": "unwanted-contact",  ⟸ The bank is told why, and that ignoring the limit will be refused again
  "in_reply_to": "b61d…"
}`]],
'p10-sip': [['SIP INVITE from the bank, excerpt', `INVITE sip:+351210000000@carrier.example SIP/2.0
From: "Example Bank" <sip:+4930123456@bank.example>
Identity: eyJhbGciOiJFUzI1NiIsInBwdCI6InJjZCIs…;info=<https://cert.bank.example/stir.pem>  ⟸ STIR PASSporT, decoded below`],
 ['PASSporT with Rich Call Data, decoded payload', `{
  "orig": {"tn": "4930123456"},  ⟸ Attests the calling number
  "dest": {"tn": ["351210000000"]},
  "iat": 1797000000,
  "rcd": {"nam": "Example Bank", "jcl": "…"},
  "crn": "About closing your account"  ⟸ Signed call reason, the nearest thing to a stated purpose
}`]],

'p11-entry': [['A log entry from Atlas, excerpt', `{
  "dialog_id": "e90b5a7c-1f2d-4e3b-8c6a-0d9e7f4b2a18",  ⟸ Records are keyed by dialog
  "position": {"sender_id": "ledger", "flow": "checkpoints", "seq": 4},  ⟸ Where the entry sits, so a gap or reorder shows
  "accepted_at": "2026-12-09T14:05:11Z",  ⟸ When Atlas accepted it, before acting on it
  "object": { … Ledger's signed checkpoint request … },
  "object_hash": "sha-256:Gm4tY1q…"
}`]],
'p11-rcpt': [['Receipt or inclusion proof, excerpt', `{
  "log_id": "https://log.example",
  "leaf_index": 88412,
  "tree_size": 90233,
  "inclusion_path": ["kP1…", "a9Q…", "Zt3…"],  ⟸ Proves the entry is in the log
  "signed_tree_head": {"root": "w0R…", "signature": "…"},
  "witness_cosignatures": [{"witness": "w1.example", "sig": "…"},
                           {"witness": "w2.example", "sig": "…"}]  ⟸ Independent witnesses, so the log cannot show different histories to different people
}`]],
};
