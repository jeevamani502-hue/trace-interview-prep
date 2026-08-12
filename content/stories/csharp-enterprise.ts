import type { Story } from '@/lib/story/types';

export const solidStory: Story = {
  conceptId: 'csharp/architecture/solid-clean',
  key: 'arrows',
  label: 'Which way the arrows point',
  analogy: 'a building where the foundation does not depend on the furniture',
  zones: [
    { id: 'core', label: 'The part that matters', x: 4, y: 13, w: 44, h: 76, tone: 'warm' },
    { id: 'edge', label: 'The replaceable parts', x: 54, y: 13, w: 44, h: 76 },
  ],
  steps: [
    {
      id: 'problem',
      title: 'Most codebases point the arrows the wrong way',
      caption:
        'The business rules reach out and grab the database directly. Change the database and the rules change with it, even though nothing about the business did.',
      inCode:
        'Your domain class calling DbContext directly means the rules cannot be tested, reused or understood without a database.',
      actors: [
        { id: 'rules', emoji: '📐', label: 'business rules', x: 24, y: 46, big: true, mood: 'sad' },
        { id: 'db', emoji: '🗄️', label: 'EF Core, SQL Server', x: 76, y: 46, big: true },
      ],
      links: [{ from: 'rules', to: 'db', tone: 'bad', label: 'depends on' }],
    },
    {
      id: 'invert',
      title: 'So you turn the arrow around',
      caption:
        'The rules say what they need — "something that can save an order" — and the database is what turns up to satisfy that. The rules no longer know it exists.',
      inCode:
        'Dependency inversion: the domain declares IOrderRepository; the infrastructure implements it. The interface belongs to the domain, not to the database layer.',
      actors: [
        { id: 'rules', emoji: '📐', label: 'business rules', x: 24, y: 40, big: true, mood: 'happy' },
        { id: 'port', emoji: '🔌', label: 'IOrderRepository', x: 24, y: 78, focus: true },
        { id: 'db', emoji: '🗄️', label: 'EfOrderRepository', x: 76, y: 46, big: true },
      ],
      links: [
        { from: 'rules', to: 'port', dashed: true },
        { from: 'db', to: 'port', tone: 'good', label: 'implements' },
      ],
    },
    {
      id: 'swap',
      title: 'Now the outside can be replaced without touching the middle',
      caption:
        'Swap SQL Server for Postgres, or for an in-memory fake in a test. The rules never notice, because they were never looking.',
      inCode:
        'This is what makes the domain unit-testable in milliseconds. It is also the practical payoff of the D in SOLID — the rest of the letters mostly serve it.',
      actors: [
        { id: 'rules', emoji: '📐', label: 'unchanged', x: 24, y: 46, big: true, mood: 'happy' },
        { id: 'port', emoji: '🔌', label: 'IOrderRepository', x: 46, y: 46 },
        { id: 'db', emoji: '🗄️', label: 'SQL Server', x: 78, y: 26 },
        { id: 'pg', emoji: '🐘', label: 'Postgres', x: 78, y: 50 },
        { id: 'fake', emoji: '🎭', label: 'in-memory fake', x: 78, y: 74, mood: 'happy' },
      ],
      links: [
        { from: 'db', to: 'port', tone: 'good' },
        { from: 'pg', to: 'port', tone: 'good' },
        { from: 'fake', to: 'port', tone: 'good' },
      ],
    },
    {
      id: 'srp',
      title: 'Single responsibility: one reason to change',
      caption:
        'Not "a class should be small". A class should have one group of people who can ask for it to be different.',
      inCode:
        'If the finance team and the email team can both force a change to the same class, it is doing two jobs — and one team will eventually break the other.',
      actors: [
        { id: 'bad', emoji: '📦', label: 'OrderManager — pricing + email + PDF', x: 26, y: 40, big: true, mood: 'sad' },
        { id: 'a', emoji: '💰', label: 'Pricing', x: 74, y: 24, mood: 'happy' },
        { id: 'b', emoji: '📧', label: 'Notifications', x: 74, y: 48, mood: 'happy' },
        { id: 'c', emoji: '📄', label: 'Invoicing', x: 74, y: 72, mood: 'happy' },
      ],
      links: [{ from: 'bad', to: 'b', tone: 'good', label: 'split' }],
    },
    {
      id: 'ocp-lsp',
      title: 'Open/closed and Liskov, in one sentence each',
      caption:
        'Add behaviour by adding a new part, not by editing the old one. And any part that claims to fit the socket must actually work in it — no surprises.',
      inCode:
        'Open/closed: a new IDiscount implementation instead of another else-if. Liskov: a subclass that throws NotSupportedException for a method the base promised has broken the contract.',
      actors: [
        { id: 'ocp', emoji: '➕', label: 'new part, not an edit', x: 26, y: 40, big: true, mood: 'happy' },
        { id: 'lsp', emoji: '🔌', label: 'fits the socket for real', x: 74, y: 40, big: true, mood: 'happy' },
        { id: 'bad', emoji: '⚠️', label: 'throws NotSupportedException', x: 74, y: 78, mood: 'sad' },
      ],
    },
    {
      id: 'isp',
      title: 'Interface segregation: do not make them sign for what they will not use',
      caption:
        'A twenty-method interface forces every implementer to write nineteen methods that throw. Two small interfaces would have asked for exactly what was needed.',
      inCode:
        'Many small, focused interfaces beat one broad one — and they are also what makes mocking in tests bearable.',
      actors: [
        { id: 'big', emoji: '📜', label: 'IRepository — 20 methods', x: 26, y: 40, big: true, mood: 'sad' },
        { id: 's1', emoji: '📄', label: 'IOrderReader', x: 74, y: 30, mood: 'happy' },
        { id: 's2', emoji: '📄', label: 'IOrderWriter', x: 74, y: 62, mood: 'happy' },
      ],
    },
    {
      id: 'layers',
      title: 'Clean architecture is that rule, drawn as rings',
      caption:
        'Everything points inward. The web framework knows about the use cases, the use cases know about the domain, and the domain knows about nothing at all.',
      inCode:
        'Domain has no project references. Application references Domain. Infrastructure and Web reference Application. If an arrow ever points outward, the ring is broken.',
      actors: [
        { id: 'dom', emoji: '💠', label: 'Domain — references nothing', x: 24, y: 46, big: true, focus: true, mood: 'happy' },
        { id: 'app', emoji: '⚙️', label: 'Application', x: 52, y: 46 },
        { id: 'inf', emoji: '🗄️', label: 'Infrastructure', x: 78, y: 28 },
        { id: 'web', emoji: '🌐', label: 'Web / API', x: 78, y: 68 },
      ],
      links: [
        { from: 'app', to: 'dom', tone: 'good' },
        { from: 'inf', to: 'app', tone: 'good' },
        { from: 'web', to: 'app', tone: 'good', label: 'all inward' },
      ],
    },
  ],
  sayThis: [
    'Every one of the SOLID letters serves the same goal: keep the part that matters from depending on the part you will replace.',
    'Dependency inversion is the practical one — the domain declares the interface it needs and infrastructure implements it, which is what makes the domain testable without a database.',
    'Clean architecture is that rule drawn as rings: dependencies point inward only, so the domain project references nothing and the web framework is a detail at the edge.',
  ],
};

