# BESTIEVERSE

**A little universe, made for my favourite human.**

This repository is the first GitHub-ready frontend foundation for BESTIEVERSE. It includes a responsive React/Vite interface, a procedural Three.js floating-island/castle preview, starter navigation, character-choice preview, and a GitHub Pages deployment workflow.

## Important scope note

BESTIEVERSE is a large multiplayer 3D game. This first build is **not** the finished game. The following require additional implementation, backend configuration, 3D assets, security rules, hosting and testing:

- Production account registration/login and persistent player profiles
- Friend requests, private chat, presence and invitations
- Real-time multiplayer rooms and movement synchronization
- Everest co-op gameplay and Kingdom War AI missions
- Full 3D character models, rigging, sitting/sleeping/walking animations
- House building, inventories, pets, vehicles, magic powers and progression
- Secure Owner/Admin dashboard, moderation and audited gifts
- Creator Studio, user-generated worlds and marketplace
- Voice chat and live events

The UI labels planned features honestly rather than pretending they are already live.

## Requirements

- Node.js 20 LTS (recommended)
- npm
- VS Code

## Run locally

1. Extract the ZIP.
2. Open the `BESTIEVERSE` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Upload to GitHub

1. Create a GitHub repository named `BESTIEVERSE`.
2. Upload the **contents** of this folder to the repository root (including `.github/workflows/deploy.yml`).
3. Commit to the `main` branch.
4. Open repository Settings → Pages.
5. Under Build and deployment, choose **GitHub Actions**.
6. Open Actions and wait for the Deploy BESTIEVERSE workflow to finish.
7. Your site URL will be:

`https://YOUR-GITHUB-USERNAME.github.io/BESTIEVERSE/`

The Vite build workflow sets the correct `/BESTIEVERSE/` base path for GitHub Pages.

## Optional Supabase setup

1. Create a Supabase project.
2. Copy its Project URL and anon/public key.
3. Copy `.env.example` to `.env.local`.
4. Fill in:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

5. Restart the dev server.

Never put a Supabase `service_role` key in frontend code or commit `.env.local`. Production auth also needs database tables, Row Level Security (RLS) policies, email settings and testing. Do not treat the frontend alone as secure authorization.

## Multiplayer hosting

GitHub Pages hosts static frontend files only. It cannot host a persistent Node.js/Colyseus game server. Deploy the multiplayer server separately and configure its URL in a future client integration.

## Character and account preview

- Without Supabase configuration, the login screen offers a guest preview.
- The gender/style selection screen is currently a visual prototype.
- Character choice is not yet saved to an account.
- Do not use real passwords in guest preview mode.

## Suggested development phases

1. Auth, profiles, social graph and secure database policies.
2. 3D world, imported rigged avatars, animation state machine and properties.
3. Multiplayer server, plaza, rooms, Everest and mini-games.
4. Magic, pets, inventory, economy, rewards and events.
5. Secure Owner/Admin tools, moderation, creator tools and launch testing.
