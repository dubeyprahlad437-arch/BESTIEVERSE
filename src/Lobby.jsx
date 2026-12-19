
import { useState } from 'react';
import {
  Users, MessageCircle, UserPlus, Settings, Gift, Globe2,
  Gamepad2, Check, Play, Crown, Sparkles, Send, Volume2,
  VolumeX, Shield, Zap, X, Swords, Map, WandSparkles
} from 'lucide-react';
import WorldCanvas from './WorldCanvas.jsx';

export default function Lobby({ name = 'Bestie', gender = 'Custom', onNavigate }) {
  const [ready, setReady] = useState(false);
  const [chatText, setChatText] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [messages, setMessages] = useState([
    { user: 'System', text: 'Welcome to Friendship Kingdom! ✨' }
  ]);

  const playerName = name || 'Bestie';

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    setMessages(old => [...old, { user: playerName, text: chatText.trim() }]);
    setChatText('');
  };

  const glass = {
    background: 'rgba(15,19, thirty, .76)'.replace('thirty', '30'),
    backgroundColor: 'rgba(12,17,29,.76)',
    border: '1px solid rgba(255,255,255,.17)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    borderRadius: 16,
    color: '#fff',
    boxShadow: '0 10px 35px rgba(0,0,0,.25)'
  };

  const navButton = {
    border: '1px solid rgba(255,255,255,.17)',
    background: 'rgba(255,255,255,.09)',
    color: '#fff',
    borderRadius: 12,
    padding: '10px 13px',
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    cursor: 'pointer',
    fontWeight: 700,
    width: '100%',
    textAlign: 'left'
  };

  return (
    <main className="bv-world-lobby">
      <style>{`
        .bv-world-lobby {
          position:relative;
          width:calc(100% + 48px);
          min-height:100vh;
          margin:-24px;
          overflow:hidden;
          color:#fff;
          background:#101c27;
          isolation:isolate;
        }
        .bv-world-scene {
          position:absolute;
          inset:0;
          z-index:0;
          overflow:hidden;
          background:linear-gradient(#19364c,#527d78 65%,#263f32);
        }
        .bv-world-scene canvas {
          display:block;
          width:100%;
          height:100%;
        }
        .bv-world-shade {
          position:absolute;
          inset:0;
          z-index:1;
          pointer-events:none;
          background:linear-gradient(180deg,rgba(5,12,22,.48),transparent 30%,transparent 65%,rgba(5,12,22,.66));
        }
        .bv-topbar {
          position:absolute;
          z-index:4;
          top:18px;
          left:22px;
          right:22px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:12px;
          pointer-events:none;
        }
        .bv-topbar > * { pointer-events:auto; }
        .bv-brand {
          font-size:clamp(19px,3vw,27px);
          font-weight:1000;
          letter-spacing:2px;
          text-shadow:0 3px 12px #000;
        }
        .bv-brand span { color:#b8e7ff; }
        .bv-glass {
          background:rgba(9,18,29,.76);
          border:1px solid rgba(255,255,255,.19);
          backdrop-filter:blur(15px);
          -webkit-backdrop-filter:blur(15px);
          border-radius:16px;
          box-shadow:0 10px 35px rgba(0,0,0,.25);
        }
        .bv-left-panel {
          position:absolute;
          z-index:3;
          top:105px;
          left:20px;
          width:220px;
          padding:15px;
        }
        .bv-right-panel {
          position:absolute;
          z-index:3;
          top:105px;
          right:20px;
          width:230px;
          padding:15px;
        }
        .bv-player-avatar {
          width:68px;
          height:68px;
          border-radius:50%;
          display:grid;
          place-items:center;
          margin:0 auto 9px;
          font-size:31px;
          background:linear-gradient(135deg,#d9f4ff,#8c9fe0);
          border:3px solid #e6f5ff;
          box-shadow:0 0 25px #a9dfff66;
        }
        .bv-menu-button {
          border:1px solid rgba(255,255,255,.13);
          background:rgba(255,255,255,.07);
          color:white;
          padding:10px;
          border-radius:11px;
          display:flex;
          gap:9px;
          align-items:center;
          width:100%;
          cursor:pointer;
          font-weight:700;
          margin-top:7px;
          text-align:left;
        }
        .bv-menu-button:hover {
          background:rgba(164,216,255,.19);
        }
        .bv-friend-row {
          display:flex;
          align-items:center;
          gap:9px;
          margin-top:10px;
          padding:9px;
          border-radius:11px;
          background:rgba(255,255,255,.07);
        }
        .bv-bottom-area {
          position:absolute;
          z-index:4;
          bottom:22px;
          left:50%;
          transform:translateX(-50%);
          width:min(620px,calc(100% - 30px));
          text-align:center;
        }
        .bv-bottom-actions {
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:9px;
          margin-top:12px;
        }
        .bv-action {
          min-height:66px;
          border:1px solid rgba(255,255,255,.23);
          border-radius:14px;
          color:#fff;
          background:rgba(9,18,29,.8);
          backdrop-filter:blur(12px);
          cursor:pointer;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:5px;
          font-size:11px;
          font-weight:800;
          transition:.2s;
        }
        .bv-action:hover {
          background:rgba(95,151,191,.65);
          transform:translateY(-3px);
        }
        .bv-play {
          border:1px solid #e5f7ff;
          color:#102331;
          background:linear-gradient(110deg,#e4f8ff,#9ed5ee);
          padding:12px 26px;
          border-radius:13px;
          font-size:15px;
          font-weight:1000;
          cursor:pointer;
          box-shadow:0 5px 24px #a8e4ff55;
        }
        .bv-chat-window {
          position:absolute;
          z-index:7;
          right:20px;
          bottom:105px;
          width:min(320px,calc(100% - 40px));
          padding:14px;
        }
        .bv-chat-messages {
          height:150px;
          overflow:auto;
          display:flex;
          flex-direction:column;
          gap:8px;
          padding:10px 0;
        }
        .bv-chat-message {
          padding:8px;
          background:rgba(255,255,255,.08);
          border-radius:9px;
          font-size:12px;
          overflow-wrap:anywhere;
        }
        .bv-chat-input {
          width:100%;
          min-width:0;
          box-sizing:border-box;
          padding:10px;
          border:1px solid #ffffff35;
          border-radius:9px;
          background:#ffffff12;
          color:white;
          outline:none;
        }
        .bv-chat-input::placeholder { color:#c5d3df; }
        .bv-mobile-menu { display:none; }
        @media(max-width:850px) {
          .bv-left-panel { width:185px; left:12px; }
          .bv-right-panel { width:190px; right:12px; }
        }
        @media(max-width:620px) {
          .bv-world-lobby {
            width:calc(100% + 32px);
            margin:-16px;
            min-height:100vh;
            min-height:100dvh;
          }
          .bv-topbar { top:10px; left:10px; right:10px; }
          .bv-left-panel {
            top:68px;
            left:10px;
            width:auto;
            padding:9px;
          }
          .bv-left-panel .bv-profile-extra { display:none; }
          .bv-player-avatar {
            width:42px;
            height:42px;
            font-size:21px;
            margin-bottom:4px;
          }
          .bv-left-panel .bv-menu-button { display:none; }
          .bv-right-panel { display:none; }
          .bv-bottom-area { bottom:12px; width:calc(100% - 20px); }
          .bv-bottom-actions { gap:6px; }
          .bv-action { min-height:57px; font-size:10px; }
          .bv-play { padding:10px 22px; }
          .bv-chat-window { right:10px; bottom:95px; }
          .bv-mobile-menu { display:flex; }
        }
        @media(max-height:600px) and (max-width:900px) {
          .bv-left-panel { top:65px; }
          .bv-bottom-area { bottom:8px; }
          .bv-action { min-height:48px; }
        }
      `}</style>

      {/* 3D WORLD BACKGROUND */}
      <div className="bv-world-scene">
        <WorldCanvas />
      </div>
      <div className="bv-world-shade" />

      {/* TOP BAR */}
      <header className="bv-topbar">
        <div>
          <div className="bv-brand">BESTIE<span>VERSE</span></div>
          <div style={{fontSize:10,letterSpacing:2,color:'#e0efff',textShadow:'0 2px 8px #000'}}>
            THE FRIENDSHIP KINGDOM
          </div>
        </div>

        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <span className="bv-glass" style={{padding:'9px 12px',fontSize:11}}>
            <span style={{color:'#75efb3'}}>●</span> ONLINE
          </span>
          <button className="bv-menu-button" style={{width:'auto',margin:0}} onClick={() => setSoundOn(!soundOn)} title="Sound">
            {soundOn ? <Volume2 size={17}/> : <VolumeX size={17}/>}
          </button>
          <button className="bv-menu-button" style={{width:'auto',margin:0}} onClick={() => onNavigate?.('Settings')} title="Settings">
            <Settings size={17}/>
          </button>
        </div>
      </header>

      {/* PLAYER PROFILE */}
      <aside className="bv-left-panel bv-glass">
        <div style={{textAlign:'center'}}>
          <div className="bv-player-avatar">
            {gender === 'Boy' ? '🧑' : gender === 'Girl' ? '👩' : '✨'}
          </div>
          <b style={{fontSize:16}}>{playerName}</b>
          <div style={{fontSize:10,color:'#c6d9e9',marginTop:4}}>
            <Crown size={12} style={{verticalAlign:'middle'}}/> Kingdom Explorer
          </div>
        </div>

        <div className="bv-profile-extra" style={{marginTop:15,padding:10,background:'#ffffff0c',borderRadius:12}}>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:11}}>
            <b><Zap size={12} style={{verticalAlign:'middle',color:'#ffe58a'}}/> LEVEL 1</b>
            <span>0 / 100 XP</span>
          </div>
          <div style={{height:6,background:'#ffffff22',borderRadius:20,marginTop:8}}>
            <div style={{height:'100%',width:'5%',background:'#b9e8ff',borderRadius:20}}/>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:12,fontSize:11}}>
            <span>🟤 0 Coins</span><span>💎 0 Gems</span>
          </div>
        </div>

        <div className="bv-profile-extra" style={{fontSize:10,color:'#c6d9e9',letterSpacing:2,marginTop:16}}>
          PLAYER MENU
        </div>
        {[
          [Users,'Friends','Friends'],
          [UserPlus,'Invite Friends','Friends'],
          [Gift,'Rewards','Rewards'],
          [Shield,'My Profile','Profile']
        ].map(([Icon,label,page]) => (
          <button key={label} className="bv-menu-button" onClick={() => onNavigate?.(page)}>
            <Icon size={16}/> {label}
          </button>
        ))}
      </aside>

      {/* FRIENDS PANEL */}
      <aside className="bv-right-panel bv-glass">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <b style={{fontSize:13}}><Users size={15} style={{verticalAlign:'middle'}}/> FRIENDS</b>
          <span style={{fontSize:10,color:'#a9c3d7'}}>0 online</span>
        </div>

        {[
          ['🌸','Bestie One'],
          ['🦊','Dream Player'],
          ['🐉','Magic Friend']
        ].map(([emoji,friend]) => (
          <div className="bv-friend-row" key={friend}>
            <span style={{fontSize:23}}>{emoji}</span>
            <div style={{flex:1}}>
              <b style={{fontSize:11,display:'block'}}>{friend}</b>
              <small style={{fontSize:10,color:'#b9cbd8'}}>Offline</small>
            </div>
            <span style={{width:7,height:7,borderRadius:'50%',background:'#89949e'}}/>
          </div>
        ))}

        <button className="bv-menu-button" style={{justifyContent:'center',marginTop:13}} onClick={() => onNavigate?.('Friends')}>
          <UserPlus size={15}/> Find Friends
        </button>

        <div style={{borderTop:'1px solid #ffffff22',marginTop:14,paddingTop:12}}>
          <b style={{fontSize:12}}><Sparkles size={14} style={{verticalAlign:'middle'}}/> KINGDOM EVENTS</b>
          <p style={{fontSize:11,color:'#c4d5e2',lineHeight:1.5}}>
            New adventures and celebrations await!
          </p>
          <button className="bv-menu-button" onClick={() => onNavigate?.('Events')}>
            <Gift size={15}/> Explore Events
          </button>
        </div>
      </aside>

      {/* CHAT WINDOW */}
      {chatOpen && (
        <div className="bv-chat-window bv-glass">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <b><MessageCircle size={15} style={{verticalAlign:'middle'}}/> KINGDOM CHAT</b>
            <button onClick={() => setChatOpen(false)} style={{background:'none',border:0,color:'white',cursor:'pointer'}}>
              <X size={18}/>
            </button>
          </div>
          <div className="bv-chat-messages">
            {messages.map((message,index) => (
              <div className="bv-chat-message" key={index}>
                <b style={{color:'#aee2ff'}}>{message.user}: </b>{message.text}
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} style={{display:'flex',gap:7}}>
            <input className="bv-chat-input" value={chatText} onChange={e => setChatText(e.target.value)} placeholder="Write a message..." maxLength={120}/>
            <button type="submit" style={{border:0,borderRadius:9,padding:'0 12px',background:'#b9e8ff',color:'#102331',cursor:'pointer'}}>
              <Send size={17}/>
            </button>
          </form>
          <small style={{color:'#b8cbd9',display:'block',marginTop:8}}>Local preview chat · Server chat planned</small>
        </div>
      )}

      {/* MAIN BOTTOM GAME HUD */}
      <section className="bv-bottom-area">
        <div style={{textShadow:'0 2px 10px #000'}}>
          <div style={{fontSize:10,letterSpacing:3,color:'#d7efff',fontWeight:800}}>
            WELCOME TO YOUR WORLD
          </div>
          <div style={{fontSize:'clamp(21px,4vw,30px)',fontWeight:1000,margin:'4px 0'}}>
            🏰 FRIENDSHIP KINGDOM
          </div>
          <div style={{fontSize:11,color:'#e0edf4'}}>
            Explore · Discover · Play Together
          </div>
        </div>

        <div style={{display:'flex',justifyContent:'center',gap:9,marginTop:12,flexWrap:'wrap'}}>
          <button className="bv-play" onClick={() => onNavigate?.('Worlds')}>
            <Play size={17} style={{verticalAlign:'middle'}}/> PLAY NOW
          </button>
          <button className="bv-play" style={{background:'rgba(12,25,38,.86)',color:'white',borderColor:'#ffffff44',boxShadow:'none'}} onClick={() => setReady(!ready)}>
            {ready ? <Check size={16} style={{verticalAlign:'middle'}}/> : <Zap size={16} style={{verticalAlign:'middle'}}/>}
            {ready ? 'READY' : 'READY UP'}
          </button>
        </div>

        <div className="bv-bottom-actions">
          <button className="bv-action" onClick={() => onNavigate?.('Worlds')}>
            <Globe2 size={20} color="#aee3ff"/> WORLDS
          </button>
          <button className="bv-action" onClick={() => onNavigate?.('Games')}>
            <Swords size={20} color="#ffd99d"/> GAMES
          </button>
          <button className="bv-action" onClick={() => onNavigate?.('Friends')}>
            <Users size={20} color="#b8f2d5"/> FRIENDS
          </button>
          <button className="bv-action" onClick={() => onNavigate?.('Magic')}>
            <WandSparkles size={20} color="#e1c0ff"/> MAGIC
          </button>
        </div>
      </section>

      {/* MOBILE QUICK CHAT */}
      <button
        className="bv-mobile-menu"
        onClick={() => setChatOpen(!chatOpen)}
        style={{
          position:'absolute',zIndex:6,right:12,bottom:155,
          width:44,height:44,borderRadius:'50%',
          alignItems:'center',justifyContent:'center',
          border:'1px solid #ffffff55',
          background:'rgba(9,18,29,.85)',color:'white'
        }}
        title="Chat"
      >
        <MessageCircle size={20}/>
      </button>

      <div style={{
        position:'absolute',zIndex:2,top:72,left:'50%',
        transform:'translateX(-50%)',
        color:'#e1edf5',fontSize:9,letterSpacing:2,
        textShadow:'0 2px 8px #000',whiteSpace:'nowrap'
      }}>
        ✦ MULTIPLAYER KINGDOM PREVIEW ✦
      </div>
    </main>
  );
}
