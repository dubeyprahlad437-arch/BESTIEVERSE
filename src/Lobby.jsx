
import { useState } from 'react';
import {
  Settings, Bell, Mail, Plus, Coins, Gem, Crown,
  Gift, Users, UserPlus, Trophy, CalendarDays, Shield,
  ShoppingBag, WandSparkles, PawPrint, Shirt, Globe2,
  Gamepad2, Play, Volume2, VolumeX, MessageCircle,
  Send, X, ChevronDown, Menu, UserRound, Sparkles,
  Star, Zap, Heart, Swords
} from 'lucide-react';
import WorldCanvas from './WorldCanvas.jsx';

function PremiumIcon({ Icon, size = 21 }) {
  return (
    <span className="bv-icon-frame">
      <Icon size={size} strokeWidth={1.8} />
    </span>
  );
}

export default function Lobby({
  name = 'Bestie',
  gender = 'Custom',
  onNavigate
}) {
  const player = name || 'Bestie';

  const [chatOpen, setChatOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [chatText, setChatText] = useState('');
  const [selectedMode, setSelectedMode] = useState('Friendship Kingdom');

  const [messages, setMessages] = useState([
    {
      user: 'SYSTEM',
      text: 'Welcome to Friendship Kingdom! ✨'
    }
  ]);

  const squad = [
    { id: 1, name: player, leader: true },
    { id: 2, name: 'Empty Slot' },
    { id: 3, name: 'Empty Slot' },
    { id: 4, name: 'Empty Slot' }
  ];

  const navigate = (page) => {
    onNavigate?.(page);
    setMenuOpen(false);
    setSettingsOpen(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!chatText.trim()) return;

    setMessages(old => [
      ...old,
      { user: player, text: chatText.trim() }
    ]);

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
    * {
      box-sizing: border-box;
    }

    .bv-pro {
      position: fixed;
      inset: 0;
      z-index: 9999;
      width: 100%;
      height: 100dvh;
      overflow: hidden;
      background: #07101d;
      color: white;
      font-family: Arial, sans-serif;
      isolation: isolate;
    }

    .bv-pro button {
      font: inherit;
      color: inherit;
    }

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
        linear-gradient(
          180deg,
          rgba(3,8,20,.75),
          transparent 25%,
          transparent 63%,
          rgba(3,8,18,.88)
        ),
        linear-gradient(
          90deg,
          rgba(3,8,18,.55),
          transparent 32%,
          transparent 68%,
          rgba(3,8,18,.52)
        );
    }

    .bv-icon-frame {
      width: 39px;
      height: 39px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      position: relative;
      border-radius: 11px;
      color: #ffe1a0;
      background: linear-gradient(
        145deg,
        #49346d,
        #171c35 52%,
        #101629
      );
      border: 1px solid rgba(229,190,255,.55);
      box-shadow:
        inset 0 1px 2px #ffffff35,
        inset 0 -4px 9px #080b1caa,
        0 3px 10px #0008;
      transition: .22s;
    }

    .bv-icon-frame::before {
      content: "";
      position: absolute;
      inset: 3px;
      border-radius: 8px;
      border: 1px solid #f4d69a30;
      pointer-events: none;
    }

    .bv-icon-frame svg {
      filter: drop-shadow(0 0 5px #c99aff88);
    }

    .bv-pro button:hover .bv-icon-frame {
      transform: translateY(-2px) scale(1.05);
      color: white;
      border-color: #ffe3a5;
    }

    /* TOP BAR */

    .bv-pro-top {
      position: absolute;
      z-index: 5;
      top: 15px;
      left: 17px;
      right: 17px;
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
      background: linear-gradient(
        120deg,
        rgba(20,34,53,.96),
        rgba(9,17,31,.88)
      );
      border: 1px solid rgba(227,197,139,.65);
      border-radius: 12px;
      box-shadow: 0 5px 25px #0008;
    }

    .bv-pro-avatar {
      width: 54px;
      height: 54px;
      display: grid;
      place-items: center;
      border-radius: 10px;
      background: linear-gradient(140deg,#d9c18d,#77619b);
      border: 2px solid #f3d9a1;
      font-size: 27px;
    }

    .bv-pro-player-name {
      font-size: 15px;
      font-weight: 900;
    }

    .bv-pro-level {
      font-size: 10px;
      color: #f3d69a;
      margin-top: 5px;
    }

    .bv-pro-xp {
      height: 5px;
      width: 115px;
      border-radius: 10px;
      margin-top: 7px;
      background: #ffffff30;
      overflow: hidden;
    }

    .bv-pro-xp > div {
      width: 8%;
      height: 100%;
      background: #f1d18d;
    }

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
      border: 1px solid #ffe1a0;
      border-radius: 7px;
      background: linear-gradient(145deg,#ffe5ad,#b98742);
      color: #182030 !important;
      cursor: pointer;
    }

    .bv-pro-top-tools {
      display: flex;
      gap: 7px;
    }

    .bv-pro-tool {
      width: 45px;
      height: 45px;
      display: grid;
      place-items: center;
      border: 1px solid #d9c18c77;
      border-radius: 11px;
      background: linear-gradient(
        145deg,
        rgba(35,30,60,.96),
        rgba(10,18,31,.96)
      );
      box-shadow: 0 5px 15px #0008;
      cursor: pointer;
      transition: .2s;
    }

    .bv-pro-tool svg {
      color: #f5dba8;
    }

    .bv-pro-tool:hover {
      transform: translateY(-3px);
      border-color: #ffe0a0;
    }

    /* BRAND */

    .bv-pro-brand {
      position: absolute;
      z-index: 2;
      top: 93px;
      left: 50%;
      transform: translateX(-50%);
      font-size: clamp(18px,2.5vw,29px);
      font-weight: 1000;
      letter-spacing: 5px;
      color: #ffe5b3;
      text-shadow: 0 3px 18px #000,0 0 24px #e4b76877;
      white-space: nowrap;
      pointer-events: none;
      text-align: center;
    }

    .bv-pro-brand small {
      display: block;
      text-align: center;
      font-size: 8px;
      letter-spacing: 4px;
      color: #e4e8ed;
      margin-top: 5px;
    }

    /* SIDE NAVIGATION */

    .bv-pro-side {
      position: absolute;
      z-index: 4;
      top: 50%;
      transform: translateY(-43%);
      display: flex;
      flex-direction: column;
      gap: 9px;
      width: 106px;
    }

    .bv-pro-left {
      left: 17px;
    }

    .bv-pro-right {
      right: 17px;
    }

    .bv-pro-nav {
      min-height: 66px;
      padding: 7px 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      border: 1px solid rgba(230,202,151,.48);
      border-radius: 12px;
      background: linear-gradient(
        145deg,
        rgba(29,28,52,.96),
        rgba(8,14,25,.94)
      );
      box-shadow: 0 5px 16px #0008;
      cursor: pointer;
      transition: .2s;
    }

    .bv-pro-nav:hover {
      transform: translateY(-3px) scale(1.035);
      border-color: #ffe1a0;
      background: linear-gradient(145deg,#44315e,#111a30);
    }

    .bv-pro-nav span:not(.bv-icon-frame) {
      font-size: 9px;
      font-weight: 900;
      letter-spacing: .7px;
      color: #f8e4bd;
    }

    /* SQUAD */

    .bv-squad {
      position: absolute;
      z-index: 4;
      left: 135px;
      top: 50%;
      transform: translateY(-45%);
      width: 195px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .bv-squad-title {
      color: #ffe3ad;
      font-size: 12px;
      font-weight: 900;
      letter-spacing: 2px;
      text-shadow: 0 2px 8px #000;
    }

    .bv-squad-slot {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px;
      min-height: 59px;
      border: 1px solid #e7c99088;
      border-radius: 10px;
      background: linear-gradient(120deg,#1c2942ed,#0a1223ed);
      box-shadow: 0 5px 15px #0008;
      transition: .2s;
    }

    .bv-squad-slot:hover {
      border-color: #ffe3ad;
      background: linear-gradient(120deg,#34304fed,#101c32ed);
    }

    .bv-squad-avatar {
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      border-radius: 8px;
      background: linear-gradient(140deg,#d9c18d,#77619b);
      font-size: 18px;
    }

    .bv-squad-info {
      flex: 1;
      min-width: 0;
    }

    .bv-squad-name {
      font-size: 11px;
      font-weight: 900;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .bv-squad-status {
      font-size: 9px;
      color: #a9d9b1;
      margin-top: 4px;
    }

    .bv-squad-invite {
      border: 1px solid #e8c88d;
      background: #ffffff12;
      border-radius: 7px;
      padding: 7px;
      cursor: pointer;
      color: #ffe2a7;
      display: grid;
      place-items: center;
    }

    /* CHARACTER SHOWCASE */

    .bv-character-stage {
      position: absolute;
      z-index: 2;
      left: 50%;
      bottom: 115px;
      transform: translateX(-50%);
      width: 240px;
      height: 105px;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .bv-character-ring {
      position: absolute;
      width: 190px;
      height: 44px;
      bottom: 3px;
      border: 2px solid #e8c78b;
      border-radius: 50%;
      box-shadow:
        0 0 12px #d5a8ff,
        0 0 35px #9c67ff88,
        inset 0 0 18px #9c67ff55;
      animation: bv-ring 3s ease-in-out infinite;
    }

    .bv-character-light {
      position: absolute;
      bottom: 0;
      width: 190px;
      height: 75px;
      border-radius: 50%;
      background: radial-gradient(
        ellipse,
        #a875ff55,
        #7043c422 45%,
        transparent 72%
      );
      filter: blur(8px);
    }

    .bv-character-label {
      position: absolute;
      bottom: -22px;
      color: #ffe7ba;
      font-size: 9px;
      letter-spacing: 3px;
      font-weight: 900;
      text-shadow: 0 2px 8px #000;
      white-space: nowrap;
    }

    @keyframes bv-ring {
      0%,100% {
        transform: scaleX(.94);
        opacity: .65;
      }
      50% {
        transform: scaleX(1.06);
        opacity: 1;
      }
    }

    /* PET COMPANION */

    .bv-pet-card {
      position: absolute;
      z-index: 4;
      right: 145px;
      bottom: 145px;
      width: 135px;
      padding: 12px;
      border: 1px solid #e8c990aa;
      border-radius: 13px;
      text-align: center;
      background: linear-gradient(
        145deg,
        rgba(34,27,58,.94),
        rgba(8,15,28,.95)
      );
      box-shadow: 0 7px 25px #0009,0 0 15px #a879ff22;
    }

    .bv-pet-icon {
      font-size: 34px;
      display: block;
      margin-bottom: 5px;
      filter: drop-shadow(0 0 8px #d9b1ff);
      animation: bv-pet 2.5s ease-in-out infinite;
    }

    @keyframes bv-pet {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    .bv-pet-name {
      font-size: 11px;
      font-weight: 900;
      color: #ffe6b5;
    }

    .bv-pet-level {
      font-size: 8px;
      color: #c9b6ef;
      margin-top: 5px;
    }

    .bv-pet-button {
      margin-top: 9px;
      width: 100%;
      padding: 7px;
      border-radius: 7px;
      border: 1px solid #c7a6ff88;
      background: #9d72d52b;
      color: #f5e7ff;
      font-size: 9px;
      font-weight: 900;
      cursor: pointer;
    }

    /* BOTTOM PLAY AREA */

    .bv-pro-bottom {
      position: absolute;
      z-index: 5;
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

    .bv-pro-play-row {
      display: flex;
      justify-content: center;
      gap: 10px;
      width: 100%;
    }

    .bv-pro-play {
      min-width: 190px;
      padding: 15px 30px;
      border: 1px solid #fff0c5;
      border-radius: 10px;
      background: linear-gradient(115deg,#f8e3ad,#bd8a42);
      color: #1d1720 !important;
      font-weight: 1000;
      font-size: 19px;
      letter-spacing: 2px;
      cursor: pointer;
      box-shadow: 0 0 26px #e9bd7066,0 5px 15px #0008;
      transition: .2s;
      animation: bv-play-glow 2.5s ease-in-out infinite;
    }

    @keyframes bv-play-glow {
      0%,100% {
        box-shadow: 0 0 15px #e9bd7044,0 5px 15px #0008;
      }
      50% {
        box-shadow: 0 0 32px #ffe3a5aa,0 5px 15px #0008;
      }
    }

    .bv-pro-play:hover {
      filter: brightness(1.15);
      transform: translateY(-3px);
    }

    .bv-pro-mode {
      padding: 13px 17px;
      border: 1px solid #e7c99088;
      border-radius: 9px;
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
      border-radius: 10px;
      background: rgba(8,15,26,.90);
      box-shadow: 0 5px 18px #0008;
      font-size: 10px;
      letter-spacing: 1px;
    }

    .bv-pro-bottom-links button {
      border: 0;
      background: none;
      cursor: pointer;
      color: #f5dfb5;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .bv-pro-bottom-links button:hover {
      color: white;
    }

    /* PANELS */

    .bv-pro-chat,
    .bv-pro-settings {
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

    .bv-pro-chat-list {
      height: 145px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px 0;
    }

    .bv-pro-message {
      background: #ffffff12;
      border-radius: 7px;
      padding: 8px;
      font-size: 12px;
      overflow-wrap: anywhere;
    }

    .bv-pro-input {
      width: 100%;
      min-width: 0;
      padding: 11px;
      border: 1px solid #ffffff33;
      border-radius: 7px;
      background: #ffffff12;
      color: white;
    }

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

    .bv-pro-mobile {
      display: none;
    }

    /* TABLET */

    @media(max-width:900px) {
      .bv-pro-side {
        width: 78px;
        gap: 6px;
      }

      .bv-pro-nav {
        min-height: 59px;
      }

      .bv-pro-nav .bv-icon-frame {
        width: 34px;
        height: 34px;
      }

      .bv-pro-left { left: 8px; }
      .bv-pro-right { right: 8px; }

      .bv-pro-bottom {
        width: min(450px,calc(100% - 190px));
      }

      .bv-pro-profile {
        min-width: 170px;
      }

      .bv-pro-currency {
        min-width: 90px;
        padding: 9px;
      }

      .bv-squad {
        left: 90px;
        width: 145px;
      }

      .bv-pet-card {
        right: 90px;
      }
    }

    /* MOBILE */

    @media(max-width:620px) {
      .bv-pro-top {
        top: 7px;
        left: 7px;
        right: 7px;
        align-items: flex-start;
      }

      .bv-pro-profile {
        min-width: 0;
        padding: 6px;
        gap: 6px;
      }

      .bv-pro-avatar {
        width: 39px;
        height: 39px;
        font-size: 20px;
      }

      .bv-pro-player-name { font-size: 11px; }
      .bv-pro-level { font-size: 8px; }
      .bv-pro-xp { width: 65px; }

      .bv-pro-currencies { gap: 4px; }

      .bv-pro-currency {
        min-width: 0;
        padding: 6px;
        gap: 4px;
        font-size: 9px;
      }

      .bv-pro-currency .bv-icon-frame {
        width: 25px;
        height: 25px;
      }

      .bv-pro-add {
        width: 16px;
        height: 16px;
      }

      .bv-pro-top-tools { gap: 3px; }

      .bv-pro-tool {
        width: 31px;
        height: 33px;
      }

      .bv-pro-tool svg { width: 15px; }

      .bv-pro-brand {
        top: 65px;
        font-size: 16px;
        letter-spacing: 3px;
      }

      .bv-pro-brand small {
        font-size: 7px;
      }

      .bv-pro-side {
        top: 49%;
        width: 51px;
        gap: 6px;
      }

      .bv-pro-left { left: 5px; }
      .bv-pro-right { right: 5px; }

      .bv-pro-nav {
        min-height: 47px;
        padding: 4px 2px;
        border-radius: 8px;
        gap: 3px;
      }

      .bv-pro-nav .bv-icon-frame {
        width: 27px;
        height: 27px;
        border-radius: 7px;
      }

      .bv-pro-nav .bv-icon-frame svg {
        width: 15px;
        height: 15px;
      }

      .bv-pro-nav span:not(.bv-icon-frame) {
        font-size: 6px;
        letter-spacing: 0;
      }

      .bv-squad {
        left: 62px;
        width: 100px;
        gap: 5px;
      }

      .bv-squad-title {
        font-size: 7px;
        letter-spacing: .5px;
      }

      .bv-squad-slot {
        min-height: 40px;
        padding: 5px;
        gap: 5px;
      }

      .bv-squad-avatar {
        width: 23px;
        height: 23px;
        font-size: 12px;
      }

      .bv-squad-name { font-size: 7px; }
      .bv-squad-status { font-size: 6px; }
      .bv-squad-invite { padding: 3px; }

      .bv-pet-card {
        right: 62px;
        bottom: 145px;
        width: 83px;
        padding: 7px;
      }

      .bv-pet-icon { font-size: 25px; }
      .bv-pet-name { font-size: 8px; }
      .bv-pet-level { font-size: 6px; }
      .bv-pet-button { font-size: 7px; padding: 5px; }

      .bv-character-stage {
        bottom: 108px;
        width: 150px;
        height: 75px;
      }

      .bv-character-ring {
        width: 125px;
        height: 30px;
      }

      .bv-character-label {
        font-size: 7px;
      }

      .bv-pro-bottom {
        bottom: 7px;
        width: calc(100% - 112px);
        gap: 6px;
      }

      .bv-pro-location {
        font-size: 7px;
        letter-spacing: 1px;
        text-align: center;
      }

      .bv-pro-play-row {
        gap: 4px;
      }

      .bv-pro-play {
        min-width: 0;
        flex: 1;
        padding: 11px 4px;
        font-size: 13px;
      }

      .bv-pro-mode {
        padding: 8px 5px;
        font-size: 7px;
      }

      .bv-pro-bottom-links {
        gap: 8px;
        padding: 7px;
        font-size: 7px;
      }

      .bv-pro-bottom-links svg {
        width: 12px;
      }

      .bv-pro-mobile {
        display: grid;
      }

      .bv-pro-settings,
      .bv-pro-chat {
        top: 55px;
        right: 7px;
      }
    }

    @media(max-height:540px) {
      .bv-pro-side { gap: 3px; }
      .bv-pro-nav { min-height: 40px; }
      .bv-pro-bottom { bottom: 4px; gap: 4px; }
      .bv-pro-play { padding: 8px 15px; }
      .bv-pro-brand { top: 70px; }
      .bv-squad { gap: 4px; }
      .bv-squad-slot { min-height: 38px; }
      .bv-pet-card { bottom: 110px; }
      .bv-character-stage { bottom: 85px; }
    }
  `;

  return (
    <main className="bv-pro">
      <style>{css}</style>

      <div className="bv-pro-world">
        <WorldCanvas />
      </div>

      <div className="bv-pro-shade" />

      {/* PLAYER PROFILE */}

      <header className="bv-pro-top">
        <div className="bv-pro-profile">
          <div className="bv-pro-avatar">
            {gender === 'Boy'
              ? '🧑'
              : gender === 'Girl'
                ? '👩'
                : '✦'}
          </div>

          <div>
            <div className="bv-pro-player-name">
              {player}
            </div>

            <div className="bv-pro-level">
              <Crown size={11} />
              {' '}LEVEL 1 · EXPLORER
            </div>

            <div className="bv-pro-xp">
              <div />
            </div>
          </div>
        </div>

        <div className="bv-pro-currencies">
          <div className="bv-pro-currency">
            <PremiumIcon Icon={Coins} size={19} />
            0
            <button className="bv-pro-add" title="Get coins">
              <Plus size={14} />
            </button>
          </div>

          <div className="bv-pro-currency">
            <PremiumIcon Icon={Gem} size={19} />
            0
            <button className="bv-pro-add" title="Get gems">
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="bv-pro-top-tools">
          <button
            className="bv-pro-tool"
            title="Notifications"
            onClick={() => navigate('Events')}
          >
            <PremiumIcon Icon={Bell} />
          </button>

          <button
            className="bv-pro-tool"
            title="Mail"
            onClick={() => navigate('Rewards')}
          >
            <PremiumIcon Icon={Mail} />
          </button>

          <button
            className="bv-pro-tool"
            title="Sound"
            onClick={() => setSound(!sound)}
          >
            <PremiumIcon Icon={sound ? Volume2 : VolumeX} />
          </button>

          <button
            className="bv-pro-tool"
            title="Settings"
            onClick={() => setSettingsOpen(!settingsOpen)}
          >
            <PremiumIcon Icon={Settings} />
          </button>
        </div>
      </header>

      {/* GAME TITLE */}

      <div className="bv-pro-brand">
        BESTIEVERSE
        <small>THE FRIENDSHIP KINGDOM</small>
      </div>

      {/* LEFT MENU */}

      <aside className="bv-pro-side bv-pro-left">
        {leftItems.map(([Icon, label, page]) => (
          <button
            className="bv-pro-nav"
            key={label}
            onClick={() => navigate(page)}
          >
            <PremiumIcon Icon={Icon} />
            <span>{label}</span>
          </button>
        ))}
      </aside>

      {/* RIGHT MENU */}

      <aside className="bv-pro-side bv-pro-right">
        {rightItems.map(([Icon, label, page]) => (
          <button
            className="bv-pro-nav"
            key={label}
            onClick={() => navigate(page)}
          >
            <PremiumIcon Icon={Icon} />
            <span>{label}</span>
          </button>
        ))}
      </aside>

      {/* SQUAD */}

      <aside className="bv-squad">
        <div className="bv-squad-title">
          ✦ YOUR SQUAD · 1/4
        </div>

        {squad.map(member => (
          <div className="bv-squad-slot" key={member.id}>
            <div className="bv-squad-avatar">
              {member.leader ? '👑' : '+'}
            </div>

            <div className="bv-squad-info">
              <div className="bv-squad-name">
                {member.name}
              </div>

              <div className="bv-squad-status">
                {member.leader ? 'TEAM LEADER' : 'EMPTY SLOT'}
              </div>
            </div>

            {!member.leader && (
              <button
                className="bv-squad-invite"
                title="Invite friends"
                onClick={() => navigate('Friends')}
              >
                <UserPlus size={15} />
              </button>
            )}
          </div>
        ))}
      </aside>

      {/* CHARACTER DISPLAY LIGHT */}

      <div className="bv-character-stage">
        <div className="bv-character-light" />
        <div className="bv-character-ring" />
        <div className="bv-character-label">
          YOUR KINGDOM · YOUR STORY
        </div>
      </div>

      {/* PET COMPANION */}

      <div className="bv-pet-card">
        <span className="bv-pet-icon">🐈</span>
        <div className="bv-pet-name">MYSTIC CAT</div>
        <div className="bv-pet-level">
          <Star size={10} /> COMPANION LEVEL 1
        </div>

        <button
          className="bv-pet-button"
          onClick={() => navigate('Pets')}
        >
          <PawPrint size={11} /> PET DETAILS
        </button>
      </div>

      {/* PLAY SECTION */}

      <section className="bv-pro-bottom">
        <div className="bv-pro-location">
          ✦ FRIENDSHIP KINGDOM ✦
        </div>

        <div className="bv-pro-play-row">
          <button
            className="bv-pro-mode"
            onClick={() => navigate('Worlds')}
          >
            WORLD SELECT <ChevronDown size={12} />
          </button>

          <button
            className="bv-pro-play"
            onClick={() => navigate('Worlds')}
          >
            <Play size={17} fill="currentColor" />
            {' '}PLAY
          </button>

          <button
            className="bv-pro-mode"
            onClick={() => navigate('Friends')}
          >
            PARTY <Users size={12} />
          </button>
        </div>

        <div className="bv-pro-bottom-links">
          <button onClick={() => navigate('Games')}>
            <Gamepad2 size={15} /> GAMES
          </button>

          <button onClick={() => navigate('Friends')}>
            <Users size={15} /> SOCIAL
          </button>

          <button onClick={() => setChatOpen(!chatOpen)}>
            <MessageCircle size={15} /> CHAT
          </button>
        </div>
      </section>

      {/* MOBILE QUICK MENU */}

      <button
        className="bv-pro-tool bv-pro-mobile"
        style={{
          position: 'absolute',
          zIndex: 6,
          bottom: 125,
          right: 7
        }}
        onClick={() => setMenuOpen(!menuOpen)}
        title="Quick menu"
      >
        <PremiumIcon Icon={Menu} />
      </button>

      {menuOpen && (
        <div className="bv-pro-settings">
          <b>QUICK MENU</b>

          {rightItems.map(([Icon, label, page]) => (
            <button
              key={label}
              onClick={() => navigate(page)}
            >
              <PremiumIcon Icon={Icon} size={17} />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* SETTINGS */}

      {settingsOpen && (
        <div className="bv-pro-settings">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <b>
              <Settings size={17} /> GAME SETTINGS
            </b>

            <button
              style={{ width: 'auto', margin: 0 }}
              onClick={() => setSettingsOpen(false)}
            >
              <X size={16} />
            </button>
          </div>

          <button onClick={() => setSound(!sound)}>
            <PremiumIcon Icon={sound ? Volume2 : VolumeX} />
            Sound: {sound ? 'ON' : 'OFF'}
          </button>

          <button onClick={() => navigate('Settings')}>
            <PremiumIcon Icon={Settings} />
            Graphics & controls
          </button>

          <button onClick={() => navigate('Profile')}>
            <PremiumIcon Icon={UserRound} />
            Player profile
          </button>

          <button onClick={() => navigate('Friends')}>
            <PremiumIcon Icon={Shield} />
            Account & safety
          </button>
        </div>
      )}

      {/* CHAT */}

      {chatOpen && (
        <div className="bv-pro-chat">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <b>
              <MessageCircle size={16} /> KINGDOM CHAT
            </b>

            <button
              className="bv-pro-tool"
              style={{ width: 30, height: 30 }}
              onClick={() => setChatOpen(false)}
            >
              <X size={15} />
            </button>
          </div>

          <div className="bv-pro-chat-list">
            {messages.map((message, index) => (
              <div className="bv-pro-message" key={index}>
                <b>{message.user}: </b>
                {message.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={sendMessage}
            style={{ display: 'flex', gap: 6 }}
          >
            <input
              className="bv-pro-input"
              value={chatText}
              onChange={e => setChatText(e.target.value)}
              placeholder="Write a message..."
              maxLength={120}
            />

            <button className="bv-pro-tool" type="submit">
              <Send size={16} />
            </button>
          </form>

          <small style={{ color: '#b9c7d7' }}>
            Local preview chat · Multiplayer chat not connected yet
          </small>
        </div>
      )}
    </main>
  );
}
