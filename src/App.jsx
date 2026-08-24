import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Bot,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Coffee,
  Compass,
  Cpu,
  Database,
  Dumbbell,
  Flame,
  Globe2,
  Heart,
  LocateFixed,
  LogIn,
  LogOut,
  Loader2,
  Map,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Music2,
  Navigation,
  Palette,
  Plus,
  Radar,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  UserRound,
  Volume2,
  VolumeX,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import './styles.css';
import {
  hasFirebaseConfig,
  signInWithGoogle,
  signOutAura,
  subscribeToAuraAuth,
  upsertAuraUser,
  writeAuraEvent,
} from './firebaseClient';

const cities = [
  {
    id: 'cdmx',
    name: 'CDMX',
    label: 'Roma-Condesa',
    radius: 'Radio de 4 km',
    center: { lat: 19.4132, lng: -99.1711 },
    signal: '11 personas con tu vibe cerca',
  },
  {
    id: 'gdl',
    name: 'Guadalajara',
    label: 'Americana-Chapultepec',
    radius: 'Radio de 5 km',
    center: { lat: 20.6748, lng: -103.3591 },
    signal: '8 planes con aura esta tarde',
  },
  {
    id: 'mty',
    name: 'Monterrey',
    label: 'San Pedro-Centro',
    radius: 'Radio de 6 km',
    center: { lat: 25.6501, lng: -100.332 },
    signal: '9 personas listas para plan',
  },
  {
    id: 'bog',
    name: 'Bogotá',
    label: 'Chapinero-Zona G',
    radius: 'Radio de 5 km',
    center: { lat: 4.6569, lng: -74.0628 },
    signal: '14 señales sociales activas',
  },
];

const profiles = [
  {
    id: 'majo',
    name: 'Majo',
    age: 27,
    city: 'cdmx',
    area: 'Roma Norte',
    distance: '1.2 km',
    aura: 920,
    vibe: 'Creativa',
    mood: 'Creativo',
    status: 'Disponible hoy',
    bio: 'Quiero caminar, tomar fotos raras y encontrar el mejor matcha de la zona.',
    tags: ['Foto urbana', 'Matcha', 'Streetwear'],
    plan: 'Photo walk al atardecer',
    accent: 'violet',
    icon: Camera,
    point: { lat: 19.4185, lng: -99.1646 },
  },
  {
    id: 'nico',
    name: 'Nico',
    age: 29,
    city: 'cdmx',
    area: 'Condesa',
    distance: '1.8 km',
    aura: 860,
    vibe: 'Musical',
    mood: 'Música',
    status: 'Libre en 30 min',
    bio: 'Selector de vinilos, productor amateur y cazador profesional de cafés tranquilos.',
    tags: ['Vinilos', 'House', 'Café'],
    plan: 'Digging de discos + espresso',
    accent: 'orange',
    icon: Music2,
    point: { lat: 19.4112, lng: -99.176 },
  },
  {
    id: 'fer',
    name: 'Fer',
    age: 26,
    city: 'cdmx',
    area: 'Juárez',
    distance: '2.1 km',
    aura: 780,
    vibe: 'Activa',
    mood: 'Fitness',
    status: 'Disponible mañana',
    bio: 'Running suave, museos y conversaciones sin small talk.',
    tags: ['Running', 'Museos', 'Ramen'],
    plan: '5K social + desayuno',
    accent: 'cyan',
    icon: Dumbbell,
    point: { lat: 19.426, lng: -99.1624 },
  },
  {
    id: 'santi',
    name: 'Santi',
    age: 31,
    city: 'cdmx',
    area: 'Escandón',
    distance: '2.7 km',
    aura: 740,
    vibe: 'Curioso',
    mood: 'Cultura',
    status: 'Disponible esta semana',
    bio: 'Diseño, arquitectura, terrazas y cualquier plan que termine en buena historia.',
    tags: ['Diseño', 'Arquitectura', 'Rooftops'],
    plan: 'Ruta de arquitectura brutalista',
    accent: 'pink',
    icon: Palette,
    point: { lat: 19.4029, lng: -99.1788 },
  },
  {
    id: 'lau',
    name: 'Lau',
    age: 28,
    city: 'cdmx',
    area: 'San Rafael',
    distance: '3.0 km',
    aura: 815,
    vibe: 'Foodie',
    mood: 'Café',
    status: 'Disponible hoy',
    bio: 'Busco cómplices para probar lugares nuevos y calificar con criterio profesional.',
    tags: ['Food spots', 'Cine', 'Memes'],
    plan: 'Tour de comfort food',
    accent: 'lime',
    icon: Coffee,
    point: { lat: 19.438, lng: -99.1606 },
  },
  {
    id: 'val',
    name: 'Val',
    age: 25,
    city: 'gdl',
    area: 'Colonia Americana',
    distance: '1.5 km',
    aura: 870,
    vibe: 'Creativa',
    mood: 'Creativo',
    status: 'Disponible hoy',
    bio: 'Ilustración, bazares, jazz tranquilo y planes auténticos.',
    tags: ['Bazar', 'Jazz', 'Sketchbook'],
    plan: 'Bazar de diseño + café',
    accent: 'violet',
    icon: Palette,
    point: { lat: 20.6754, lng: -103.366 },
  },
  {
    id: 'andy',
    name: 'Andy',
    age: 30,
    city: 'mty',
    area: 'San Pedro',
    distance: '2.4 km',
    aura: 910,
    vibe: 'Activa',
    mood: 'Fitness',
    status: 'Libre en 1 hora',
    bio: 'Senderismo, café de especialidad y planes sin postureo.',
    tags: ['Hike urbano', 'Café', 'Indie'],
    plan: 'Caminata al atardecer',
    accent: 'cyan',
    icon: Dumbbell,
    point: { lat: 25.651, lng: -100.3382 },
  },
  {
    id: 'cami',
    name: 'Cami',
    age: 26,
    city: 'bog',
    area: 'Chapinero',
    distance: '1.1 km',
    aura: 845,
    vibe: 'Musical',
    mood: 'Música',
    status: 'Disponible hoy',
    bio: 'Me gustan planes chiquitos: música en vivo, librerías y comida callejera buena.',
    tags: ['Live music', 'Libros', 'Arepas'],
    plan: 'Sesión acústica + cena',
    accent: 'orange',
    icon: Music2,
    point: { lat: 4.6506, lng: -74.0598 },
  },
];

