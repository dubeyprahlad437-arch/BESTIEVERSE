
import { useState } from 'react';
import {
  Users, MessageCircle, UserPlus, Settings, Gift, Swords,
  Globe2, Gamepad2, Check, Play, Crown, Sparkles, Send,
  Volume2, VolumeX, Shield, Zap
} from 'lucide-react';
import WorldCanvas from './WorldCanvas.jsx';

export default function Lobby({ name = 'Bestie', gender = 'Custom', onNavigate }) {
  const [ready, setReady] = useState(false);
  const [chatText, setChatText] = useState('');
  const [messages, setMessages] = useState([
    { user: 'System', text: 'Welcome to BESTIEVERSE Lobby! ✨' }
  ]);
  const [soundOn, setSoundOn] = useState(false);

  const playerName = name || 'Bestie';

  const sendMessage = (event) => {
    event.preventDefault();
    if (!chatText.trim()) return;
    setMessages((old) => [...old, { user: playerName, text: chatText.trim() }]);
    setChatText('');
  };

  const panel = {
    background: 'rgba(18, 13, 35, 0.82)',
    border: '1px solid rgba(210, 175, 255, 0.22)',
    borderRadius: 18,
    backdropFilter: 'blur(14px)',
    boxShadow: '0 12px 40px rgba(0,0,0,.25)'
  };

  const smallButton = {
    border: '1px solid rgba(218,190,255,.25)',
    background: 'rgba(255,255,255,.08)',
    color: '#f5eaff',
    borderRadius: 12,
    padding: '10px 13px',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    fontWeight: 700
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 70px)',
      margin: -24,
      padding: 18,
      color: '#fff',
      background: 'radial-gradient(ellipse at 50% 20%, #49306e 0%, #1b1534 48%, #100d1e 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        .bv-lobby-grid { display:grid; grid-template-columns:230px minmax(0,1fr) 270px; gap:14px; }
        .bv-lobby-world { position:relative; min-height:480px; overflow:hidden; border-radius:20px; border:1px solid rgba(220,190,255,.25); background:linear-gradient(180deg,#33204e,#17132d); }
        .bv-lobby-world canvas { display:block; width:100%; height:100%; }
        .bv-lobby-actions { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
        .bv-lobby-action { min-height:72px; border-radius:14px; border:1px solid rgba(218,190,255,.2); background:rgba(255,255,255,.07); color:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:7px; font-weight:700; }
        .bv-lobby-action:hover { background:rgba(190,140,255,.2); transform:translateY(-2px); }
        .bv-lobby-ready { border:0; border-radius:14px; padding:14px 24px; color:#160e28; background:linear-gradient(100deg,#f5c6ff,#c6a5ff); font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:9px; }
        .bv-lobby-chat { height:180px; overflow:auto; display:flex; flex-direction:column; gap:8px; padding:10px 0; }
        .bv-lobby-message { padding:8px 10px; border-radius:10px; background:rgba(255,255,255,.07); font-size:12px; overflow-wrap:anywhere; }
        .bv-lobby-input { width:100%; min-width:0; box-sizing:border-box; background:rgba(255,255,255,.08); border:1px solid rgba(218,190,255,.25); border-radius:10px; padding:10px; color:white; outline:none; }
        @media(max-width:1050px) { .bv-lobby-grid { grid-template-columns:190px minmax(0,1fr); } .bv-lobby-right { grid-column:1/-1; } }
        @media(max-width:650px) { .bv-lobby-grid { grid-template-columns:1fr; } .bv-lobby-world { min-height:330px; } .bv-lobby-actions { grid-template-columns:repeat(2,minmax(0,1fr)); } .bv-lobby-left,.bv-lobby-right { grid-column:auto; } }
      `}</style>

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        gap: 12, flexWrap: 'wrap', marginBottom: 16
      }}>
        <div>
          <div style={{ color: '#d9b8ff', fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>
            <Sparkles size={13} style={{ verticalAlign: 'middle' }} /> THE INFINITE WORLD OF FRIENDSHIP
          </div>
          <h1 style={{ margin: '5px 0 0', fontSize: 'clamp(23px,4vw,34px)', letterSpacing: 1 }}>
            BESTIE<span style={{ color: '#d6aaff' }}>VERSE</span>
          </h1>
          <div style={{ color: '#c9b8df', fontSize: 12 }}>Multiplayer Lobby · Friendship Kingdom</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ ...smallButton, cursor: 'default' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#70edb0' }} />
            Lobby Preview
          </span>
          <button style={smallButton} onClick={() => setSoundOn(!soundOn)} title="Sound toggle">
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
          <button style={smallButton} onClick={() => onNavigate?.('Settings')}>
            <Settings size={17} />
          </button>
        </div>
      </div>

      <div className="bv-lobby-grid">
        {/* LEFT: PLAYER PROFILE */}
        <aside className="bv-lobby-left" style={{ ...panel, padding: 15 }}>
          <div style={{ textAlign: 'center', padding: '10px 0 16px' }}>
            <div style={{
              width: 76, height: 76, borderRadius: '50%', margin: '0 auto 10px',
              display: 'grid', placeItems: 'center', fontSize: 34,
              background: 'linear-gradient(135deg,#e8bdff,#7861b8)',
              border: '3px solid #e4c7ff', boxShadow: '0 0 25px #bd8cff66'
            }}>
              {gender === 'Boy' ? '♂️' : gender === 'Girl' ? '♀️' : '✨'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 900 }}>{playerName}</div>
            <div style={{ color: '#cbb4e8', fontSize: 11, marginTop: 4 }}> <Crown size={12} style={{ verticalAlign: 'middle' }} /> Explorer · Level 1</div>
          </div>

          <div style={{ ...panel, padding: 12, background: 'rgba(255,255,255,.045)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <b><Zap size={13} style={{ verticalAlign: 'middle', color: '#e6c1ff' }} /> XP Progress</b>
              <span>0 / 100</span>
            </div>
            <div style={{ height: 7, borderRadius: 20, background: '#ffffff20', marginTop: 9 }}>
              <div style={{ width: '5%', height: '100%', borderRadius: 20, background: '#d4a7ff' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 12 }}>
              <span>🟤 0 Coins</span><span>💎 0 Gems</span>
            </div>
          </div>

          <h4 style={{ margin: '20px 0 10px', color: '#e4caff' }}>PLAYER MENU</h4>
          {[
            [Users, 'Friends', 'Friends'],
            [UserPlus, 'Invite Friends', 'Friends'],
            [Gift, 'Rewards', 'Rewards'],
            [Shield, 'My Profile', 'Profile']
          ].map(([Icon, label, page]) => (
            <button key={label} onClick={() => onNavigate?.(page)} style={{
              ...smallButton, width: '100%', marginBottom: 8, justifyContent: 'flex-start'
            }}>
              <Icon size={17} /> {label}
            </button>
          ))}
        </aside>

        {/* CENTER: 3D WORLD */}
        <section style={{ minWidth: 0 }}>
          <div className="bv-lobby-world">
            <div style={{
              position: 'absolute', zIndex: 2, top: 14, left: 15,
              padding: '8px 12px', borderRadius: 12,
              background: 'rgba(15,10,28,.65)', border: '1px solid #ffffff25'
            }}>
              <div style={{ fontSize: 10, color: '#d8b8ff', letterSpacing: 2 }}>WELCOME BACK</div>
              <b style={{ fontSize: 17 }}>{playerName} ✨</b>
            </div>
            <div style={{ position: 'absolute', zIndex: 2, top: 14, right: 14 }}>
              <span style={{
                padding: '7px 10px', borderRadius: 20, fontSize: 10,
                background: '#1e8b65aa', border: '1px solid #73e9bd66'
              }}>✦ 3D WORLD PREVIEW</span>
            </div>
            <div style={{ position: 'absolute', inset: 0 }}>
              <WorldCanvas />
            </div>
            <div style={{
              position: 'absolute', zIndex: 2, bottom: 14, left: 14, right: 14,
              textAlign: 'center', padding: 12, borderRadius: 14,
              background: 'rgba(15,10,28,.72)', backdropFilter: 'blur(8px)'
            }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: '#d8b8ff' }}>YOUR ADVENTURE STARTS HERE</div>
              <div style={{ fontSize: 19, fontWeight: 900, marginTop: 4 }}>🏰 Friendship Kingdom</div>
              <div style={{ color: '#d4c5e8', fontSize: 11 }}>Explore · Meet friends · Create memories</div>
            </div>
          </div>

          <div className="bv-lobby-actions" style={{ marginTop: 12 }}>
            <button className="bv-lobby-action" onClick={() => onNavigate?.('Worlds')}>
              <Globe2 size={21} color="#d8b2ff" /> World Selection
            </button>
            <button className="bv-lobby-action" onClick={() => onNavigate?.('Games')}>
              <Gamepad2 size={21} color="#d8b2ff" /> Game Modes
            </button>
            <button className="bv-lobby-action" onClick={() => onNavigate?.('Friends')}>
              <Users size={21} color="#d8b2ff" /> Friends & Party
            </button>
          </div>

          <div style={{ ...panel, padding: 14, marginTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div style={{ color: '#d8b8ff', fontSize: 10, letterSpacing: 2 }}>PARTY STATUS</div>
                <b style={{ fontSize: 16 }}>Ready for adventure?</b>
              </div>
              <button className="bv-lobby-ready" onClick={() => setReady(!ready)}>
                {ready ? <Check size={18} /> : <Play size={18} />}
                {ready ? 'READY' : 'I AM READY'}
              </button>
            </div>
            <div style={{ color: '#bca9d2', fontSize: 11, marginTop: 9 }}>
              {ready ? 'You are marked ready in this lobby preview.' : 'Mark yourself ready before starting an adventure.'}
            </div>
          </div>
        </section>

        {/* RIGHT: FRIENDS AND CHAT */}
        <aside className="bv-lobby-right" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ ...panel, padding: 15 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <b><Users size={16} style={{ verticalAlign: 'middle' }} /> FRIENDS</b>
              <span style={{ fontSize: 10, color: '#bca9d2' }}>Preview</span>
            </div>
            {[
              ['🌸', 'Bestie One', 'Offline'],
              ['🦊', 'Dream Player', 'Offline'],
              ['🐉', 'Magic Friend', 'Offline']
            ].map(([emoji, friend, status]) => (
              <div key={friend} style={{
                display: 'flex', alignItems: 'center', gap: 9, marginTop: 13,
                padding: 9, borderRadius: 12, background: 'rgba(255,255,255,.05)'
              }}>
                <span style={{ fontSize: 23 }}>{emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ display: 'block', fontSize: 12 }}>{friend}</b>
                  <small style={{ color: '#bca9d2', fontSize: 10 }}>{status}</small>
                </div>
                <button title="Open friends" onClick={() => onNavigate?.('Friends')} style={{
                  border: 0, background: 'transparent', color: '#d9b6ff', cursor: 'pointer'
                }}><UserPlus size={17} /></button>
              </div>
            ))}
            <button onClick={() => onNavigate?.('Friends')} style={{ ...smallButton, width: '100%', justifyContent: 'center', marginTop: 12 }}>
              <UserPlus size={15} /> Find Friends
            </button>
          </div>

          <div style={{ ...panel, padding: 15 }}>
            <b><MessageCircle size={16} style={{ verticalAlign: 'middle' }} /> LOBBY CHAT</b>
            <div className="bv-lobby-chat">
              {messages.map((message, index) => (
                <div className="bv-lobby-message" key={index}>
                  <b style={{ color: '#d8b8ff' }}>{message.user}: </b>{message.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} style={{ display: 'flex', gap: 7 }}>
              <input
                className="bv-lobby-input"
                value={chatText}
                onChange={(event) => setChatText(event.target.value)}
                placeholder="Say something..."
                maxLength={120}
              />
              <button type="submit" title="Send message" style={{
                border: 0, borderRadius: 10, padding: '0 12px',
                background: '#c99aff', color: '#1b1030', cursor: 'pointer'
              }}><Send size={17} /></button>
            </form>
            <div style={{ fontSize: 10, color: '#a995c2', marginTop: 8 }}>
              Local preview chat · Multiplayer chat will connect to the server later.
            </div>
          </div>

          <button onClick={() => onNavigate?.('Events')} style={{ ...panel, padding: 14, color: '#fff', textAlign: 'left', cursor: 'pointer' }}>
            <div style={{ color: '#d8b8ff', fontSize: 10, letterSpacing: 2 }}>UPCOMING</div>
            <b style={{ display: 'block', marginTop: 5 }}><Sparkles size={15} style={{ verticalAlign: 'middle' }} /> Kingdom Events</b>
            <small style={{ color: '#c4b3d8' }}>Discover upcoming adventures</small>
          </button>
        </aside>
      </div>

      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        gap: 7, color: '#9f8db8', fontSize: 10, marginTop: 18, textAlign: 'center'
      }}>
        <Crown size={13} /> BESTIEVERSE · PLAY · EXPLORE · TOGETHER
      </div>
    </div>
  );
}
