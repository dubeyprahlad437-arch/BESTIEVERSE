
import { useState } from 'react';
import {
  Settings, Bell, Mail, Plus, Coins, Gem, Crown, Star,
  Gift, Users, UserPlus, Trophy, CalendarDays, Shield,
  ShoppingBag, WandSparkles, PawPrint, Shirt, Globe2,
  Gamepad2, Play, Volume2, VolumeX, MessageCircle,
  Send, X, ChevronDown, Zap, Menu, UserRound, Sparkles
} from 'lucide-react';
import WorldCanvas from './WorldCanvas.jsx';

export default function Lobby({ name = 'Bestie', gender = 'Custom', onNavigate }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [chatText, setChatText] = useState('');
  const [messages, setMessages] = useState([
    { user: 'SYSTEM', text: 'Welcome to Friendship Kingdom!' }
  ]);

  const player = name || 'Bestie';

  const navigate = (page) => {
    onNavigate?.(page);
    setMenuOpen(false);
    setSettingsOpen(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    setMessages(old => [...old, { user: player, text: chatText.trim() }]);
    setChatText('');
  };

  const leftItems = [
    [CalendarDays, 'EVENTS', 'Events'],
    [Gift, 'REWARDS', 'Rewards'],
    [Trophy, 'RANKING', 'Leaderboard'],
    [Users, 'FRIENDS', 'Friends'],
    [UserPlus, 'INVITE', 'Friends'],
    [Mail, 'MAIL', 'Rewards']
  ];

  const rightItems = [
    [UserRound, 'CHARACTER', 'Profile'],
    [Shirt, 'WARDROBE', 'Profile'],
    [PawPrint, 'PETS', 'Pets'],
    [WandSparkles, 'MAGIC', 'Magic'],
    [ShoppingBag, 'INVENTORY', 'Rewards'],
    [Globe2, 'WORLDS', 'Worlds']
  ];

  const css = `
    * { box-sizing: border-box; }
    .bv-pro {
      position: fixed;
      inset: 0;
      z-index: 9999;
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      overflow: hidden;
      background: #07101d;
      color: white;
      font-family: Arial, sans-serif;
      isolation: isolate;
    }
    .bv-pro button { font: inherit; color: inherit; }
    .bv-pro-world {
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
    }
    .bv-pro-world > div,
    .bv-pro-world canvas {
      width: 100% !important;
      height: 100% !important;
    }
    .bv-pro-shade {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        linear-gradient(180deg,rgba(3,9,20,.78),transparent 24%,transparent 65%,rgba(3,8,18,.88)),
        linear-gradient(90deg,rgba(3,8,18,.56),transparent 34%,transparent 68%,rgba(3,8,18,.48));
    }
    .bv-pro-top {
      position: absolute;
      z-index: 5;
      top: 16px;
      left: 18px;
      right: 18px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }
    .bv-pro-profile {
      display: flex;
      align-items: center;
      gap: 11px;
      min-width: 210px;
      padding: 9px 15px 9px 9px;
      background: linear-gradient(120deg,rgba(20,34,53,.96),rgba(9,17,31,.82));
      border: 1px solid rgba(227,197,139,.65);
      border-radius: 12px;
      box-shadow: 0 5px 25px #0008;
    }
    .bv-pro-avatar {
      width: 54px;
      height: 54px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      border-radius: 10px;
      background: linear-gradient(140deg,#d9c18d,#77619b);
      border: 2px solid #f3d9a1;
      font-size: 27px;
    }
    .bv-pro-player-name { font-size: 15px; font-weight: 900; }
    .bv-pro-level { font-size: 10px; color: #f3d69a; margin-top: 5px; }
    .bv-pro-xp {
      height: 5px;
      width: 115px;
      border-radius: 10px;
      margin-top: 7px;
      background: #ffffff30;
      overflow: hidden;
    }
    .bv-pro-xp > div { width: 8%; height: 100%; background: #f1d18d; }
    .bv-pro-currencies {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
    }
    .bv-pro-currency {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 115px;
      padding: 11px 12px;
      border: 1px solid #e9c98b88;
      border-radius: 9px;
      background: rgba(10,18,31,.91);
      box-shadow: 0 5px 20px #0007;
      font-size: 12px;
      font-weight: 900;
    }
    .bv-pro-add {
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      margin-left: auto;
      border: 0;
      border-radius: 6px;
      background: #d8b978;
      color: #182030 !important;
    }
    .bv-pro-top-tools { display: flex; gap: 7px; }
    .bv-pro-tool {
      width: 43px;
      height: 43px;
      display: grid;
      place-items: center;
      border: 1px solid #d9c18c77;
      border-radius: 9px;
      background: rgba(10,18,31,.91);
      cursor: pointer;
    }
    .bv-pro-tool:hover,.bv-pro-nav:hover {
      background: rgba(150,116,67,.72);
      border-color: #ffe0a0;
    }
    .bv-pro-brand {
      position: absolute;
      z-index: 2;
      top: 94px;
      left: 50%;
      transform: translateX(-50%);
      font-size: clamp(18px,2.5vw,29px);
      font-weight: 1000;
      letter-spacing: 5px;
      color: #ffe5b3;
      text-shadow: 0 3px 18px #000,0 0 24px #e4b76877;
      white-space: nowrap;
      pointer-events: none;
    }
    .bv-pro-brand small {
      display: block;
      text-align: center;
      font-size: 8px;
      letter-spacing: 4px;
      color: #e4e8ed;
      margin-top: 5px;
    }
    .bv-pro-side {
      position: absolute;
      z-index: 4;
      top: 50%;
      transform: translateY(-48%);
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 106px;
    }
    .bv-pro-left { left: 17px; }
    .bv-pro-right { right: 17px; }
    .bv-pro-nav {
      min-height: 62px;
      padding: 7px 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      border: 1px solid rgba(230,202,151,.48);
      border-radius: 9px;
      background: linear-gradient(135deg,rgba(20,32,48,.94),rgba(8,14,25,.87));
      box-shadow: 0 5px 16px #0006;
      cursor: pointer;
      transition: .18s;
    }
    .bv-pro-nav svg { color: #f2d39c; }
    .bv-pro-nav span {
      font-size: 9px;
      font-weight: 900;
      letter-spacing: .7px;
    }
    .bv-pro-bottom {
      position: absolute;
      z-index: 4;
      bottom: 17px;
      left: 50%;
      transform: translateX(-50%);
      width: min(520px,calc(100% - 250px));
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .bv-pro-location {
      font-size: 12px;
      letter-spacing: 3px;
      font-weight: 900;
      color: #ffe7ba;
      text-shadow: 0 2px 10px #000;
    }
    .bv-pro-play-row { display: flex; justify-content: center; gap: 10px; }
    .bv-pro-play {
      min-width: 190px;
      padding: 15px 30px;
      border: 1px solid #fff0c5;
      border-radius: 8px;
      background: linear-gradient(115deg,#f8e3ad,#bd8a42);
      color: #1d1720 !important;
      font-weight: 1000;
      font-size: 19px;
      letter-spacing: 2px;
      cursor: pointer;
      box-shadow: 0 0 26px #e9bd7066,0 5px 15px #0008;
    }
    .bv-pro-play:hover { filter: brightness(1.15); transform: translateY(-2px); }
    .bv-pro-mode {
      padding: 13px 17px;
      border: 1px solid #e7c99088;
      border-radius: 8px;
      background: rgba(10,18,31,.92);
      font-size: 11px;
      font-weight: 900;
      cursor: pointer;
    }
    .bv-pro-bottom-links {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      padding: 9px 18px;
      border: 1px solid #e7c99055;
      border-radius: 8px;
      background: rgba(8,15,26,.85);
      font-size: 10px;
      letter-spacing: 1px;
    }
    .bv-pro-bottom-links button {
      border: 0;
      background: none;
      cursor: pointer;
      color: #f5dfb5;
      font-weight: 800;
    }
    .bv-pro-bottom-links button:hover { color: white; }
    .bv-pro-chat,.bv-pro-settings {
      position: absolute;
      z-index: 10;
      right: 18px;
      top: 78px;
      width: min(330px,calc(100vw - 30px));
      padding: 16px;
      border: 1px solid #e6c98f88;
      border-radius: 12px;
      background: rgba(9,17,30,.97);
      box-shadow: 0 15px 55px #000b;
    }
    .bv-pro-chat-list { height: 145px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding: 12px 0; }
    .bv-pro-message { background: #ffffff12; border-radius: 7px; padding: 8px; font-size: 12px; overflow-wrap: anywhere; }
    .bv-pro-input { width: 100%; min-width: 0; padding: 11px; border: 1px solid #ffffff33; border-radius: 7px; background: #ffffff12; color: white; }
    .bv-pro-settings button {
      display: flex;
      align-items: center;
      gap: 9px;
      width: 100%;
      padding: 12px;
      margin-top: 8px;
      border: 1px solid #ffffff22;
      border-radius: 7px;
      background: #ffffff0c;
      cursor: pointer;
      text-align: left;
    }
    .bv-pro-mobile { display: none; }
    @media(max-width:900px) {
      .bv-pro-side { width: 78px; gap: 6px; }
      .bv-pro-nav { min-height: 55px; }
      .bv-pro-nav span { font-size: 8px; }
      .bv-pro-left { left: 8px; }
      .bv-pro-right { right: 8px; }
      .bv-pro-bottom { width: min(450px,calc(100% - 190px)); }
      .bv-pro-profile { min-width: 170px; }
      .bv-pro-currency { min-width: 90px; padding: 9px; }
    }
    @media(max-width:620px) {
      .bv-pro-top { top: 7px; left: 7px; right: 7px; align-items: flex-start; }
      .bv-pro-profile { min-width: 0; padding: 6px; gap: 6px; }
      .bv-pro-avatar { width: 39px; height: 39px; font-size: 20px; }
      .bv-pro-player-name { font-size: 11px; }
      .bv-pro-level { font-size: 8px; }
      .bv-pro-xp { width: 75px; }
      .bv-pro-currencies { gap: 4px; }
      .bv-pro-currency { min-width: 0; padding: 7px; gap: 4px; font-size: 9px; }
      .bv-pro-add { width: 17px; height: 17px; }
      .bv-pro-top-tools { gap: 4px; }
      .bv-pro-tool { width: 32px; height: 34px; }
      .bv-pro-tool svg { width: 15px; }
      .bv-pro-brand { top: 67px; font-size: 17px; }
      .bv-pro-side { top: 49%; width: 53px; gap: 6px; }
      .bv-pro-left { left: 5px; }
      .bv-pro-right { right: 5px; }
      .bv-pro-nav { min-height: 49px; padding: 4px 2px; gap: 3px; border-radius: 7px; }
      .bv-pro-nav svg { width: 17px; height: 17px; }
      .bv-pro-nav span { font-size: 6.5px; letter-spacing: 0; }
      .bv-pro-bottom { bottom: 8px; width: calc(100% - 118px); gap: 7px; }
      .bv-pro-location { font-size: 8px; letter-spacing: 1px; text-align: center; }
      .bv-pro-play-row { gap: 5px; width: 100%; }
      .bv-pro-play { min-width: 0; flex: 1; padding: 12px 5px; font-size: 14px; }
      .bv-pro-mode { padding: 9px 7px; font-size: 8px; }
      .bv-pro-bottom-links { gap: 8px; padding: 7px; font-size: 7px; }
      .bv-pro-bottom-links svg { width: 13px; }
      .bv-pro-mobile { display: grid; }
      .bv-pro-settings,.bv-pro-chat { top: 57px; right: 7px; }
    }
    @media(max-height:540px) {
      .bv-pro-side { gap: 3px; }
      .bv-pro-nav { min-height: 43px; }
      .bv-pro-bottom { bottom: 5px; gap: 4px; }
      .bv-pro-play { padding: 9px 20px; }
      .bv-pro-brand { top: 72px; }
    }
  `;

  return (
    <main className="bv-pro">
      <style>{css}</style>

      <div className="bv-pro-world">
        <WorldCanvas />
      </div>
      <div className="bv-pro-shade" />

      <header className="bv-pro-top">
        <div className="bv-pro-profile">
          <div className="bv-pro-avatar">
            {gender === 'Boy' ? '🧑' : gender === 'Girl' ? '👩' : '✦'}
          </div>
          <div>
            <div className="bv-pro-player-name">{player}</div>
            <div className="bv-pro-level"><Crown size={11} style={{verticalAlign:'middle'}}/> LEVEL 1 · EXPLORER</div>
            <div className="bv-pro-xp"><div /></div>
          </div>
        </div>

        <div className="bv-pro-currencies">
          <div className="bv-pro-currency">
            <Coins size={19} color="#e7bd68"/> 0
            <button className="bv-pro-add" title="Get coins"><Plus size={14}/></button>
          </div>
          <div className="bv-pro-currency">
            <Gem size={19} color="#85dfff"/> 0
            <button className="bv-pro-add" title="Get gems"><Plus size={14}/></button>
          </div>
        </div>

        <div className="bv-pro-top-tools">
          <button className="bv-pro-tool" title="Notifications" onClick={() => navigate('Events')}><Bell size={19}/></button>
          <button className="bv-pro-tool" title="Mail" onClick={() => navigate('Rewards')}><Mail size={19}/></button>
          <button className="bv-pro-tool" title="Sound" onClick={() => setSound(!sound)}>{sound ? <Volume2 size={19}/> : <VolumeX size={19}/>}</button>
          <button className="bv-pro-tool" title="Settings" onClick={() => setSettingsOpen(!settingsOpen)}><Settings size={19}/></button>
        </div>
      </header>

      <div className="bv-pro-brand">
        BESTIEVERSE
        <small>THE FRIENDSHIP KINGDOM</small>
      </div>

      <aside className="bv-pro-side bv-pro-left">
        {leftItems.map(([Icon,label,page]) => (
          <button className="bv-pro-nav" key={label} onClick={() => navigate(page)}>
            <Icon size={22}/><span>{label}</span>
          </button>
        ))}
      </aside>

      <aside className="bv-pro-side bv-pro-right">
        {rightItems.map(([Icon,label,page]) => (
          <button className="bv-pro-nav" key={label} onClick={() => navigate(page)}>
            <Icon size={22}/><span>{label}</span>
          </button>
        ))}
      </aside>

      <section className="bv-pro-bottom">
        <div className="bv-pro-location">✦ FRIENDSHIP KINGDOM ✦</div>
        <div className="bv-pro-play-row">
          <button className="bv-pro-mode" onClick={() => navigate('Worlds')}>WORLD SELECT <ChevronDown size={13}/></button>
          <button className="bv-pro-play" onClick={() => navigate('Worlds')}><Play size={18} fill="currentColor"/> PLAY</button>
          <button className="bv-pro-mode" onClick={() => navigate('Friends')}>PARTY <Users size={13}/></button>
        </div>
        <div className="bv-pro-bottom-links">
          <button onClick={() => navigate('Games')}><Gamepad2 size={15}/> GAMES</button>
          <button onClick={() => navigate('Friends')}><Users size={15}/> SOCIAL</button>
          <button onClick={() => setChatOpen(!chatOpen)}><MessageCircle size={15}/> CHAT</button>
        </div>
      </section>

      <button
        className="bv-pro-tool bv-pro-mobile"
        style={{position:'absolute',zIndex:6,bottom:125,right:7}}
        onClick={() => setMenuOpen(!menuOpen)}
        title="Quick menu"
      ><Menu size={19}/></button>

      {menuOpen && (
        <div className="bv-pro-settings">
          <b>QUICK MENU</b>
          {rightItems.map(([Icon,label,page]) => (
            <button key={label} onClick={() => navigate(page)}><Icon size={17}/>{label}</button>
          ))}
        </div>
      )}

      {settingsOpen && (
        <div className="bv-pro-settings">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <b><Settings size={17}/> GAME SETTINGS</b>
            <button style={{width:'auto',margin:0}} onClick={() => setSettingsOpen(false)}><X size={16}/></button>
          </div>
          <button onClick={() => setSound(!sound)}>{sound ? <Volume2/> : <VolumeX/>} Sound: {sound ? 'ON' : 'OFF'}</button>
          <button onClick={() => navigate('Settings')}><Settings/> Graphics & controls</button>
          <button onClick={() => navigate('Profile')}><UserRound/> Player profile</button>
          <button onClick={() => navigate('Friends')}><Shield/> Account & safety</button>
        </div>
      )}

      {chatOpen && (
        <div className="bv-pro-chat">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <b><MessageCircle size={16}/> KINGDOM CHAT</b>
            <button className="bv-pro-tool" style={{width:30,height:30}} onClick={() => setChatOpen(false)}><X size={15}/></button>
          </div>
          <div className="bv-pro-chat-list">
            {messages.map((m,i) => (
              <div className="bv-pro-message" key={i}><b>{m.user}: </b>{m.text}</div>
            ))}
          </div>
          <form onSubmit={sendMessage} style={{display:'flex',gap:6}}>
            <input className="bv-pro-input" value={chatText} onChange={e => setChatText(e.target.value)} placeholder="Write a message..." maxLength={120}/>
            <button className="bv-pro-tool" type="submit"><Send size={16}/></button>
          </form>
          <small style={{color:'#b9c7d7'}}>Local preview chat · Multiplayer chat not connected yet</small>
        </div>
      )}
    </main>
  );
}
