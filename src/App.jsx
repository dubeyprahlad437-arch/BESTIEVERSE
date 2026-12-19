
import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import WorldCanvas from './WorldCanvas.jsx';
import Lobby from './Lobby.jsx';

import {
  Sparkles, Home, Globe2, Gamepad2, Users, UserRound, Gift,
  Settings, Menu, X, Star, Trophy, PawPrint, Shield,
  WandSparkles, LogOut, ChevronRight, ArrowLeft
} from 'lucide-react';

const PROFILE_KEY = 'bestieverse_player_profile';

const nav = [
  ['Lobby', 'lobby'],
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
  Lobby: Sparkles,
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

const worlds = [
  ['Friendship Kingdom', 'Castle, gardens and floating islands', '🏰'],
  ['Dream Island', 'A peaceful island above the clouds', '🌴'],
  ['Secret Forest', 'Glowing plants and hidden paths', '🌲'],
  ['Underwater World', 'Explore a colourful ocean', '🐠'],
  ['Space Station', 'Stars, planets and cosmic portals', '🪐'],
  ['Everest Expedition', 'A cooperative fantasy mountain climb', '🏔️'],
  ['Memory Museum', 'A gallery for shared memories', '🖼️'],
  ['Dream Garden', 'Grow flowers and make wishes', '🌷']
];

function readSavedProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Could not save player profile:', error);
  }
}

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
  const [authLoading, setAuthLoading] = useState(true);

  const [page, setPage] = useState('Lobby');
  const [selectedWorld, setSelectedWorld] = useState('');
  const [gender, setGender] = useState('');
  const [name, setName] = useState('');
  const [character, setCharacter] = useState(false);
  const [characterConfirmed, setCharacterConfirmed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('Welcome to your universe ✦');
  const [demoUser, setDemoUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Restore login and player profile.
  useEffect(() => {
    let mounted = true;

    const restoreProfile = (userEmail = '') => {
      const saved = readSavedProfile();

      if (!mounted) return;

      if (saved) {
        setGender(saved.gender || '');
        setName(saved.name || '');
        setCharacterConfirmed(Boolean(saved.characterConfirmed));
      }

      if (userEmail) {
        setDemoUser(userEmail.split('@')[0]);
        setCharacter(true);
        setNotice('Welcome back to your universe ✦');
      } else if (saved?.isGuest) {
        setDemoUser(saved.demoUser || 'Guest Bestie');
        setCharacter(true);
        setNotice('Welcome back, Guest Bestie ✦');
      } else {
        setCharacter(false);
        setCharacterConfirmed(false);
      }
    };

    const initialize = async () => {
      if (supabase) {
        const { data, error } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          console.error('Session restore error:', error.message);
        }

        if (data?.session?.user) {
          restoreProfile(data.session.user.email || '');
        } else {
          restoreProfile();
        }
      } else {
        restoreProfile();
      }

      if (mounted) setAuthLoading(false);
    };

    let subscription;

    if (supabase) {
      const result = supabase.auth.onAuthStateChange((event, session) => {
        if (!mounted) return;

        if (session?.user) {
          restoreProfile(session.user.email || '');
        } else if (event === 'SIGNED_OUT') {
          setCharacter(false);
          setCharacterConfirmed(false);
          setGender('');
          setName('');
          setDemoUser('');
          localStorage.removeItem(PROFILE_KEY);
        }
      });

      subscription = result.data.subscription;
    }

    initialize();

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  const choosePage = (p) => {
    setPage(p);
    setSelectedWorld('');
    setMobileOpen(false);
  };

  const openWorld = (worldName) => {
    setSelectedWorld(worldName);
  };

  const login = async () => {
    if (!email || !password) {
      setNotice('Please enter your email and password.');
      return;
    }

    if (!supabase) {
      setNotice('Supabase is not connected. Please configure your environment variables.');
      return;
    }

    setNotice('Logging in...');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setNotice(error.message);
      return;
    }

    const saved = readSavedProfile();

    setDemoUser(data.user?.email?.split('@')[0] || 'Bestie');
    setCharacter(true);

    if (saved && !saved.isGuest) {
      setGender(saved.gender || '');
      setName(saved.name || '');
      setCharacterConfirmed(Boolean(saved.characterConfirmed));
    } else {
      setGender('');
      setName('');
      setCharacterConfirmed(false);
    }

    setPage('Lobby');
    setNotice('Login successful! Welcome back.');
  };

  const register = async () => {
    if (!email || !password) {
      setNotice('Enter email and password first.');
      return;
    }

    if (!supabase) {
      setNotice('Connect Supabase before creating a real account.');
      return;
    }

    if (password.length < 6) {
      setNotice('Password must be at least 6 characters.');
      return;
    }

    setNotice('Creating account...');

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      setNotice(error.message);
      return;
    }

    if (data.session) {
      setDemoUser(email.split('@')[0]);
      setCharacter(true);
      setCharacterConfirmed(false);
      setGender('');
      setName('');
      setNotice('Account created successfully!');
    } else {
      setNotice('Registration submitted. Check your email to confirm your account.');
    }
  };

  const guestPreview = () => {
    const guestProfile = {
      isGuest: true,
      demoUser: 'Guest Bestie',
      gender: '',
      name: '',
      characterConfirmed: false
    };

    saveProfile(guestProfile);

    setDemoUser('Guest Bestie');
    setNotice('Welcome to your universe ✦');
    setCharacter(true);
    setCharacterConfirmed(false);
    setGender('');
    setName('');
  };

  const confirmCharacter = () => {
    if (!gender || !name.trim()) {
      setNotice('Select a character and enter a name.');
      return;
    }

    const finalName = name.trim();

    const profile = {
      isGuest: !supabase || !demoUser || demoUser === 'Guest Bestie',
      demoUser: demoUser || 'Guest Bestie',
      gender,
      name: finalName,
      characterConfirmed: true
    };

    saveProfile(profile);

    setName(finalName);
    setNotice(`Welcome, ${finalName}!`);
    setCharacterConfirmed(true);
    setPage('Lobby');
  };

  const signOut = async () => {
    if (supabase) {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setNotice(error.message);
        return;
      }
    }

    localStorage.removeItem(PROFILE_KEY);

    setCharacter(false);
    setCharacterConfirmed(false);
    setGender('');
    setName('');
    setDemoUser('');
    setPage('Lobby');
    setSelectedWorld('');
    setMobileOpen(false);
    setEmail('');
    setPassword('');
    setNotice('You have signed out successfully.');
  };

  if (authLoading) {
    return (
      <main className="auth-screen">
        <div className="auth-glow" />
        <div className="auth-card">
          <div className="brand-mark"><Sparkles size={19} /></div>
          <h1>BESTIE<span>VERSE</span></h1>
          <p className="muted">Restoring your magical universe...</p>
        </div>
      </main>
    );
  }

  if (!character) {
    return (
      <main className="auth-screen">
        <div className="auth-glow" />
        <div className="auth-card">
          <div className="brand-mark"><Sparkles size={19} /></div>
          <p className="eyebrow">A LITTLE UNIVERSE, MADE FOR MY FAVOURITE HUMAN</p>
          <h1>BESTIE<span>VERSE</span></h1>
          <p className="muted">Your adventure begins with a little magic.</p>

          <div className="auth-fields">
            <label>
              Email
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
              />
            </label>

            <label>
              Password
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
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

          <div className="divider"><span>OR PREVIEW THE WORLD</span></div>

          <button className="ghost full" onClick={guestPreview}>
            Continue as guest
          </button>

          <p className="tiny">{notice}</p>
        </div>
      </main>
    );
  }

  if (!characterConfirmed) {
    return (
      <main className="auth-screen">
        <div className="auth-glow" />
        <div className="auth-card character-card">
          <div className="brand-mark"><Sparkles size={19} /></div>
          <p className="eyebrow">YOUR AVATAR, YOUR CHOICE</p>
          <h2>Choose your character</h2>
          <p className="muted">Select your avatar and give it a name.</p>

          <div className="gender-grid">
            {['Girl', 'Boy', 'Custom'].map(g => (
              <button
                type="button"
                key={g}
                className="gender-option"
                aria-pressed={gender === g}
                onClick={() => setGender(g)}
                style={{
                  borderColor: gender === g ? '#d9b6ff' : undefined,
                  background: gender === g ? '#d5b2ff20' : undefined
                }}
              >
                <div className={`avatar ${
                  g === 'Girl' ? 'avatar-girl' :
                  g === 'Boy' ? 'avatar-boy' : 'avatar-custom'
                }`}>
                  {g === 'Girl' ? '♀' : g === 'Boy' ? '♂' : '✦'}
                </div>
                <b>{g}</b>
                <small>Fantasy avatar</small>
              </button>
            ))}
          </div>

          <label className="name-label">
            Character name
            <input
              value={name}
              onChange={e => setName(e.target.value)}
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

          <p className="tiny">{notice}</p>
          <p className="tiny">
            This first build uses preview avatars. Full 3D avatar customization
            is planned for later phases.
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

  const pageContent = () => {
    if (page === 'Lobby') {
      return (
        <Lobby
          name={name || demoUser || 'Bestie'}
          gender={gender || 'Custom'}
          onNavigate={choosePage}
        />
      );
    }

    if (page === 'Worlds' && selectedWorld) {
      if (selectedWorld === 'Friendship Kingdom') {
        return (
          <>
            <button className="secondary" onClick={() => setSelectedWorld('')}>
              <ArrowLeft size={17} /> Back to Worlds
            </button>

            <Header
              eyebrow="WELCOME TO YOUR KINGDOM"
              title="Friendship Kingdom"
              desc="Your magical home among the floating islands."
            />

            <section className="world-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">EXPLORE THE KINGDOM</p>
                  <h3>Floating Island & Castle</h3>
                </div>
                <span className="live-pill"><i /> 3D PREVIEW</span>
              </div>

              <WorldCanvas />

              <div className="world-caption">
                <span>Castle · Floating island · Clouds · Character</span>
              </div>
            </section>
          </>
        );
      }

      const world = worlds.find(w => w[0] === selectedWorld);

      return (
        <>
          <button className="secondary" onClick={() => setSelectedWorld('')}>
            <ArrowLeft size={17} /> Back to Worlds
          </button>

          <Header
            eyebrow="WORLD PREVIEW"
            title={selectedWorld}
            desc={world?.[1] || 'Discover a new adventure.'}
          />

          <div className="feature-card">
            <div className="big-emoji">{world?.[2] || '✨'}</div>
            <div>
              <h3>{selectedWorld}</h3>
              <p>
                This world is planned for a future development phase.
                Friendship Kingdom is the first 3D world being built.
              </p>
              <span className="coming">COMING SOON</span>
            </div>
          </div>
        </>
      );
    }

    if (page === 'Home') {
      return (
        <>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow"><Sparkles size={14} /> YOUR MAGICAL UNIVERSE</p>
              <h2>Welcome home,<br /><em>{name || demoUser || 'Bestie'}.</em></h2>
              <p>Explore new places, meet friends and make memories across your own little universe.</p>
              <button className="primary" onClick={() => choosePage('Worlds')}>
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
              <span className="live-pill"><i /> 3D PREVIEW</span>
            </div>
            <WorldCanvas />
            <div className="world-caption">
              <span>Floating island · Castle · Moving clouds</span>
              <button
                className="text-button"
                onClick={() => {
                  setPage('Worlds');
                  setSelectedWorld('Friendship Kingdom');
                }}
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
              <button className="quick-card" key={t} onClick={() => choosePage(t)}>
                <I /><b>{t}</b><small>{d}</small>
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
            {worlds.map(world => (
              <button
                type="button"
                className="world-tile"
                key={world[0]}
                onClick={() => openWorld(world[0])}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'inherit',
                  font: 'inherit'
                }}
              >
                <div className="tile-art">{world[2]}</div>
                <h3>{world[0]}</h3>
                <p>{world[1]}</p>
                <span className="coming">
                  {world[0] === 'Friendship Kingdom' ? 'ENTER WORLD' : 'WORLD PREVIEW'}
                </span>
              </button>
            ))}
          </div>
        </>
      );
    }

    if (page === 'Games') {
      const games = [
        'Heart Catcher', 'Memory Match', 'Quiz Battle', 'Treasure Hunt',
        'Obstacle Race', 'Hide & Seek', 'Musical Chairs', 'Photo Puzzle',
        'Go-Kart Racing', 'Dance Battle', 'Cooking Challenge', 'Kingdom War'
      ];

      return (
        <>
          <Header
            eyebrow="PLAY TOGETHER"
            title="Game library"
            desc="Mini-games and adventures planned for your universe."
          />
          <div className="tile-grid">
            {games.map((g, i) => (
              <article className="list-tile" key={g}>
                <div className="mini-icon">
                  {['💗','🧩','❔','💎','🏃','🙈','🎵','📸','🏎️','💃','🍰','⚔️'][i]}
                </div>
                <div>
                  <b>{g}</b>
                  <small>{i === 11 ? 'Cooperative fantasy mode' : 'Game concept / next development phase'}</small>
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
              <p>Bedroom, living room, kitchen and garden. Furniture placement, decorations, house upgrades and friend visits are planned for later phases.</p>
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
              ['Central Fountain','⛲'],['Café & Restaurant','☕'],
              ['Dance Stage','🎶'],['Event Arena','🎪'],
              ['Photo Spot','📸'],['Portal Station','🌀'],
              ['Friendship Garden','🌸'],['Leaderboard Tower','🏆']
            ].map(x => (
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
              <p>Friend codes, requests, online status, private messages, party invites, blocking and reporting require Supabase database and multiplayer services. They are not live in this frontend preview yet.</p>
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
            <div className="quick-card"><b>🟤 Bronze Coins</b><small>Common rewards</small></div>
            <div className="quick-card"><b>🟡 Gold Coins</b><small>In-game currency</small></div>
            <div className="quick-card"><b>💎 Magic Gems</b><small>Rare rewards</small></div>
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
              <p>Event calendar, birthday celebrations, community challenges and seasonal rewards will be connected in a later phase.</p>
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
              <p>Global rankings need real player profiles and server-validated game stats.</p>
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
            {['Baby Dragon','Cloud Bunny','Star Fox','Moon Cat'].map((p, i) => (
              <article className="world-tile" key={p}>
                <div className="tile-art">{['🐉','🐰','🦊','🐈'][i]}</div>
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
              <p>World editor, publishing, permissions, moderation and creator marketplace are planned for later development.</p>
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
            <div className={`avatar ${
              gender === 'Girl' ? 'avatar-girl' :
              gender === 'Boy' ? 'avatar-boy' : 'avatar-custom'
            }`}>
              {gender === 'Girl' ? '♀' : gender === 'Boy' ? '♂' : '✦'}
            </div>
            <div>
              <h3>{name || demoUser || 'New Bestie'}</h3>
              <p>Character style: {gender} · Friend Code: available after account backend setup.</p>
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
              <p>Owner/Admin permissions must be verified server-side. This screen does not grant admin rights.</p>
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
            <p>Audio, graphics, accessibility and account settings will be expanded in later phases.</p>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="side-brand">
          <div className="brand-mark"><Sparkles size={17} /></div>
          <span>BESTIE<span>VERSE</span></span>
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
                <Icon size={17} />{label}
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
            BESTIEVERSE <span>/</span> {selectedWorld || page}
          </div>

          <div className="top-actions">
            <span className="status-dot" />
            <span>Preview world</span>
            <div className="top-avatar">
              {gender === 'Boy' ? '♂' : gender === 'Girl' ? '♀' : '✦'}
            </div>
          </div>
        </header>

        <div className="content">{pageContent()}</div>

        <footer>
          BESTIEVERSE <span>✦</span> A little universe, made for my favourite human.
        </footer>
      </main>
    </div>
  );
}

export default App;
