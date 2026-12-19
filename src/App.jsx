
import { useState } from 'react';
import { supabase } from './supabase';
import WorldCanvas from './WorldCanvas.jsx';
import {
  Sparkles, Home, Globe2, Gamepad2, Users, UserRound, Crown, Gift,
  Settings, Menu, X, Star, Heart, Moon, Sun, Cloud, Trophy, PawPrint,
  Shield, Camera, WandSparkles, Mountain, MessageCircle, LogOut, ChevronRight
} from 'lucide-react';

const nav = [
  ['Home', 'home'],
  ['Worlds', 'worlds'],
  ['Games', 'games'],
  ['My House', 'house'],
  ['Central Plaza', 'plaza'],
  ['Friends', 'friends'],
  ['Rewards', 'rewards'],
  ['Events', 'events'],
  ['Leaderboard', 'leaderboard'],
  ['Pets', 'pets'],
  ['Creator Studio', 'creator'],
  ['Profile', 'profile'],
  ['Admin', 'admin'],
  ['Settings', 'settings']
];

const icons = {
  Home,
  Worlds: Globe2,
  Games: Gamepad2,
  'My House': Home,
  'Central Plaza': Users,
  Friends: Users,
  Rewards: Gift,
  Events: Star,
  Leaderboard: Trophy,
  Pets: PawPrint,
  'Creator Studio': WandSparkles,
  Profile: UserRound,
  Admin: Shield,
  Settings
};

