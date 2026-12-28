
import { useState } from 'react';
import {
  Search, UserPlus, Users, MessageCircle, Send,
  Crown, Check, X, ArrowLeft, Circle, UserRound
} from 'lucide-react';

export default function Friends() {
  const [tab, setTab] = useState('Friends');
  const [search, setSearch] = useState('');
  const [friends, setFriends] = useState([
    { id: 1, name: 'Bestie Queen', code: 'BV1024', online: true },
    { id: 2, name: 'Magic Princess', code: 'BV2048', online: false },
  ]);
  const [requests, setRequests] = useState([
    { id: 3, name: 'Dream Girl', code: 'BV3096' },
  ]);
  const [code, setCode] = useState('');

  const filtered = friends.filter(friend =>
    friend.name.toLowerCase().includes(search.toLowerCase()) ||
    friend.code.toLowerCase().includes(search.toLowerCase())
  );

  const addFriend = () => {
    const value = code.trim();
    if (!value) return;
    if (friends.some(f => f.code.toLowerCase() === value.toLowerCase())) {
      alert('Already in your friends list!');
      return;
    }
    setFriends([...friends, {
      id: Date.now(),
      name: 'New Bestie',
      code: value,
      online: false
    }]);
    setCode('');
    alert('Friend added to your preview list!');
  };

  const acceptRequest = (request) => {
    setFriends([...friends, { ...request, online: false }]);
    setRequests(requests.filter(r => r.id !== request.id));
  };

  return (
    <main className="bv-friends">
      <header className="bv-friends-header">
        <button className="bv-back" onClick={() => window.history.back()}>
          <ArrowLeft size={20} /> Back
        </button>
        <div>
          <h1>BESTIEVERSE</h1>
          <p>THE FRIENDSHIP KINGDOM</p>
        </div>
        <div className="bv-friends-count">
          <Users size={18} /> {friends.length} Friends
        </div>
      </header>

      <section className="bv-friends-content">
        <h2>Your Friendship Circle ✨</h2>
        <p className="bv-friends-subtitle">
          Find your besties and explore the kingdom together.
        </p>

        <div className="bv-friend-tabs">
          {['Friends', 'Requests', 'Add Friend'].map(item => (
            <button
              key={item}
              className={tab === item ? 'active' : ''}
              onClick={() => setTab(item)}
            >
              {item === 'Friends' ? <Users size={17} /> :
               item === 'Requests' ? <UserPlus size={17} /> :
               <Search size={17} />}
              {item}
              {item === 'Requests' && requests.length > 0 &&
                <span>{requests.length}</span>}
            </button>
          ))}
        </div>

        {tab === 'Friends' && (
          <>
            <div className="bv-friend-search">
              <Search size={19} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search friends or friend code..."
              />
            </div>

            <div className="bv-friend-list">
              {filtered.map(friend => (
                <article className="bv-friend-card" key={friend.id}>
                  <div className="bv-friend-avatar">
                    <UserRound size={27} />
                    <i className={friend.online ? 'online' : ''} />
                  </div>
                  <div className="bv-friend-info">
                    <strong>{friend.name}</strong>
                    <small>{friend.code}</small>
                    <small className={friend.online ? 'bv-online' : 'bv-offline'}>
                      {friend.online ? '● Online' : '● Offline'}
                    </small>
                  </div>
                  <button title="Message" onClick={() => alert('Chat coming soon!')}>
                    <MessageCircle size={19} />
                  </button>
                  <button title="Invite" onClick={() => alert('Party invite preview!')}>
                    <Send size={19} />
                  </button>
                </article>
              ))}
              {filtered.length === 0 && <p>No friends found.</p>}
            </div>
          </>
        )}

        {tab === 'Requests' && (
          <div className="bv-friend-list">
            {requests.map(request => (
              <article className="bv-friend-card" key={request.id}>
                <div className="bv-friend-avatar"><UserRound size={27} /></div>
                <div className="bv-friend-info">
                  <strong>{request.name}</strong>
                  <small>{request.code}</small>
                </div>
                <button onClick={() => acceptRequest(request)}>
                  <Check size={19} /> Accept
                </button>
                <button onClick={() => setRequests(requests.filter(r => r.id !== request.id))}>
                  <X size={19} />
                </button>
              </article>
            ))}
            {requests.length === 0 && <p>No pending requests.</p>}
          </div>
        )}

        {tab === 'Add Friend' && (
          <div className="bv-add-friend">
            <div className="bv-add-icon"><UserPlus size={32} /></div>
            <h3>Find Your Bestie</h3>
            <p>Enter your friend's unique BESTIEVERSE code.</p>
            <input
              value={code}
              onChange={e => setCode(e.target.value)}
              placeholder="Example: BV1024"
            />
            <button onClick={addFriend}><UserPlus size={18} /> Add Friend</button>
          </div>
        )}
      </section>
      <footer>Made with ❤️ in BESTIEVERSE</footer>
    </main>
  );
}