const initialPlans = [
  {
    id: 'photo',
    city: 'cdmx',
    title: 'Photo walk golden hour',
    area: 'Roma Norte',
    time: 'Hoy · 18:15',
    people: 4,
    capacity: 6,
    tint: 'violet',
    icon: Camera,
    point: { lat: 19.4194, lng: -99.1655 },
  },
  {
    id: 'vinyl',
    city: 'cdmx',
    title: 'Vinilos + café sin prisa',
    area: 'Condesa',
    time: 'Hoy · 17:30',
    people: 3,
    capacity: 5,
    tint: 'orange',
    icon: Music2,
    point: { lat: 19.412, lng: -99.1775 },
  },
  {
    id: 'run',
    city: 'cdmx',
    title: '5K social pace',
    area: 'Parque México',
    time: 'Mañana · 08:00',
    people: 7,
    capacity: 10,
    tint: 'cyan',
    icon: Dumbbell,
    point: { lat: 19.4119, lng: -99.1697 },
  },
  {
    id: 'bazaar',
    city: 'gdl',
    title: 'Bazar + sketching',
    area: 'Americana',
    time: 'Sábado · 12:00',
    people: 5,
    capacity: 8,
    tint: 'pink',
    icon: Palette,
    point: { lat: 20.6755, lng: -103.368 },
  },
  {
    id: 'cerro',
    city: 'mty',
    title: 'Cerro suave + brunch',
    area: 'Chipinque',
    people: 6,
    capacity: 9,
    time: 'Domingo · 07:30',
    tint: 'cyan',
    icon: Dumbbell,
    point: { lat: 25.623, lng: -100.354 },
  },
  {
    id: 'chapinero',
    city: 'bog',
    title: 'Jazz íntimo + panadería',
    area: 'Chapinero',
    people: 4,
    capacity: 7,
    time: 'Hoy · 20:00',
    tint: 'orange',
    icon: Music2,
    point: { lat: 4.6522, lng: -74.0626 },
  },
];

const timeFilters = ['Todos', 'Ahora', 'Hoy', 'Esta semana'];
const moodFilters = ['Todos', 'Creativo', 'Café', 'Música', 'Fitness', 'Cultura'];
const focusModes = ['explorar', 'conectar', 'organizar'];
const quickReplyTemplates = [
  '¿Te late si nos vemos en un lugar público y tranquilo para conocernos mejor?',
  'Vi que te late {tag}; te propongo un plan corto y concreto.',
  'Te dejo una opción: {plan}. ¿Qué te parece para hoy?',
  'Me late la vibra. ¿La armamos para esta semana y vemos cómo se siente?'
];
const journeyMissions = [
  {
    title: 'Seguridad activa',
    copy: 'Comparte solo ubicación aproximada y acuerda el punto exacto después de validar interés.',
  },
  {
    title: 'Conexión clara',
    copy: 'Abre con una propuesta concreta: lugar, duración y horario.',
  },
  {
    title: 'Primer plan en un espacio público',
    copy: 'Prioriza visibilidad y salida fácil para ambos como norma.',
  },
];
const openFreeMapStyle = 'https://tiles.openfreemap.org/styles/fiord';

const deterministicCoach = (profile, cityName) => ({
  suggestions: [
    `Proponle ${profile.plan.toLowerCase()} en un lugar público de ${profile.area}.`,
    `Abre con algo específico: "Vi que te late ${profile.tags[0].toLowerCase()}; ¿armamos algo breve esta semana?"`,
    'Mantén la vibra ligera: 45-60 minutos, punto céntrico y salida fácil para ambos.',
  ],
  safetyNote: `Comparte solo zona aproximada en ${cityName}. El punto exacto se acuerda cuando ambos confirmen.`,
  fallback: true,
  provider: 'local',
});

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="AuraLoop">
      <span className="brand__mark" aria-hidden="true">
        <span className="brand__ring" />
        <Sparkles size={compact ? 13 : 16} strokeWidth={2.7} />
      </span>
      <span className="brand__word">AuraLoop</span>
      {!compact && <span className="brand__tag">LATAM DEMO</span>}
    </div>
  );
}

function AvatarArt({ profile, small = false }) {
  const Icon = profile.icon;
  return (
    <div className={`avatar-art avatar-art--${profile.accent} ${small ? 'avatar-art--small' : ''}`}>
      <span className="avatar-art__sun" />
      <span className="avatar-art__halo avatar-art__halo--one" />
      <span className="avatar-art__halo avatar-art__halo--two" />
      <div className="avatar-art__person">
        <span className="avatar-art__hair" />
        <span className="avatar-art__head" />
        <span className="avatar-art__neck" />
        <span className="avatar-art__body" />
      </div>
      <span className="avatar-art__activity">
        <Icon size={small ? 15 : 22} />
      </span>
      {!small && <span className="avatar-art__grain" aria-hidden="true" />}
    </div>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`toast toast--${toast.tone}`} role="status">
      <span className="toast__icon">
        {toast.tone === 'match' ? <Heart size={17} fill="currentColor" /> : <Check size={17} />}
      </span>
      <span>{toast.message}</span>
    </div>
  );
}

function Modal({ title, onClose, children, className = '' }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <div className="modal-layer" role="presentation" onMouseDown={onClose}>
      <section className={`modal-card ${className}`} role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-card__close" onClick={onClose} aria-label="Cerrar">
          <X size={19} />
        </button>
        {children}
      </section>
    </div>
  );
}

