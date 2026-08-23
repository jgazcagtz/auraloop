import React, { useState, useMemo, useEffect } from 'react';
import { SquarePen } from 'lucide-react';
import './styles.css';

// Dummy data – would be fetched from a backend in production
const users = [
  {
    id: 1,
    name: 'Majo, 27',
    location: 'Roma Norte · 1.2 km',
    aura: 920,
    status: 'Disponible hoy',
    bio: 'Quiero caminar, tomar fotos raras y encontrar el mejor matcha de la zona.',
    tags: ['Foto urbana', 'Matcha', 'Streetwear'],
    plan: 'Photo walk al atardecer',
    verified: true,
    avatar: '/auraloop-logo.svg',
  },
  // Add more profiles as needed
];

function Header() {
  const [filter, setFilter] = useState('Todos');
  const filters = ['Todos', 'Ahora', 'Hoy', 'Esta semana', 'Más'];
  return (
    <header className="topbar">
      <div className="brand">
        <img src="/auraloop-logo.svg" alt="AuraLoop" width="38" height="38" />
        <h1 className="brand__word" style={{fontSize: '24px'}}>AuraLoop</h1>
      </div>
      <div className="location-pill">
        <span>11 personas con tu vibe cerca</span></div>
      <nav className="topbar__actions">
        <button className="icon-button icon-button--dark">🔔</button>
        <div className="mini-user" style={{backgroundImage: 'url(/favicon.svg)'}}>JG</div>
      </nav>
    </header>
  );
}

function ProfileCard({ user }) {
  return (
    <div className="profile-card profile-card--front">
      <div className="profile-card__image">
        <img src={user.avatar} alt={user.name} style={{width: '100%', height: '100%'}} />
      </div>
      <div className="profile-card__content">
        <h2>{user.name}</h2>
        <p>{user.location}</p>
        <div className="status-chip">
          <span className="status-chip__dot" /> {user.status}
        </div>
        <div className="profile-bio">
          {user.bio}
        </div>
        <div className="tag-row">
          {user.tags.map(t=><span key={t}>{t}</span>)}
        </div>
        <div className="intent-box">
          <div className="intent-box__icon"><SquarePen size={16} color="#9272ff"/></div>
          <div>
            <strong>PLAN IDEAL</strong>
            <span>{user.plan}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState(users[0]);
  const [stack, setStack] = useState([...users.slice(1)]);

  const handleSkip = () => {
    setStack(prev => prev.slice(1));
    setSelected(stack[0] || null);
  };

  const handleAura = () => {
    alert('Aura dada a ' + selected.name);
    handleSkip();
  };

  return (
    <div className="app-bg">
      <Header />
      <main className="dashboard-grid">
        <section className="side-panel">
          <h2>Tu perfil</h2>
          <div className="user-card">
            <div className="user-card__head">
              <div className="mini-user" style={{backgroundImage: 'url(/favicon.svg)'}}>JG</div>
              <div>
                <h2>Jorge</h2>
                <p>Explorador local</p>
              </div>
            </div>
          </div>
        </section>
        <section className="discovery-column">
          <ProfileCard user={selected} />
          <div className="deck-actions">
            <button className="deck-action deck-action--skip" onClick={handleSkip}>✖</button>
            <button className="deck-action deck-action--wave" onClick={()=>alert('Saludar a '+selected.name)}>💬</button>
            <button className="deck-action deck-action--aura" onClick={handleAura}>⚡</button>
          </div>
        </section>
        <section className="side-panel">
          <h2>Planes cercanos</h2>
          <p>... (lista de planes) ...</p>
        </section>
      </main>
    </div>
  );
}

export default App;