export const authStory: Story = {
  conceptId: 'csharp/auth/jwt-oauth',
  key: 'wristband',
  label: 'The festival wristband',
  analogy: 'a festival: passport at the gate, wristband everywhere else',
  zones: [
    { id: 'gate', label: 'The gate — authentication', x: 2, y: 13, w: 44, h: 76, tone: 'warm' },
    { id: 'inside', label: 'Inside — authorization', x: 54, y: 13, w: 44, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'authn',
      title: 'Authentication happens once, at the gate',
      caption:
        'You show your passport to prove you are who you say. This is slow, careful, and it only happens the one time.',
      inCode:
        'Authentication answers "who are you?" — a password check, an OAuth redirect, a certificate. It is deliberately expensive.',
      speaker: 'guard',
      say: 'Show me your passport. This is the slow, careful check — and you only do it once, right here at the gate.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'you', x: 16, y: 48 },
        { id: 'guard', emoji: '💂', character: 'clerk', label: 'the identity provider', x: 38, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'band',
      title: 'You are given a wristband, not a copy of your passport',
      caption:
        'It says your name, which areas you may enter, and when it stops being valid. Anyone can read it — that is fine, it is not a secret.',
      inCode:
        'A JWT has three parts: header, claims and signature. The claims are base64, not encrypted — never put anything secret in a token.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'you', x: 16, y: 42, mood: 'happy' },
        { id: 'band', emoji: '🎫', label: 'sub · role:admin · exp', x: 38, y: 76, big: true, focus: true },
      ],
      links: [{ from: 'band', to: 'you', tone: 'good', label: 'issued' }],
    },
    {
      id: 'sign',
      title: 'What makes it trustworthy is the seal',
      caption:
        'You could write your own wristband. You could not forge the seal, and every checkpoint can tell the difference without phoning the gate.',
      inCode:
        'The signature is computed over header and claims with a key only the issuer holds. Change one character of the claims and the signature no longer matches.',
      actors: [
        { id: 'band', emoji: '🎫', label: 'the claims', x: 24, y: 40, big: true },
        { id: 'seal', emoji: '🔏', label: 'signature', x: 24, y: 78, focus: true, mood: 'happy' },
        { id: 'fake', emoji: '❌', label: 'edited claims fail the check', x: 74, y: 62, mood: 'sad' },
      ],
      links: [{ from: 'seal', to: 'band', tone: 'good' }],
    },
    {
      id: 'authz',
      title: 'Inside, nobody looks at your passport again',
      caption:
        'Every stage door just reads the band. That is the whole reason this scales — no checkpoint has to talk to the gate.',
      inCode:
        'Authorization answers "are you allowed to do this?" — the API validates the signature and reads the claims. No database call, no call back to the identity provider.',
      speaker: 'door',
      say: 'I never see your passport. I read the band, I check the seal, and I decide. That is why I never have to phone the gate.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'you', x: 62, y: 40, mood: 'happy' },
        { id: 'band', emoji: '🎫', label: 'role: admin', x: 62, y: 76 },
        { id: 'door', emoji: '🚪', character: 'clerk', label: 'the API', x: 86, y: 46, mood: 'busy' },
      ],
      links: [{ from: 'band', to: 'door', tone: 'good', label: 'read locally' }],
    },
    {
      id: 'revoke',
      title: 'Which is also the problem: you cannot un-issue a wristband',
      caption:
        'Sack somebody at two o’clock and their band still opens doors until it expires. Nobody at the doors knows anything has changed.',
      inCode:
        'A JWT is valid until exp because validation is local. There is no revocation list unless you add one — which reintroduces the lookup you removed.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'access revoked at 2pm', x: 60, y: 40, mood: 'sad' },
        { id: 'band', emoji: '🎫', label: 'still valid until exp', x: 60, y: 76, mood: 'sad', focus: true },
        { id: 'door', emoji: '🚪', character: 'clerk', label: 'still lets them in', x: 86, y: 46, mood: 'sad' },
      ],
      links: [{ from: 'band', to: 'door', tone: 'bad' }],
    },
    {
      id: 'refresh',
      title: 'So you make the band expire quickly, and re-issue it',
      caption:
        'A band good for fifteen minutes, plus a separate slip that lets you collect a fresh one without queueing at the gate again.',
      inCode:
        'Short-lived access token plus a long-lived refresh token, which is stored securely and can be revoked. The refresh is the only thing that talks to the identity provider.',
      actors: [
        { id: 'band', emoji: '🎫', label: 'access token · 15 min', x: 62, y: 34, mood: 'happy' },
        { id: 'ref', emoji: '🔁', label: 'refresh token · revocable', x: 62, y: 74, focus: true, mood: 'happy' },
        { id: 'guard', emoji: '💂', character: 'clerk', label: 'the gate', x: 26, y: 48 },
      ],
      links: [{ from: 'ref', to: 'guard', tone: 'good', label: 'only this goes back' }],
    },
  ],
  sayThis: [
    'Authentication is who you are and happens once; authorization is what you may do and happens on every request. A JWT is what carries the answer between them.',
    'A JWT is signed, not encrypted — anyone can read the claims, so nothing secret goes in it, and the signature is what makes it trustworthy without a database lookup.',
    'Because validation is local there is no way to revoke a token before it expires, which is exactly why access tokens are short-lived and paired with a revocable refresh token.',
  ],
};