function SoundToggle({ enabled, onToggle }) {
  return (
    <button className="icon-button icon-button--dark" onClick={onToggle} aria-label={enabled ? 'Apagar sonido' : 'Activar sonido'}>
      {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}

function initialsFor(user, fallback = 'JG') {
  const source = user?.displayName || user?.email || fallback;
  const parts = source.replace(/@.*/, '').split(/\s|\.|-/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : source.slice(0, 2)).toUpperCase();
}

function UserAvatar({ user, size = '', className = '' }) {
  const avatarClass = ['user-avatar', size ? `user-avatar--${size}` : '', className].filter(Boolean).join(' ');
  return (
    <div className={avatarClass}>
      {user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : <span>{initialsFor(user)}</span>}
      <i />
    </div>
  );
}

function createMapPopup(title, detail) {
  const content = document.createElement('div');
  content.className = 'map-popup';
  const titleNode = document.createElement('strong');
  titleNode.textContent = title;
  const detailNode = document.createElement('span');
  detailNode.textContent = detail;
  content.append(titleNode, detailNode);
  return content;
}

function CoachPanel({ profile, city, userMood, activePlan }) {
  const [coach, setCoach] = useState(() => deterministicCoach(profile, city.name));
  const [loading, setLoading] = useState(false);

  useEffect(() => setCoach(deterministicCoach(profile, city.name)), [profile, city.name]);

  const askCoach = async () => {
    setLoading(true);
    try {
      const localStaticPreview = ['localhost', '127.0.0.1'].includes(window.location.hostname) && import.meta.env.VITE_USE_LOCAL_API !== 'true';
      if (localStaticPreview) {
        setCoach(deterministicCoach(profile, city.name));
        return;
      }
      const response = await fetch('/api/aura-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'icebreaker',
          profile: {
            name: profile.name,
            age: profile.age,
            vibe: profile.vibe,
            tags: profile.tags,
            plan: profile.plan,
            area: profile.area,
          },
          userMood,
          city: city.name,
          planContext: activePlan?.title || profile.plan,
        }),
      });
      if (!response.ok) throw new Error('coach_unavailable');
      const data = await response.json();
      const fallback = deterministicCoach(profile, city.name);
      setCoach({
        suggestions: Array.isArray(data.suggestions) && data.suggestions.length ? data.suggestions.slice(0, 3) : fallback.suggestions,
        safetyNote: data.safetyNote || fallback.safetyNote,
        fallback: Boolean(data.fallback),
        provider: data.provider || 'coach',
      });
    } catch {
      setCoach(deterministicCoach(profile, city.name));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="coach-card surface-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">AURA COACH</p>
          <h3>Rompehielos con contexto</h3>
        </div>
        <button className="ai-button" onClick={askCoach} disabled={loading}>
          {loading ? <Loader2 size={16} className="spin" /> : <Bot size={16} />}
          <span>Generar</span>
        </button>
      </div>
      <div className="coach-list">
        {coach.suggestions.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
      <div className="coach-safety">
        <ShieldCheck size={16} />
        <span>{coach.safetyNote}</span>
      </div>
    </section>
  );
}

function LocationCanvas({ city, profilesForCity, plansForCity, onSelectProfile }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const onSelectProfileRef = useRef(onSelectProfile);
  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    onSelectProfileRef.current = onSelectProfile;
  }, [onSelectProfile]);

  useEffect(() => {
    let cancelled = false;
    let loaded = false;
    let fallbackTimer;
    const markers = [];

    const initializeMap = async () => {
      if (!mapRef.current) {
        setMapReady(false);
        setMapFailed(true);
        return;
      }
      try {
        const maplibregl = await import('maplibre-gl');
        if (cancelled || !mapRef.current) return;
        maplibregl.setWorkerUrl(maplibreWorkerUrl);

        const map = new maplibregl.Map({
          container: mapRef.current,
          style: openFreeMapStyle,
          center: [city.center.lng, city.center.lat],
          zoom: 13.4,
          attributionControl: false,
          cooperativeGestures: true,
          pitch: 18,
          bearing: -8,
        });

        mapInstance.current = map;
        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

        fallbackTimer = window.setTimeout(() => {
          if (!cancelled && !loaded) {
            setMapReady(false);
            setMapFailed(true);
          }
        }, 9000);

        const activateMap = () => {
          if (cancelled || loaded) return;
          loaded = true;
          window.clearTimeout(fallbackTimer);

          profilesForCity.slice(0, 5).forEach((item) => {
            const element = document.createElement('button');
            element.type = 'button';
            element.className = 'map-marker map-marker--person';
            element.setAttribute('aria-label', `Ver a ${item.name} en ${item.area}`);
            element.innerHTML = `<span>${item.name.slice(0, 1)}</span><strong>${item.distance}</strong>`;
            element.addEventListener('click', () => onSelectProfileRef.current(item.id));

            const marker = new maplibregl.Marker({ element, anchor: 'bottom' })
              .setLngLat([item.point.lng, item.point.lat])
              .setPopup(
                new maplibregl.Popup({ offset: 20, closeButton: false }).setDOMContent(createMapPopup(`${item.name}, ${item.age}`, `${item.area} · ${item.vibe}`)),
              )
              .addTo(map);
            markers.push(marker);
          });

          plansForCity.slice(0, 5).forEach((plan) => {
            const element = document.createElement('div');
            element.className = 'map-marker map-marker--plan';
            element.innerHTML = '<span>+</span>';
            const marker = new maplibregl.Marker({ element, anchor: 'bottom' })
              .setLngLat([plan.point.lng, plan.point.lat])
              .setPopup(new maplibregl.Popup({ offset: 18, closeButton: false }).setDOMContent(createMapPopup(plan.title, `${plan.area} · ${plan.time}`)))
              .addTo(map);
            markers.push(marker);
          });

          setMapReady(true);
          setMapFailed(false);
          window.setTimeout(() => map.resize(), 120);
        };

        map.once('styledata', () => window.setTimeout(activateMap, 250));
        map.once('load', activateMap);
        map.on('error', () => {
          if (!cancelled && !loaded) setMapReady(false);
        });
      } catch {
        if (!cancelled) {
          setMapReady(false);
          setMapFailed(true);
        }
      }
    };

    initializeMap();
    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      markers.forEach((marker) => marker.remove());
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [city, plansForCity, profilesForCity]);

  const centerMap = () => {
    if (mapInstance.current) {
      mapInstance.current.flyTo({ center: [city.center.lng, city.center.lat], zoom: 13.8, essential: true });
      return;
    }
    onSelectProfileRef.current(profilesForCity[0]?.id);
  };

  return (
    <div className="map-shell">
      <div className={`live-map ${mapReady ? 'is-ready' : ''}`} ref={mapRef} aria-hidden={!mapReady} />
      {mapReady && !mapFailed && <div className="map-grid-overlay" aria-hidden="true" />}
      {(!mapReady || mapFailed) && (
        <div className="map-demo" role="img" aria-label={`Mapa aproximado de ${city.label}`}>
          <div className="map-demo__roads map-demo__roads--one" />
          <div className="map-demo__roads map-demo__roads--two" />
          <div className="map-demo__roads map-demo__roads--three" />
          <div className="map-demo__park">{city.label.toUpperCase()}</div>
          {profilesForCity.slice(0, 4).map((item, index) => (
            <button key={item.id} className={`map-person map-person--${index + 1}`} onClick={() => onSelectProfileRef.current(item.id)} aria-label={`Ver a ${item.name}`}>
              <AvatarArt profile={item} small />
              <span>{item.distance}</span>
            </button>
          ))}
        </div>
      )}
      <button className="map-center" onClick={centerMap} aria-label="Centrar zona">
        <LocateFixed size={20} />
      </button>
      <div className="map-privacy">
        <ShieldCheck size={15} />
        <span>
          <a href="https://openfreemap.org" target="_blank" rel="noreferrer">
            OpenFreeMap
          </a>
          {' · '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            OSM
          </a>
          {' · zonas aproximadas'}
        </span>
      </div>
    </div>
  );
}

function App() {
  const [cityId, setCityId] = useState('cdmx');
  const [timeFilter, setTimeFilter] = useState('Todos');
  const [moodFilter, setMoodFilter] = useState('Todos');
  const [viewMode, setViewMode] = useState('cards');
  const [focusMode, setFocusMode] = useState('explorar');
  const [profileIndex, setProfileIndex] = useState(0);
  const [plans, setPlans] = useState(initialPlans);
  const [joinedPlans, setJoinedPlans] = useState(['photo']);
  const [matches, setMatches] = useState([profiles.find((profileItem) => profileItem.id === 'lau')]);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null);
  const [activeNav, setActiveNav] = useState('discover');
  const [showFilters, setShowFilters] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('aura-sound') === 'on');
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(!hasFirebaseConfig);
  const [authBusy, setAuthBusy] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('auraloop-onboarding-v1'));
  const plansRef = useRef(null);
  const toastTimer = useRef(null);

  const city = useMemo(() => cities.find((item) => item.id === cityId) || cities[0], [cityId]);
  const profilesForCity = useMemo(() => profiles.filter((profileItem) => profileItem.city === city.id), [city.id]);
  const plansForCity = useMemo(() => plans.filter((plan) => plan.city === city.id), [plans, city.id]);

  const filteredProfiles = useMemo(() => {
    const base = profilesForCity.filter((profileItem) => {
      const moodMatch = moodFilter === 'Todos' || profileItem.mood === moodFilter || profileItem.vibe === moodFilter;
      const timeMatch =
        timeFilter === 'Todos' ||
        (timeFilter === 'Ahora' && /Libre|ahora|30 min/i.test(profileItem.status)) ||
        (timeFilter === 'Hoy' && /hoy|Libre/i.test(profileItem.status)) ||
        (timeFilter === 'Esta semana' && /semana|mañana|hoy|Libre/i.test(profileItem.status));
      return moodMatch && timeMatch;
    });
    return base.length ? base : profilesForCity;
  }, [moodFilter, profilesForCity, timeFilter]);

  const profile = filteredProfiles[profileIndex % filteredProfiles.length] || profilesForCity[0] || profiles[0];
  const activePlan = plansForCity.find((plan) => joinedPlans.includes(plan.id)) || plansForCity[0];
  const userName = authUser?.displayName?.split(' ')[0] || 'Explorador';
  const userSubtitle = authUser?.email || 'AuraLoop Demo';
  const userInitials = initialsFor(authUser);
  const mission = useMemo(() => journeyMissions[profileIndex % journeyMissions.length], [profileIndex]);
  const nearbyCount = useMemo(() => {
    const cityBase = profilesForCity.length + plansForCity.length;
    const timeBoost = timeFilter === 'Ahora' ? -2 : timeFilter === 'Esta semana' ? 5 : 1;
    return Math.max(cityBase + timeBoost, 4);
  }, [plansForCity.length, profilesForCity.length, timeFilter]);

  useEffect(() => {
    localStorage.setItem('aura-sound', soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  useEffect(() => setProfileIndex(0), [cityId, moodFilter, timeFilter]);

  useEffect(() => {
    const unsubscribe = subscribeToAuraAuth((user) => {
      setAuthUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authUser) return;
    void upsertAuraUser(authUser, {
      cityId: city.id,
      cityLabel: city.label,
      radius: city.radius,
      updatedFrom: 'auraloop-client',
    });
  }, [authUser, city.id, city.label, city.radius]);

  useEffect(() => {
    if (!showOnboarding) return;
    setModal({ type: 'onboarding' });
  }, [showOnboarding]);

  const notify = (message, tone = 'default') => {
    setToast({ message, tone });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };

  const playTone = (type = 'tap') => {
    if (!soundEnabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const frequencies = type === 'match' ? [440, 660, 880] : type === 'skip' ? [180, 130] : [520, 700];
    oscillator.type = 'sine';
    oscillator.frequency.value = frequencies[0];
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.26);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    frequencies.slice(1).forEach((frequency, index) => {
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + 0.08 * (index + 1));
    });
    oscillator.stop(context.currentTime + 0.28);
  };

  const advance = () => setProfileIndex((current) => (current + 1) % Math.max(filteredProfiles.length, 1));

  const skipProfile = () => {
    playTone('skip');
    notify(`Ocultaste a ${profile.name} por ahora`);
    advance();
  };

  const likeProfile = () => {
    playTone('match');
    setMatches((current) => (current.some((match) => match.id === profile.id) ? current : [profile, ...current]));
    void writeAuraEvent(authUser?.uid, 'aura_given', {
      profileId: profile.id,
      cityId: city.id,
      approximateArea: profile.area,
    });
    setModal({ type: 'match', profile });
    notify(`Aura compatible con ${profile.name}`, 'match');
    advance();
  };

  const waveProfile = () => {
    playTone('tap');
    void writeAuraEvent(authUser?.uid, 'wave_started', {
      profileId: profile.id,
      cityId: city.id,
      approximateArea: profile.area,
    });
    setModal({ type: 'message', profile });
  };

  const togglePlan = (plan) => {
    const joined = joinedPlans.includes(plan.id);
    setJoinedPlans((current) => (joined ? current.filter((id) => id !== plan.id) : [...current, plan.id]));
    void writeAuraEvent(authUser?.uid, joined ? 'plan_left' : 'plan_joined', {
      planId: plan.id,
      cityId: city.id,
      approximateArea: plan.area,
    });
    notify(joined ? `Saliste de ${plan.title}` : `Te uniste a ${plan.title}`);
  };

  const selectProfileFromMap = (profileId) => {
    const index = filteredProfiles.findIndex((item) => item.id === profileId);
    if (index >= 0) {
      setProfileIndex(index);
      setViewMode('cards');
      notify(`Mostrando a ${filteredProfiles[index].name}`);
    }
  };

  const handleNavigation = (target) => {
    setActiveNav(target);
    if (target === 'plans') {
      plansRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      notify(`Mostrando ${plansForCity.length} planes en ${city.name}`);
    }
    if (target === 'matches') setModal({ type: 'matches' });
    if (target === 'profile') setModal({ type: 'user-profile' });
    if (target === 'discover') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onShortcut = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === 'ArrowRight') advance();
      if (event.key === 'ArrowLeft') setProfileIndex((current) => Math.max(current - 1, 0));
      if (event.key === 'a') likeProfile();
      if (event.key === 's') skipProfile();
      if (event.key === 'w') waveProfile();
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [filteredProfiles.length, profile, city.id]);

  const handleGoogleLogin = async () => {
    if (!hasFirebaseConfig) {
      notify('Firebase todavía no está conectado a este deploy');
      return;
    }
    setAuthBusy(true);
    try {
      const result = await signInWithGoogle();
      await upsertAuraUser(result.user, { cityId: city.id, cityLabel: city.label, radius: city.radius, onboardingSource: 'google-oauth' });
      notify(`Bienvenido, ${result.user.displayName?.split(' ')[0] || 'explorador'}`, 'match');
    } catch (error) {
      if (error?.code !== 'auth/popup-closed-by-user') notify('No se pudo conectar Google por ahora');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await signOutAura();
      notify('Sesión cerrada');
    } catch {
      notify('No se pudo cerrar sesión');
    } finally {
      setAuthBusy(false);
    }
  };

  const createPlan = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get('title') || '').trim();
    const area = String(formData.get('area') || city.label).trim();
    const hour = String(formData.get('hour') || '18:30');
    const capacity = Number(formData.get('capacity') || 6);
    const newPlan = {
      id: `custom-${Date.now()}`,
      city: city.id,
      title: title || 'Plan con aura',
      area,
      time: `Próximo · ${hour}`,
      people: 1,
      capacity: Math.min(Math.max(capacity, 2), 12),
      tint: 'lime',
      icon: Sparkles,
      point: city.center,
    };
    setPlans((current) => [newPlan, ...current]);
    setJoinedPlans((current) => [newPlan.id, ...current]);
    void writeAuraEvent(authUser?.uid, 'plan_created', {
      planId: newPlan.id,
      title: newPlan.title,
      cityId: city.id,
      approximateArea: newPlan.area,
    });
    setModal(null);
    notify('Plan creado en modo MVP');
  };

  const compatibility = useMemo(() => Math.round((profile?.aura || 0) / 10), [profile?.aura]);

  return (
    <div className="app-bg">
      <div className="app-shell">
        <div className="aurora-glyph" aria-hidden="true" />
        <header className="topbar">
          <Brand />
          <div className="city-switcher">
            <button className="location-pill" onClick={() => setModal({ type: 'city' })}>
              <span className="location-pill__icon">
                <MapPin size={16} />
              </span>
              <span>
                <strong>{city.label}</strong>
                <small>{city.radius}</small>
              </span>
              <ChevronDown size={15} />
            </button>
          </div>
          <div className="topbar__actions">
            {focusMode === 'explorar' && (
              <span className="focus-chip focus-chip--active">
                <Compass size={14} /> descubrir
              </span>
            )}
            <button className="icon-button icon-button--dark" onClick={() => setModal({ type: 'onboarding' })} aria-label="Abrir experiencia">
              <Cpu size={19} />
            </button>
            <SoundToggle enabled={soundEnabled} onToggle={() => setSoundEnabled((value) => !value)} />
            <button className="icon-button icon-button--dark" onClick={() => notify('Sin notificaciones pendientes')} aria-label="Notificaciones">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <button className={`mini-user ${authUser ? 'is-authenticated' : ''}`} onClick={() => setModal({ type: 'user-profile' })} aria-label="Abrir perfil">
              {authUser?.photoURL ? <img src={authUser.photoURL} alt="" referrerPolicy="no-referrer" /> : <span>{userInitials}</span>}
              <i />
            </button>
          </div>
        </header>

        <main className="dashboard-grid">
          <aside className="side-panel side-panel--left">
            <section className="surface-card mission-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">JOURNEY ENGINE</p>
                  <h3>Misión de hoy</h3>
                </div>
                <span className="journey-state">Foco: {focusMode}</span>
              </div>
              <p className="journey-title">{mission.title}</p>
              <p className="journey-copy">{mission.copy}</p>
              <div className="journey-stats">
                <span>
                  <Target size={14} /> Compatibilidad: {compatibility}
                </span>
                <span>
                  <WandSparkles size={14} /> Coach listo
                </span>
              </div>
              <div className="journey-progress">
                <span style={{ width: `${Math.min(100, 45 + profileIndex * 11)}%` }} />
              </div>
            </section>

            <section className="user-card surface-card">
              <div className="user-card__head">
                <UserAvatar user={authUser} />
                <div>
                  <p className="eyebrow">TU PERFIL</p>
                  <h2>{userName}</h2>
                  <p className="muted">{userSubtitle}</p>
                </div>
                <button className="icon-button icon-button--ghost" onClick={() => setModal({ type: 'user-profile' })} aria-label="Opciones de perfil">
                  <MoreHorizontal size={19} />
                </button>
              </div>
              <div className="aura-score">
                <div className="aura-score__top">
                  <span>
                    <Flame size={17} fill="currentColor" /> Aura semanal
                  </span>
                  <strong>640</strong>
                </div>
                <div className="progress">
                  <span style={{ width: '68%' }} />
                </div>
                <p>
                  Te faltan <strong>60 puntos</strong> para Aura Plata.
                </p>
              </div>
              <div className="stats-row">
                <div>
                  <strong>{joinedPlans.length}</strong>
                  <span>planes</span>
                </div>
                <div>
                  <strong>{matches.length}</strong>
                  <span>matches</span>
                </div>
                <div>
                  <strong>4.9</strong>
                  <span>vibe</span>
                </div>
              </div>
              <div className={`auth-strip ${authUser ? 'is-signed-in' : ''}`}>
                <span>{authUser ? <Database size={17} /> : <ShieldCheck size={17} />}</span>
                <div>
                  <strong>{authUser ? 'Google conectado' : hasFirebaseConfig ? 'Google OAuth listo' : 'Firebase pendiente'}</strong>
                  <p>
                    {authUser
                      ? 'Tu perfil se sincroniza con Firestore.'
                      : hasFirebaseConfig
                        ? 'Conecta tu cuenta para guardar planes y matches.'
                        : 'Agrega variables Firebase para activar usuarios reales.'}
                  </p>
                </div>
                {hasFirebaseConfig && (
                  <button onClick={authUser ? handleSignOut : handleGoogleLogin} disabled={authBusy || !authReady}>
                    {authBusy ? <Loader2 size={15} className="spin" /> : authUser ? <LogOut size={15} /> : <LogIn size={15} />}
                  </button>
                )}
              </div>
            </section>

            <section className="surface-card discovery-settings">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">DESCUBRIMIENTO</p>
                  <h3>Tu mood de hoy</h3>
                </div>
                <button className="icon-button icon-button--ghost" onClick={() => setShowFilters((value) => !value)} aria-label="Filtros">
                  <SlidersHorizontal size={18} />
                </button>
              </div>
              <div className="filter-stack">
                {moodFilters.map((filter) => (
                  <button key={filter} className={`vibe-row ${moodFilter === filter ? 'is-active' : ''}`} onClick={() => setMoodFilter(filter)}>
                    <span className="vibe-row__icon">
                      {filter === 'Todos' && <Sparkles size={17} />}
                      {filter === 'Creativo' && <Palette size={17} />}
                      {filter === 'Café' && <Coffee size={17} />}
                      {filter === 'Música' && <Music2 size={17} />}
                      {filter === 'Fitness' && <Flame size={17} />}
                      {filter === 'Cultura' && <Star size={17} />}
                    </span>
                    <span>{filter}</span>
                    {moodFilter === filter && <Check size={16} />}
                  </button>
                ))}
              </div>
              {showFilters && (
                <div className="inline-filter-card">
                  <label>
                    Distancia máxima <strong>{city.radius.replace('Radio de ', '')}</strong>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    defaultValue="4"
                    onChange={(event) => notify(`Radio ajustado a ${event.target.value} km`)}
                  />
                  <label className="toggle-row">
                    <span>Solo perfiles verificados</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                </div>
              )}
              <button className="text-button" onClick={() => {
                setMoodFilter('Todos');
                setTimeFilter('Todos');
                notify('Filtros restaurados');
              }}>
                Restaurar filtros
              </button>
            </section>
          </aside>

          <section className="discovery-column">
            <div className="focus-chip-row" aria-label="Modo de enfoque">
              {focusModes.map((mode) => (
                <button key={mode} className={focusMode === mode ? 'is-active' : ''} onClick={() => {
                  setFocusMode(mode);
                  notify(`Modo ${mode} activado`);
                }}>
                  {mode}
                </button>
              ))}
            </div>

            <div className="discovery-topline">
              <div>
                <div className="live-label">
                  <i /> {nearbyCount} señales con tu vibe cerca
                </div>
                <h1>
                  ¿Con quién vas a <br />
                  <span>farmear aura hoy?</span>
                </h1>
              </div>
              <div className="view-toggle" aria-label="Cambiar vista">
                <button className={viewMode === 'cards' ? 'is-active' : ''} onClick={() => setViewMode('cards')} aria-label="Vista de tarjetas">
                  <Sparkles size={17} />
                </button>
                <button className={viewMode === 'map' ? 'is-active' : ''} onClick={() => setViewMode('map')} aria-label="Vista de mapa">
                  <Map size={17} />
                </button>
              </div>
            </div>

            <div className="time-filters">
              {timeFilters.map((filter) => (
                <button key={filter} className={timeFilter === filter ? 'is-active' : ''} onClick={() => setTimeFilter(filter)}>
                  {filter}
                </button>
              ))}
              <button className="filter-more" onClick={() => setShowFilters((value) => !value)}>
                <SlidersHorizontal size={15} /> Más
              </button>
            </div>

            {viewMode === 'cards' ? (
              <div className="deck-area">
                <div className="profile-card profile-card--back" aria-hidden="true">
                  <AvatarArt profile={filteredProfiles[(profileIndex + 1) % filteredProfiles.length] || profiles[0]} />
                </div>
                <article className="profile-card profile-card--front">
                  <button
                    className="profile-card__image"
                    onClick={() => setModal({ type: 'profile', profile })}
                    aria-label={`Ver perfil completo de ${profile.name}`}
                  >
                    <AvatarArt profile={profile} />
                    <div className="image-overlay" />
                    <div className="profile-card__top">
                      <span className="verified-pill">
                        <ShieldCheck size={14} /> Verificado
                      </span>
                      <span className="round-menu">
                        <MoreHorizontal size={20} />
                      </span>
                    </div>
                    <div className="profile-card__identity">
                      <div className="identity-main">
                        <div>
                          <h2>
                            {profile.name}, {profile.age}
                          </h2>
                          <p>
                            <MapPin size={15} /> {profile.area} · {profile.distance}
                          </p>
                        </div>
                        <span className="aura-badge">
                          <Zap size={15} fill="currentColor" /> {profile.aura}
                        </span>
                      </div>
                      <div className="status-chip">
                        <i /> {profile.status}
                      </div>
                    </div>
                  </button>
                  <div className="profile-card__content">
                    <div className="profile-vibe-row">
                      <span className="vibe-label">
                        <Sparkles size={15} /> {profile.vibe}
                      </span>
                      <button onClick={() => setModal({ type: 'profile', profile })}>
                        Ver perfil <ChevronRight size={15} />
                      </button>
                    </div>
                    <p className="profile-bio">"{profile.bio}"</p>
                    <div className="tag-row">
                      {profile.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="intent-box">
                      <span className="intent-box__icon">
                        <Navigation size={18} />
                      </span>
                      <div>
                        <small>PLAN IDEAL</small>
                        <strong>{profile.plan}</strong>
                      </div>
                      <ArrowUpRight size={17} />
                    </div>
                    <div className="compat-badge">Compatibilidad con el modo {focusMode}: {compatibility}</div>
                  </div>
                </article>

                <div className="deck-actions" aria-label="Acciones de perfil">
                  <button className="deck-action deck-action--skip" onClick={skipProfile} aria-label="Pasar">
                    <X size={28} />
                  </button>
                  <button className="deck-action deck-action--wave" onClick={waveProfile} aria-label="Enviar saludo">
                    <MessageCircle size={25} />
                  </button>
                  <button className="deck-action deck-action--aura" onClick={likeProfile} aria-label="Dar aura">
                    <Sparkles size={29} />
                  </button>
                </div>
                <div className="action-labels">
                  <span>Pasar (←)</span>
                  <span>Saludar (w)</span>
                  <span>Dar aura (a)</span>
                </div>
              </div>
            ) : (
              <LocationCanvas city={city} profilesForCity={profilesForCity} plansForCity={plansForCity} onSelectProfile={selectProfileFromMap} />
            )}
          </section>

          <aside className="side-panel side-panel--right" ref={plansRef}>
            <section className="plans-section surface-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">CERCA DE TI</p>
                  <h3>Planes con aura</h3>
                </div>
                <button className="mini-link" onClick={() => notify(`Mostrando ${plansForCity.length} planes en ${city.name}`)}>
                  Ver todos
                </button>
              </div>
              <div className="plans-list">
                {plansForCity.map((plan) => {
                  const PlanIcon = plan.icon;
                  const joined = joinedPlans.includes(plan.id);
                  return (
                    <article className={`plan-card plan-card--${plan.tint}`} key={plan.id}>
                      <div className="plan-card__icon">
                        <PlanIcon size={20} />
                      </div>
                      <div className="plan-card__content">
                        <h4>{plan.title}</h4>
                        <p>
                          <MapPin size={13} /> {plan.area}
                        </p>
                        <p>
                          <Clock3 size={13} /> {plan.time}
                        </p>
                        <div className="plan-card__footer">
                          <div className="tiny-avatars">
                            <span>ML</span>
                            <span>NP</span>
                            <span>+{Math.max(plan.people - 2, 1)}</span>
                          </div>
                          <span>
                            {plan.people}/{plan.capacity}
                          </span>
                        </div>
                      </div>
                      <button className={`join-button ${joined ? 'is-joined' : ''}`} onClick={() => togglePlan(plan)} aria-label={joined ? 'Salir del plan' : 'Unirse al plan'}>
                        {joined ? <Check size={17} /> : <Plus size={17} />}
                      </button>
                    </article>
                  );
                })}
              </div>
              <button className="create-plan-button" onClick={() => setModal({ type: 'create-plan' })}>
                <span>
                  <Plus size={18} />
                </span>
                <div>
                  <strong>Crea tu propio plan</strong>
                  <small>Elige lugar, hora y vibe</small>
                </div>
                <ChevronRight size={18} />
              </button>
            </section>

            <section className="matches-card surface-card">
              <div className="section-heading section-heading--compact">
                <div>
                  <p className="eyebrow">NUEVAS CONEXIONES</p>
                  <h3>Matches recientes</h3>
                </div>
                <span className="count-badge">{matches.length}</span>
              </div>
              <div className="match-list">
                {matches.slice(0, 3).map((match) => (
                  <button key={match.id} onClick={() => setModal({ type: 'message', profile: match })}>
                    <AvatarArt profile={match} small />
                    <span>
                      <strong>{match.name}</strong>
                      <small>Listos para hacer plan</small>
                    </span>
                    <Send size={16} />
                  </button>
                ))}
              </div>
              <button className="full-width-link" onClick={() => setModal({ type: 'matches' })}>
                Abrir mensajes <ArrowUpRight size={15} />
              </button>
            </section>

            <CoachPanel profile={profile} city={city} userMood={moodFilter} activePlan={activePlan} />
          </aside>
        </main>

        <nav className="mobile-nav" aria-label="Navegación principal">
          <button className={activeNav === 'discover' ? 'is-active' : ''} onClick={() => handleNavigation('discover')}>
            <Compass size={21} />
            <span>Descubrir</span>
          </button>
          <button className={activeNav === 'plans' ? 'is-active' : ''} onClick={() => handleNavigation('plans')}>
            <CalendarDays size={21} />
            <span>Planes</span>
          </button>
          <button className="mobile-nav__create" onClick={() => setModal({ type: 'create-plan' })} aria-label="Crear plan">
            <Plus size={24} />
          </button>
          <button className={activeNav === 'matches' ? 'is-active' : ''} onClick={() => handleNavigation('matches')}>
            <MessageCircle size={21} />
            <span>Matches</span>
            <i>{matches.length}</i>
          </button>
          <button className={activeNav === 'profile' ? 'is-active' : ''} onClick={() => handleNavigation('profile')}>
            <UserRound size={21} />
            <span>Perfil</span>
          </button>
        </nav>
      </div>

      <Toast toast={toast} />

      {modal?.type === 'profile' && (
        <Modal title={`Perfil de ${modal.profile.name}`} onClose={() => setModal(null)} className="profile-modal">
          <div className="profile-modal__visual">
            <AvatarArt profile={modal.profile} />
          </div>
          <div className="profile-modal__body">
            <span className="verified-pill verified-pill--dark">
              <ShieldCheck size={14} /> Identidad verificada
            </span>
            <h2>
              {modal.profile.name}, {modal.profile.age}
            </h2>
            <p className="profile-modal__location">
              <MapPin size={15} /> {modal.profile.area} · {modal.profile.distance}
            </p>
            <div className="profile-modal__score">
              <Zap size={16} fill="currentColor" /> {modal.profile.aura} aura
            </div>
            <p>{modal.profile.bio}</p>
            <div className="tag-row">
              {modal.profile.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="profile-modal__facts">
              <div>
                <CalendarDays size={17} />
                <span>
                  <small>Disponibilidad</small>
                  <strong>{modal.profile.status}</strong>
                </span>
              </div>
              <div>
                <Navigation size={17} />
                <span>
                  <small>Plan ideal</small>
                  <strong>{modal.profile.plan}</strong>
                </span>
              </div>
              <div>
                <ShieldCheck size={17} />
                <span>
                  <small>Seguridad</small>
                  <strong>Referencias positivas y punto público</strong>
                </span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => {
                setModal(null);
                skipProfile();
              }}>
                <X size={18} /> Pasar
              </button>
              <button className="primary-button" onClick={() => {
                setModal(null);
                waveProfile();
              }}>
                <MessageCircle size={18} /> Saludar
              </button>
              <button className="primary-button primary-button--aura" onClick={() => {
                setModal(null);
                likeProfile();
              }}>
                <Sparkles size={18} /> Dar aura
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal?.type === 'match' && (
        <Modal title="Nuevo match" onClose={() => setModal(null)} className="match-modal">
          <div className="match-modal__logo">
            <Brand compact />
          </div>
          <div className="match-burst">
            <Sparkles size={26} />
          </div>
          <div className="match-faces">
            <UserAvatar user={authUser} size="large" />
            <Heart size={30} fill="currentColor" />
            <AvatarArt profile={modal.profile} small />
          </div>
          <p className="eyebrow">AURA COMPATIBLE</p>
          <h2>
            Tú y {modal.profile.name}
            <br />
            traen la misma vibra.
          </h2>
          <p>Rompe el hielo proponiendo un plan concreto, breve y en un lugar público.</p>
          <button className="primary-button primary-button--wide" onClick={() => setModal({ type: 'message', profile: modal.profile })}>
            <MessageCircle size={18} /> Enviar mensaje
          </button>
          <button className="text-button" onClick={() => setModal(null)}>
            Seguir descubriendo
          </button>
        </Modal>
      )}

      {modal?.type === 'message' && (
        <Modal title={`Mensaje para ${modal.profile.name}`} onClose={() => setModal(null)} className="message-modal">
          <div className="message-modal__head">
            <AvatarArt profile={modal.profile} small />
            <div>
              <h3>{modal.profile.name}</h3>
              <p>
                <i /> Activa ahora
              </p>
            </div>
          </div>
          <div className="chat-preview">
            <span className="chat-preview__date">HOY</span>
            <div className="chat-bubble chat-bubble--other">Vi que también te late {modal.profile.tags[0].toLowerCase()}.</div>
            <div className="chat-suggestion">
              <Sparkles size={16} />
              <span>
                <small>ROMPEHIELOS SUGERIDO</small>"¿Te late {modal.profile.plan.toLowerCase()} esta semana?"
              </span>
              <button
                type="button"
                onClick={(event) => {
                  const input = event.currentTarget.closest('.message-modal')?.querySelector('input');
                  const suggestion = quickReplyTemplates[Math.floor(Math.random() * quickReplyTemplates.length)].replace(
                    '{tag}',
                    modal.profile.tags[0] || modal.profile.plan,
                  );
                  if (input) {
                    input.value = suggestion;
                    input.focus();
                  }
                }}
                aria-label="Sugerencia rápida"
              >
                <WandSparkles size={15} />
              </button>
            </div>
            <div className="quick-replies">
              {quickReplyTemplates.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={(event) => {
                    const input = event.currentTarget.closest('.message-modal')?.querySelector('input');
                    if (input) {
                      input.value = reply.replace('{tag}', modal.profile.tags[0] || modal.profile.plan);
                      input.focus();
                    }
                  }}
                >
                  {reply.replace('{tag}', modal.profile.tags[0] || modal.profile.plan)}
                </button>
              ))}
            </div>
          </div>
          <form
            className="message-form"
            onSubmit={(event) => {
              event.preventDefault();
              void writeAuraEvent(authUser?.uid, 'message_sent', {
                profileId: modal.profile.id,
                cityId: city.id,
                approximateArea: modal.profile.area,
              });
              setModal(null);
              notify(`Mensaje enviado a ${modal.profile.name}`);
            }}
          >
            <input aria-label="Mensaje" placeholder="Escribe algo con aura..." autoFocus />
            <button type="submit" aria-label="Enviar">
              <Send size={18} />
            </button>
          </form>
        </Modal>
      )}

      {modal?.type === 'matches' && (
        <Modal title="Matches" onClose={() => setModal(null)} className="list-modal">
          <p className="eyebrow">CONEXIONES</p>
          <h2>Tus matches</h2>
          <p className="modal-subtitle">Personas con las que ambos eligieron conectar.</p>
          <div className="modal-match-list">
            {matches.map((match) => (
              <button key={match.id} onClick={() => setModal({ type: 'message', profile: match })}>
                <AvatarArt profile={match} small />
                <span>
                  <strong>
                    {match.name}, {match.age}
                  </strong>
                  <small>
                    {match.area} · {match.vibe}
                  </small>
                </span>
                <MessageCircle size={18} />
              </button>
            ))}
          </div>
        </Modal>
      )}

      {modal?.type === 'create-plan' && (
        <Modal title="Crear plan" onClose={() => setModal(null)} className="create-modal">
          <p className="eyebrow">NUEVO PLAN</p>
          <h2>Convoca a tu crew.</h2>
          <p className="modal-subtitle">Los planes MVP se guardan localmente durante esta sesión.</p>
          <form onSubmit={createPlan}>
            <label>
              Nombre del plan
              <input name="title" required defaultValue="Café + ideas raras" />
            </label>
            <div className="form-grid">
              <label>
                Hora
                <input name="hour" type="time" required defaultValue="18:30" />
              </label>
              <label>
                Cupo
                <input name="capacity" type="number" min="2" max="12" defaultValue="6" />
              </label>
            </div>
            <label>
              Zona aproximada
              <select name="area" defaultValue={city.label}>
                <option>{city.label}</option>
                <option>Centro</option>
                <option>Parque público</option>
                <option>Café céntrico</option>
              </select>
            </label>
            <label>
              Vibe
              <select name="vibe" defaultValue={moodFilter}>
                {moodFilters.map((mood) => (
                  <option key={mood}>{mood}</option>
                ))}
              </select>
            </label>
            <div className="public-place-note">
              <ShieldCheck size={17} />
              <span>Para primeros encuentros, AuraLoop prioriza espacios públicos y zonas aproximadas.</span>
            </div>
            <button className="primary-button primary-button--wide" type="submit">
              <Sparkles size={18} /> Publicar plan MVP
            </button>
          </form>
        </Modal>
      )}

      {modal?.type === 'user-profile' && (
        <Modal title="Mi perfil" onClose={() => setModal(null)} className="user-modal">
          <div className="user-modal__hero">
            <UserAvatar user={authUser} size="xl" />
            <button className="camera-button" aria-label="Cambiar foto">
              <Camera size={17} />
            </button>
          </div>
          <h2>{userName}</h2>
          <p className="modal-subtitle">{authUser ? authUser.email : 'Explorador local'} · {city.label}</p>
          <div className="profile-modal__score">
            <Flame size={16} fill="currentColor" /> 640 aura esta semana
          </div>
          <div className={`auth-status-card ${authUser ? 'is-signed-in' : ''}`}>
            <span>{authUser ? <Database size={20} /> : <LogIn size={20} />}</span>
            <div>
              <strong>{authUser ? 'Perfil guardado en Firestore' : hasFirebaseConfig ? 'Conecta Google para guardar tu aura' : 'Firebase Auth pendiente'}</strong>
              <p>
                {authUser
                  ? 'Guardamos email, nombre, foto pública y zona aproximada. Nunca coordenadas exactas.'
                  : hasFirebaseConfig
                    ? 'Usaremos Google OAuth y crearemos tu documento en users/{uid}.'
                    : 'Cuando agregues la config Firebase de AuraLoop, este botón activará OAuth real.'}
              </p>
            </div>
            {hasFirebaseConfig && (
              <button className="secondary-button" onClick={authUser ? handleSignOut : handleGoogleLogin} disabled={authBusy || !authReady}>
                {authBusy ? <Loader2 size={16} className="spin" /> : authUser ? <LogOut size={16} /> : <LogIn size={16} />}
                {authUser ? 'Salir' : 'Google'}
              </button>
            )}
          </div>
          <div className="user-modal__stats">
            <div>
              <strong>{joinedPlans.length}</strong>
              <span>planes</span>
            </div>
            <div>
              <strong>{matches.length}</strong>
              <span>matches</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>vibe</span>
            </div>
          </div>
          <div className="profile-modal__facts">
            <div>
              <Palette size={17} />
              <span>
                <small>Mi vibe</small>
                <strong>Creativo · Música · Café</strong>
              </span>
            </div>
            <div>
              <LocateFixed size={17} />
              <span>
                <small>Radio</small>
                <strong>{city.radius} · ubicación aproximada</strong>
              </span>
            </div>
            <div>
              <ShieldCheck size={17} />
              <span>
                <small>Confianza</small>
                <strong>{authUser ? 'Google OAuth activo' : 'Perfil demo verificado'}</strong>
              </span>
            </div>
            <div>
              <Database size={17} />
              <span>
                <small>Base de usuarios</small>
                <strong>{hasFirebaseConfig ? 'Firestore listo para users/{uid}' : 'Esperando Firebase config'}</strong>
              </span>
            </div>
          </div>
          <button className="primary-button primary-button--wide" onClick={() => {
            setModal(null);
            notify('Modo edición MVP activado');
          }}>
            Editar perfil
          </button>
        </Modal>
      )}

      {modal?.type === 'city' && (
        <Modal title="Elegir ciudad" onClose={() => setModal(null)} className="city-modal">
          <p className="eyebrow">MERCADO LATAM</p>
          <h2>Elige tu zona</h2>
          <div className="city-list">
            {cities.map((item) => (
              <button
                key={item.id}
                className={item.id === city.id ? 'is-active' : ''}
                onClick={() => {
                  setCityId(item.id);
                  setModal(null);
                  notify(`AuraLoop activo en ${item.name}`);
                }}
              >
                <span>
                  <Globe2 size={18} />
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.label}</small>
                </div>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </Modal>
      )}

      {modal?.type === 'onboarding' && (
        <Modal title="Modo viaje" onClose={() => setModal(null)} className="list-modal">
          <div className="journey-onboarding">
            <p className="eyebrow">BIENVENIDO A AURA LOOP</p>
            <h2>Diseñado para encuentros con intención</h2>
            <p className="modal-subtitle">
              Esta versión de demo activa una experiencia: enfoque, descubrimiento rápido, mensajes sugeridos y conexión gradual por modo.
            </p>
            <ol>
              <li>Escoge un enfoque: explorar, conectar u organizar.</li>
              <li>Abre 5 perfiles y deja que la app priorice.</li>
              <li>Usa sugerencias de mensaje + contexto de ubicación pública.</li>
            </ol>
            <button
              className="primary-button primary-button--wide"
              onClick={() => {
                localStorage.setItem('auraloop-onboarding-v1', 'done');
                setShowOnboarding(false);
                setModal(null);
                notify('Modo viaje activado');
              }}
            >
              <Sparkles size={16} /> Entendido, arranquemos
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default App;