function Header({ eyebrow, title, desc }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('Home');

  const [gender, setGender] = useState('');
  const [name, setName] = useState('');

  const [character, setCharacter] = useState(false);
  const [characterConfirmed, setCharacterConfirmed] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('Welcome to your universe ✦');

  const [demoUser, setDemoUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const choosePage = (p) => {
    setPage(p);
    setMobileOpen(false);
  };

  // LOGIN
  const login = async () => {
    if (!email || !password) {
      setNotice('Please enter your email and password.');
      return;
    }

    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        setNotice(error.message);
        return;
      }

      setDemoUser(email.split('@')[0]);
      setNotice('Login successful!');
      setCharacter(true);
      setCharacterConfirmed(false);
    } else {
      setDemoUser(email.split('@')[0]);
      setNotice('Demo session started. Connect Supabase for real accounts.');
      setCharacter(true);
      setCharacterConfirmed(false);
    }
  };

  // REGISTER
  const register = async () => {
    if (!email || !password) {
      setNotice('Enter email and password first.');
      return;
    }

    if (supabase) {
      const { error } = await supabase.auth.signUp({
        email,
        password
      });

      setNotice(
        error
          ? error.message
          : 'Registration submitted. Check your email if confirmation is enabled.'
      );
    } else {
      setNotice('Registration preview only. Connect Supabase to create real accounts.');
    }
  };

  // GUEST PREVIEW
  const guestPreview = () => {
    setDemoUser('Guest Bestie');
    setNotice('Welcome to your universe ✦');
    setCharacter(true);
    setCharacterConfirmed(false);
    setGender('');
    setName('');
  };

  // CONFIRM CHARACTER
  const confirmCharacter = () => {
    if (!gender) {
      setNotice('Please select a character first.');
      return;
    }

    if (!name.trim()) {
      setNotice('Please enter your character name.');
      return;
    }

    setName(name.trim());
    setNotice(`Welcome, ${name.trim()}!`);
    setCharacterConfirmed(true);
    setPage('Home');
  };

  // SIGN OUT
  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }

    setCharacter(false);
    setCharacterConfirmed(false);
    setGender('');
    setName('');
    setDemoUser('');
    setPage('Home');
    setMobileOpen(false);
    setNotice('Welcome to your universe ✦');
  };

  // LOGIN SCREEN
  if (!character) {
    return (
      <main className="auth-screen">
        <div className="auth-glow" />

        <div className="auth-card">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>

          <p className="eyebrow">
            A LITTLE UNIVERSE, MADE FOR MY FAVOURITE HUMAN
          </p>

          <h1>
            BESTIE<span>VERSE</span>
          </h1>

          <p className="muted">
            Your adventure begins with a little magic.
          </p>

          <div className="auth-fields">
            <label>
              Email
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
              />
            </label>

            <label>
              Password
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                type="password"
              />
            </label>

            <div className="auth-actions">
              <button className="primary" onClick={login}>
                Login <ChevronRight size={17} />
              </button>

              <button className="secondary" onClick={register}>
                Create account
              </button>
            </div>
          </div>

          <div className="divider">
            <span>OR PREVIEW THE WORLD</span>
          </div>

          <button
            className="ghost full"
            onClick={guestPreview}
          >
            Continue as guest
          </button>

          <p className="tiny">{notice}</p>
        </div>
      </main>
    );
  }

  // CHARACTER SELECTION SCREEN
  // Dashboard tabhi khulega jab character confirm hoga.
  if (!characterConfirmed) {
    return (
      <main className="auth-screen">
        <div className="auth-glow" />

        <div className="auth-card character-card">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>

          <p className="eyebrow">YOUR AVATAR, YOUR CHOICE</p>

          <h2>Choose your character</h2>

          <p className="muted">
            Select your avatar and give it a name.
          </p>

          <div className="gender-grid">
            <button
              type="button"
              className="gender-option"
              aria-pressed={gender === 'Girl'}
              onClick={() => setGender('Girl')}
              style={{
                borderColor: gender === 'Girl' ? '#d9b6ff' : undefined,
                background: gender === 'Girl' ? '#d5b2ff20' : undefined
              }}
            >
              <div className="avatar avatar-girl">♀</div>
              <b>Girl</b>
              <small>Fantasy avatar</small>
            </button>

            <button
              type="button"
              className="gender-option"
              aria-pressed={gender === 'Boy'}
              onClick={() => setGender('Boy')}
              style={{
                borderColor: gender === 'Boy' ? '#d9b6ff' : undefined,
                background: gender === 'Boy' ? '#d5b2ff20' : undefined
              }}
            >
              <div className="avatar avatar-boy">♂</div>
              <b>Boy</b>
              <small>Fantasy avatar</small>
            </button>

            <button
              type="button"
              className="gender-option"
              aria-pressed={gender === 'Custom'}
              onClick={() => setGender('Custom')}
              style={{
                borderColor: gender === 'Custom' ? '#d9b6ff' : undefined,
                background: gender === 'Custom' ? '#d5b2ff20' : undefined
              }}
            >
              <div className="avatar avatar-custom">✦</div>
              <b>Custom</b>
              <small>Choose your style</small>
            </button>
          </div>

          <label className="name-label">
            Character name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your player name"
              maxLength={20}
            />
          </label>

          <button
            className="primary full"
            disabled={!gender || !name.trim()}
            onClick={confirmCharacter}
          >
            Confirm character <ChevronRight size={17} />
          </button>

          <p className="tiny">
            {notice}
          </p>

          <p className="tiny">
            This first build uses preview avatars. Full 3D avatar models
            and saved customization are planned for later phases.
          </p>

          <button
            className="ghost full"
            style={{ marginTop: 12 }}
            onClick={signOut}
          >
            Back to login
          </button>
        </div>
      </main>
    );
  }

  // PAGE CONTENT
  const pageContent = () => {
    if (page === 'Home') {
      return (
        <>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">
                <Sparkles size={14} /> YOUR MAGICAL UNIVERSE
              </p>

              <h2>
                Welcome home,
                <br />
                <em>{name || demoUser || 'Bestie'}.</em>
              </h2>

              <p>
                Explore new places, meet friends and make memories
                across your own little universe.
              </p>

              <button
                className="primary"
                onClick={() => choosePage('Worlds')}
              >
                Explore worlds <ChevronRight size={17} />
              </button>
            </div>

            <div className="hero-orb">✦</div>
          </section>

          <section className="world-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR FIRST DESTINATION</p>
                <h3>Friendship Kingdom</h3>
              </div>

              <span className="live-pill">
                <i /> 3D PREVIEW
              </span>
            </div>

            <WorldCanvas />

            <div className="world-caption">
              <span>Floating island · Castle · Moving clouds</span>

              <button
                className="text-button"
                onClick={() => choosePage('Worlds')}
              >
                Explore <ChevronRight size={15} />
              </button>
            </div>
          </section>

          <section className="quick-grid">
            {[
              ['Worlds', 'Explore magical places', Globe2],
              ['Games', 'Play mini adventures', Gamepad2],
              ['Friends', 'Find your people', Users],
              ['Rewards', 'Collect little treasures', Gift]
            ].map(([t, d, I]) => (
              <button
                className="quick-card"
                key={t}
                onClick={() => choosePage(t)}
              >
                <I />
                <b>{t}</b>
                <small>{d}</small>
              </button>
            ))}
          </section>
        </>
      );
    }

    if (page === 'Worlds') {
      return (
        <>
          <Header
            eyebrow="DISCOVER"
            title="Choose your world"
            desc="Your portal to new adventures."
          />

          <div className="tile-grid">
            {[
              ['Friendship Kingdom', 'Castle, gardens and floating islands', '🏰'],
              ['Dream Island', 'A peaceful island above the clouds', '🌴'],
              ['Secret Forest', 'Glowing plants and hidden paths', '🌲'],
              ['Underwater World', 'Explore a colourful ocean', '🐠'],
              ['Space Station', 'Stars, planets and cosmic portals', '🪐'],
              ['Everest Expedition', 'A cooperative fantasy mountain climb', '🏔️'],
              ['Memory Museum', 'A gallery for shared memories', '🖼️'],
              ['Dream Garden', 'Grow flowers and make wishes', '🌷']
            ].map((x) => (
              <article className="world-tile" key={x[0]}>
                <div className="tile-art">{x[2]}</div>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
                <span className="coming">WORLD PREVIEW</span>
              </article>
            ))}
          </div>
        </>
      );
    }

    if (page === 'Games') {
      return (
        <>
          <Header
            eyebrow="PLAY TOGETHER"
            title="Game library"
            desc="Mini-games and adventures planned for your universe."
          />

          <div className="tile-grid">
            {[
              'Heart Catcher', 'Memory Match', 'Quiz Battle',
              'Treasure Hunt', 'Obstacle Race', 'Hide & Seek',
              'Musical Chairs', 'Photo Puzzle', 'Go-Kart Racing',
              'Dance Battle', 'Cooking Challenge', 'Kingdom War'
            ].map((g, i) => (
              <article className="list-tile" key={g}>
                <div className="mini-icon">
                  {[
                    '💗', '🧩', '❔', '💎', '🏃', '🙈',
                    '🎵', '📸', '🏎️', '💃', '🍰', '⚔️'
                  ][i]}
                </div>

                <div>
                  <b>{g}</b>
                  <small>
                    {i === 11
                      ? 'Cooperative fantasy mode'
                      : 'Game concept / next development phase'}
                  </small>
                </div>

                <span className="coming">PLANNED</span>
              </article>
            ))}
          </div>
        </>
      );
    }

    if (page === 'My House') {
      return (
        <>
          <Header
            eyebrow="YOUR SPACE"
            title="My house"
            desc="A cozy home you will be able to decorate and share."
          />

          <div className="feature-card">
            <div className="big-emoji">🏡</div>
            <div>
              <h3>Your personal home</h3>
              <p>
                Bedroom, living room, kitchen and garden.
                Furniture placement, decorations, house upgrades
                and friend visits are planned for later phases.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Central Plaza') {
      return (
        <>
          <Header
            eyebrow="MEET & HANG OUT"
            title="Central Plaza"
            desc="A shared gathering place for the community."
          />

          <div className="tile-grid">
            {[
              ['Central Fountain', '⛲'],
              ['Café & Restaurant', '☕'],
              ['Dance Stage', '🎶'],
              ['Event Arena', '🎪'],
              ['Photo Spot', '📸'],
              ['Portal Station', '🌀'],
              ['Friendship Garden', '🌸'],
              ['Leaderboard Tower', '🏆']
            ].map((x) => (
              <article className="world-tile" key={x[0]}>
                <div className="tile-art">{x[1]}</div>
                <h3>{x[0]}</h3>
                <span className="coming">PLANNED</span>
              </article>
            ))}
          </div>
        </>
      );
    }

    if (page === 'Friends') {
      return (
        <>
          <Header
            eyebrow="YOUR PEOPLE"
            title="Friends & social"
            desc="Connect with friends when online services are configured."
          />

          <div className="feature-card">
            <Users size={36} />
            <div>
              <h3>Friend system foundation</h3>
              <p>
                Friend codes, requests, online status, private messages,
                party invites, blocking and reporting require the Supabase
                database and multiplayer services. They are not live in
                this frontend preview yet.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Rewards') {
      return (
        <>
          <Header
            eyebrow="EARN & COLLECT"
            title="Rewards"
            desc="A fair free-to-play progression system."
          />

          <div className="quick-grid">
            <div className="quick-card">
              <b>🟤 Bronze Coins</b>
              <small>Common rewards</small>
            </div>

            <div className="quick-card">
              <b>🟡 Gold Coins</b>
              <small>In-game currency</small>
            </div>

            <div className="quick-card">
              <b>💎 Magic Gems</b>
              <small>Rare rewards</small>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Events') {
      return (
        <>
          <Header
            eyebrow="HAPPENING IN YOUR WORLD"
            title="Events"
            desc="Weekly activities, seasonal celebrations and limited-time challenges."
          />

          <div className="feature-card">
            <div className="big-emoji">🎉</div>
            <div>
              <h3>Weekly events</h3>
              <p>
                Event calendar, birthday celebrations, community challenges
                and seasonal rewards will be connected in a later phase.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Leaderboard') {
      return (
        <>
          <Header
            eyebrow="CELEBRATE PROGRESS"
            title="Leaderboard"
            desc="Showcase achievements and friendly competition."
          />

          <div className="feature-card">
            <Trophy size={38} />
            <div>
              <h3>Leaderboard preview</h3>
              <p>
                Global rankings need real player profiles and
                server-validated game stats.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Pets') {
      return (
        <>
          <Header
            eyebrow="YOUR LITTLE COMPANIONS"
            title="Pet collection"
            desc="Adopt, care for and evolve magical pets."
          />

          <div className="tile-grid">
            {['Baby Dragon', 'Cloud Bunny', 'Star Fox', 'Moon Cat'].map((p, i) => (
              <article className="world-tile" key={p}>
                <div className="tile-art">
                  {['🐉', '🐰', '🦊', '🐈'][i]}
                </div>
                <h3>{p}</h3>
                <span className="coming">PET CONCEPT</span>
              </article>
            ))}
          </div>
        </>
      );
    }

    if (page === 'Creator Studio') {
      return (
        <>
          <Header
            eyebrow="MAKE SOMETHING NEW"
            title="Creator Studio"
            desc="Build worlds, rooms and mini-games to share with friends."
          />

          <div className="feature-card">
            <WandSparkles size={38} />
            <div>
              <h3>World creation tools</h3>
              <p>
                World editor, publishing, permissions, moderation and
                creator marketplace are planned for later development.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Profile') {
      return (
        <>
          <Header
            eyebrow="YOUR IDENTITY"
            title="Player profile"
            desc="Your avatar, stats, favourite worlds and achievements."
          />

          <div className="feature-card">
            <div className={`avatar ${gender === 'Girl' ? 'avatar-girl' : gender === 'Boy' ? 'avatar-boy' : 'avatar-custom'}`}>
              {gender === 'Girl' ? '♀' : gender === 'Boy' ? '♂' : '✦'}
            </div>

            <div>
              <h3>{name || demoUser || 'New Bestie'}</h3>
              <p>
                Character style: {gender} · Friend Code: available
                after account backend setup.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Admin') {
      return (
        <>
          <Header
            eyebrow="RESTRICTED AREA"
            title="Owner & Admin"
            desc="Secure management will be enabled only after backend role verification."
          />

          <div className="feature-card">
            <Shield size={38} />
            <div>
              <h3>Not enabled in preview</h3>
              <p>
                Owner/Admin permissions must be verified server-side.
                This screen does not grant admin rights. User management,
                reports, announcements and audited gifts need a secure backend.
              </p>
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <Header
          eyebrow="PREFERENCES"
          title="Settings"
          desc="Your experience preferences."
        />

        <div className="feature-card">
          <Settings size={38} />
          <div>
            <h3>Settings foundation</h3>
            <p>
              Audio, graphics, accessibility and account settings
              will be expanded in later phases.
            </p>
          </div>
        </div>
      </>
    );
  };

  // MAIN DASHBOARD
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="side-brand">
          <div className="brand-mark">
            <Sparkles size={17} />
          </div>

          <span>
            BESTIE<span>VERSE</span>
          </span>

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <div className="side-label">YOUR UNIVERSE</div>

        <nav>
          {nav.map(([label]) => {
            const Icon = icons[label] || Star;

            return (
              <button
                key={label}
                className={`nav-link ${page === label ? 'active' : ''}`}
                onClick={() => choosePage(label)}
              >
                <Icon size={17} />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="side-bottom">
          <div className="profile-mini">
            <div className="mini-avatar">
              {gender === 'Boy' ? '♂' : gender === 'Girl' ? '♀' : '✦'}
            </div>

            <div>
              <b>{name || demoUser || 'Bestie'}</b>
              <small>Explorer</small>
            </div>
          </div>

          <button className="nav-link" onClick={signOut}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            BESTIEVERSE <span>/</span> {page}
          </div>

          <div className="top-actions">
            <span className="status-dot" />
            <span>Preview world</span>

            <div className="top-avatar">
              {gender === 'Boy' ? '♂' : gender === 'Girl' ? '♀' : '✦'}
            </div>
          </div>
        </header>

        <div className="content">
          {pageContent()}
        </div>

        <footer>
          BESTIEVERSE <span>✦</span> A little universe, made for my favourite human.
        </footer>
      </main>
    </div>
  );
}

export default App;
