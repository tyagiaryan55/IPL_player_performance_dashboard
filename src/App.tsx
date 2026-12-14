import { useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { matches, players, records, rivalries, seasons, teams } from './data'
import './App.css'

const shorts = (name: string) => teams.find((team) => team.name === name)?.short ?? name.slice(0, 3).toUpperCase()

function Logo() {
  return (
    <Link className="brand" to="/" aria-label="Boundary home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>BOUNDARY</span>
    </Link>
  )
}

function SearchBox({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  return (
    <form className={compact ? 'search compact' : 'search'} onSubmit={(event) => { event.preventDefault(); navigate(`/search?q=${encodeURIComponent(query)}`) }}>
      <span className="search-symbol" aria-hidden="true">⌕</span>
      <input aria-label="Search the IPL universe" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Boundary" />
      {query && <button type="submit" className="search-go" aria-label="Submit search">Go</button>}
    </form>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Discover', '/'], ['Teams', '/teams'], ['Players', '/players'], ['Matches', '/matches'], ['Rivalries', '/rivalries'], ['Records', '/records'], ['Legends', '/legends']]
  return (
    <header className="topbar">
      <Logo />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span /><span /></button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions"><SearchBox compact /><button className="season-pill" onClick={() => document.querySelector<HTMLAnchorElement>('[data-seasons]')?.click()}><span>Season</span><strong>2024</strong></button></div>
      <Link className="seasons-link" data-seasons to="/seasons" aria-label="Season journey" />
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div><Logo /><p>WHERE EVERY INNING HAS A STORY.</p></div>
      <div className="footer-links"><Link to="/teams">Franchises</Link><Link to="/players">Players</Link><Link to="/matches">Matches</Link><Link to="/rivalries">Rivalries</Link></div>
      <p className="source-note">Demonstration archive. Team and career references should be verified against official sources before editorial use.</p>
    </footer>
  )
}

function PageShell({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <><Header /><main className={className}>{children}</main><Footer /></>
}

function Home() {
  const [featured, setFeatured] = useState(0)
  const team = teams[featured]
  return (
    <PageShell>
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=2200&q=90" alt="Cricket stadium under match lights" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">THE IPL UNIVERSE / 2008—2025</p>
          <h1>THE IPL.<br /><em>EVERY STORY.</em><br />EVERY SEASON.</h1>
          <p className="hero-copy">Explore the franchises, players, rivalries, and unforgettable moments that make the Indian Premier League.</p>
          <div className="hero-actions"><Link className="button primary" to="/teams">Explore the Universe</Link><Link className="button ghost" to="/teams">Discover Teams</Link></div>
        </div>
        <aside className="hero-feature">
          <span>FEATURED MOMENT</span>
          <strong>2024 FINAL</strong>
          <p>KKR / SRH · CHENNAI</p>
        </aside>
      </section>

      <section className="universe section-pad">
        <div className="section-kicker"><span>01</span><p>THE UNIVERSE</p></div>
        <div className="universe-grid">
          <h2>One league.<br />Thousands of stories.</h2>
          <div className="stat"><strong>18</strong><span>IPL seasons</span></div>
          <div className="stat"><strong>10</strong><span>Franchises in the modern era</span></div>
          <div className="stat"><strong>1,150+</strong><span>Matches played*</span></div>
          <div className="stat"><strong>175*</strong><span>Highest individual IPL score</span></div>
        </div>
      </section>

      <section className="featured-team">
        <div className="team-copy">
          <p className="eyebrow">FEATURED FRANCHISE</p>
          <h2>{team.name}</h2>
          <p>{team.record}</p>
          <div className="team-meta"><div><span>Titles</span><strong>{team.titles}</strong></div><div><span>Founded</span><strong>{team.founded}</strong></div><div><span>Home</span><strong>{team.city}</strong></div></div>
          <Link className="text-link" to={`/teams/${team.id}`}>Enter {team.short} world →</Link>
        </div>
        <div className="crest-stage" style={{ '--team': team.color, '--team-accent': team.accent } as React.CSSProperties}>
          <span className="crest-lines" />
          <strong>{team.short}</strong>
          <button onClick={() => setFeatured((featured - 1 + teams.length) % teams.length)} aria-label="Previous franchise">←</button>
          <button onClick={() => setFeatured((featured + 1) % teams.length)} aria-label="Next franchise">→</button>
        </div>
      </section>

      <section className="stories section-pad">
        <div className="section-kicker"><span>02</span><p>FROM THE ARCHIVE</p></div>
        <div className="story-heading"><h2>Latest cricket stories</h2><Link to="/records">View the record book →</Link></div>
        <div className="story-grid">
          <article className="story lead"><img src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85" alt="Cricket match" /><div><span>DATA STORY</span><h3>How the IPL changed T20 batting</h3><p>Strike rates, scoring rates and the rise of the 200-run innings.</p></div></article>
          <article className="story"><img src="https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=800&q=85" alt="Cricketer in stadium" /><div><span>THE RIVALRY ROOM</span><h3>When franchise rivalries become folklore</h3></div></article>
          <article className="story"><img src="https://images.unsplash.com/photo-1593341646782-e0b495cff860?auto=format&fit=crop&w=800&q=85" alt="Cricket equipment" /><div><span>PLAYER ARCHIVE</span><h3>The all-round influence of Narine and Russell</h3></div></article>
        </div>
      </section>
    </PageShell>
  )
}

function Teams() {
  const [query, setQuery] = useState('')
  const filtered = teams.filter((team) => team.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE FRANCHISE WORLD" title="Every team has a country." copy="Ten cities. Ten identities. One tournament." />
      <div className="directory-tools"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter franchises" aria-label="Filter franchises" /><span>{filtered.length} franchises</span></div>
      <div className="team-directory">
        {filtered.map((team, index) => (
          <Link to={`/teams/${team.id}`} className="team-row" key={team.id}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div className="mini-crest" style={{ background: team.color, color: team.accent }}>{team.short}</div>
            <h3>{team.name}</h3>
            <p>{team.city}</p>
            <strong>{team.titles} {team.titles === 1 ? 'title' : 'titles'}</strong>
            <b>→</b>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}

function TeamProfile() {
  const { id } = useParams()
  const team = teams.find((item) => item.id === id) ?? teams[0]
  const squad = players.filter((player) => player.team === team.name)
  return (
    <PageShell className="inner-page profile-page">
      <Link className="back-link" to="/teams">← All franchises</Link>
      <div className="profile-hero" style={{ '--team': team.color, '--team-accent': team.accent } as React.CSSProperties}>
        <div><p className="eyebrow">{team.city} / EST. {team.founded}</p><h1>{team.name}</h1><p>{team.venue}</p></div>
        <div className="profile-crest">{team.short}</div>
      </div>
      <div className="profile-stats"><div><span>IPL titles</span><strong>{team.titles}</strong></div><div><span>Franchise</span><strong>{team.short}</strong></div><div><span>Home venue</span><strong>{team.venue}</strong></div></div>
      <section className="profile-section"><div><p className="eyebrow">FRANCHISE RECORD</p><h2>{team.record}</h2></div><div className="career-table"><div><span>Championship history</span><strong>{team.titles}</strong></div><div><span>Founded</span><strong>{team.founded}</strong></div><div><span>City</span><strong>{team.city}</strong></div></div></section>
      {squad.length > 0 && <section className="profile-section"><div><p className="eyebrow">FEATURED PLAYER REFERENCES</p><h2>Names associated with {team.short}</h2></div><div className="related-list">{squad.map((player) => <Link to={`/players/${player.id}`} key={player.id}>{player.name}<span>→</span></Link>)}</div></section>}
    </PageShell>
  )
}

function Players() {
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('All')
  const roles = ['All', ...Array.from(new Set(players.map((player) => player.role)))]
  const filtered = players.filter((player) => (role === 'All' || player.role === role) && `${player.name} ${player.team} ${player.nation}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE PLAYER GALLERY" title="The people behind the game." copy="Careers, records and defining chapters." />
      <div className="directory-tools"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search players" aria-label="Search players" /><select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filter by role">{roles.map((item) => <option key={item}>{item}</option>)}</select><span>{filtered.length} players</span></div>
      <div className="player-gallery">
        {filtered.map((player) => (
          <Link className="player-card" to={`/players/${player.id}`} key={player.id}>
            <img src={player.image} alt="" />
            <div><p>{shorts(player.team)} / {player.nation}</p><h3>{player.name}</h3><span>{player.role}</span></div>
            <b>{player.runs ? `${player.runs.toLocaleString()} runs` : `${player.wickets} wickets`}</b>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}

function PlayerProfile() {
  const { id } = useParams()
  const player = players.find((item) => item.id === id) ?? players[0]
  const chart = player.seasons.slice(-8).map((season, index) => ({ season: String(season).slice(-2), value: Math.round(player.runs / Math.max(player.seasons.length, 1) * (0.55 + (index % 4) * 0.18)) }))
  return (
    <PageShell className="inner-page profile-page">
      <Link className="back-link" to="/players">← Player gallery</Link>
      <div className="player-profile-hero"><img src={player.image} alt={player.name} /><div><p className="eyebrow">{player.nation} / {player.role}</p><h1>{player.name}</h1><p>{player.team}</p><div className="profile-stats compact"><div><span>Matches</span><strong>{player.matches}</strong></div><div><span>Runs</span><strong>{player.runs.toLocaleString()}</strong></div><div><span>Wickets</span><strong>{player.wickets}</strong></div></div></div></div>
      <section className="chart-section"><div><p className="eyebrow">RECENT SEASONS</p><h2>Career journey</h2></div><div className="chart-frame"><ResponsiveContainer width="100%" height={260}><LineChart data={chart}><CartesianGrid stroke="#ddd4c2" /><XAxis dataKey="season" /><YAxis /><Tooltip /><Line type="monotone" dataKey="value" stroke="#c85d35" strokeWidth={3} dot={{ fill: '#173a32', r: 4 }} /></LineChart></ResponsiveContainer></div></section>
      <section className="profile-section"><div><p className="eyebrow">CAREER INDEX</p><h2>Batting and bowling record</h2></div><div className="career-table"><div><span>Highest score</span><strong>{player.high}</strong></div><div><span>Strike rate</span><strong>{player.sr}</strong></div><div><span>Average</span><strong>{player.average}</strong></div><div><span>Best bowling</span><strong>{player.best}</strong></div></div></section>
    </PageShell>
  )
}

function Rivalries() {
  const [selected, setSelected] = useState(rivalries[0])
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE RIVALRY ROOM" title="Some fixtures carry history." copy="Explore the head-to-head archive." />
      <div className="rivalry-layout">
        <aside>{rivalries.map((rivalry) => <button className={selected.id === rivalry.id ? 'active' : ''} onClick={() => setSelected(rivalry)} key={rivalry.id}><span>{rivalry.shortA}</span><b>vs</b><span>{rivalry.shortB}</span></button>)}</aside>
        <section className="rivalry-main">
          <div className="rivalry-title"><div><strong>{selected.shortA}</strong><span>{selected.a}</span></div><em>VS</em><div><strong>{selected.shortB}</strong><span>{selected.b}</span></div></div>
          <div className="rivalry-score"><div><strong>{selected.matches}</strong><span>Matches</span></div><div><strong>{selected.winsA}</strong><span>{selected.shortA} wins</span></div><div><strong>{selected.winsB}</strong><span>{selected.shortB} wins</span></div></div>
          <div className="closest"><span>CLOSEST FINISH</span><p>{selected.closest}</p></div>
          <div className="season-bars">{[2021,2022,2023,2024].map((year, index) => <div key={year}><span>{year}</span><i><b style={{ width: `${55 + index * 8}%` }} /></i></div>)}</div>
        </section>
      </div>
    </PageShell>
  )
}

function Matches() {
  const [season, setSeason] = useState('All')
  const [status, setStatus] = useState('All')
  const filtered = matches.filter((match) => (season === 'All' || match.season === Number(season)) && (status === 'All' || match.status === status))
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="MATCH EXPERIENCE" title="Every fixture, in focus." copy="Schedule, results and match detail." />
      <div className="directory-tools"><select value={season} onChange={(event) => setSeason(event.target.value)} aria-label="Filter by season"><option>All</option><option>2024</option><option>2025</option></select><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Completed</option><option>Upcoming</option></select><span>{filtered.length} matches</span></div>
      <div className="match-list">{filtered.map((match) => <Link className="match-row" to={`/matches/${match.id}`} key={match.id}><div><span>{match.date}</span><b>{match.season}</b></div><div className="match-teams"><strong>{shorts(match.teamA)}</strong><i>vs</i><strong>{shorts(match.teamB)}</strong></div><p>{match.venue}</p><span className={`status ${match.status.toLowerCase()} `}>{match.status}</span><b>→</b></Link>)}</div>
    </PageShell>
  )
}

function MatchProfile() {
  const { id } = useParams()
  const match = matches.find((item) => item.id === id) ?? matches[0]
  const runs = [9,14,11,18,12,16,8,19,15,17,13,20]
  return (
    <PageShell className="inner-page profile-page">
      <Link className="back-link" to="/matches">← Match explorer</Link>
      <div className="match-hero"><p>{match.season} / {match.date}</p><div><strong>{shorts(match.teamA)}</strong><span>{match.scoreA}</span><em>vs</em><span>{match.scoreB}</span><strong>{shorts(match.teamB)}</strong></div><h1>{match.result}</h1><p>{match.venue}</p></div>
      <section className="chart-section"><div><p className="eyebrow">MATCH FLOW</p><h2>Scoring momentum</h2></div><div className="chart-frame"><ResponsiveContainer width="100%" height={280}><BarChart data={runs.map((value, index) => ({ over: index + 1, runs: value }))}><CartesianGrid stroke="#ddd4c2" /><XAxis dataKey="over" /><YAxis /><Tooltip /><Bar dataKey="runs" fill="#c85d35" /></BarChart></ResponsiveContainer></div></section>
      <div className="match-summary"><div><span>Result</span><strong>{match.result}</strong></div><div><span>Venue</span><strong>{match.venue}</strong></div><div><span>Status</span><strong>{match.status}</strong></div></div>
    </PageShell>
  )
}

function Seasons() {
  const [year, setYear] = useState(seasons[0].year)
  const season = seasons.find((item) => item.year === year) ?? seasons[0]
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="IPL SEASON JOURNEY" title="A season leaves a mark." copy="Champions, leaders and defining records." />
      <div className="season-selector">{seasons.map((item) => <button className={year === item.year ? 'active' : ''} onClick={() => setYear(item.year)} key={item.year}>{item.year}</button>)}</div>
      <div className="season-hero"><div><p>IPL {season.year}</p><h2>{season.champion}</h2><span>Champion</span></div><div><p>Runner-up</p><h3>{season.runnerUp}</h3></div></div>
      <div className="season-stats"><div><span>Matches</span><strong>{season.matches}</strong></div><div><span>Orange Cap</span><strong>{season.orange}</strong></div><div><span>Purple Cap</span><strong>{season.purple}</strong></div><div><span>Highest team score</span><strong>{season.highScore}</strong></div></div>
      <div className="final-result"><p>THE FINAL</p><h2>{season.final}</h2></div>
    </PageShell>
  )
}

function Legends() {
  const legends = players.concat([
    { id: 'gayle', name: 'Chris Gayle', role: 'Opening batter', team: 'Royal Challengers Bengaluru', nation: 'West Indies', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=85', matches: 142, runs: 4997, wickets: 18, sr: 148.96, average: 39.66, high: 175, best: '2/21', seasons: [2009,2010,2011,2012,2013,2014,2015,2016,2017,2018] },
  ])
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE LEGACY COLLECTION" title="THE PLAYERS WHO BUILT THE IPL." copy="Defining careers, preserved beyond one season." />
      <div className="legend-feature"><img src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=85" alt="Cricket legend feature" /><div><p>FEATURED LEGACY</p><h2>MS Dhoni</h2><span>Chennai Super Kings / Wicketkeeper-captain</span><p>Five IPL titles with Chennai, 2008–present. Dhoni remains one of the tournament's defining leaders.</p><Link className="text-link" to="/players/dhoni">Explore the Dhoni story →</Link></div></div>
      <div className="legend-list">{legends.slice(0, 8).map((player) => <Link to={`/players/${player.id}`} key={player.id}><span>{player.name}</span><b>{player.nation}</b><em>{player.role}</em><i>→</i></Link>)}</div>
    </PageShell>
  )
}

function Records() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...Array.from(new Set(records.map((record) => record.category)))]
  const filtered = records.filter((record) => category === 'All' || record.category === category)
  const [query, setQuery] = useState('')
  const searched = filtered.filter((record) => `${record.title} ${record.holder}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE RECORD BOOK" title="The marks that matter." copy="A clear index of landmark IPL records." />
      <div className="directory-tools"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records" /><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select><span>{searched.length} records</span></div>
      <div className="record-list">{searched.map((record) => <article key={record.title}><span>{record.category}</span><h3>{record.title}</h3><strong>{record.value}</strong><p>{record.holder}</p><small>{record.reference}</small></article>)}</div>
    </PageShell>
  )
}

function Lab() {
  const chartData = [{ name: 'Powerplay', runs: 48 }, { name: 'Middle', runs: 92 }, { name: 'Death', runs: 65 }]
  const [first, setFirst] = useState('Virat Kohli')
  const [second, setSecond] = useState('Rohit Sharma')
  const playerOne = players.find((player) => player.name === first) ?? players[0]
  const playerTwo = players.find((player) => player.name === second) ?? players[2]
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="THE CRICKET LAB" title="Read the numbers differently." copy="Explore batting, bowling and team phases." />
      <div className="lab-layout"><section><p className="eyebrow">BATTING ANALYSIS</p><h2>Scoring by phase</h2><div className="chart-frame"><ResponsiveContainer width="100%" height={300}><BarChart data={chartData}><CartesianGrid stroke="#ddd4c2" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="runs" fill="#173a32" /></BarChart></ResponsiveContainer></div></section><aside><p className="eyebrow">ADVANCED COMPARISON</p><h2>Player index</h2><select value={first} onChange={(event) => setFirst(event.target.value)}>{players.map((player) => <option key={player.id}>{player.name}</option>)}</select><select value={second} onChange={(event) => setSecond(event.target.value)}>{players.map((player) => <option key={player.id}>{player.name}</option>)}</select><div className="comparison"><div><strong>{playerOne.runs.toLocaleString()}</strong><span>{playerOne.name}</span></div><div><strong>{playerTwo.runs.toLocaleString()}</strong><span>{playerTwo.name}</span></div></div></aside></div>
    </PageShell>
  )
}

function Venues() {
  const venues = [
    { name: 'Wankhede Stadium', city: 'Mumbai', capacity: '32,000', team: 'Mumbai Indians' },
    { name: 'M. A. Chidambaram Stadium', city: 'Chennai', capacity: '38,000', team: 'Chennai Super Kings' },
    { name: 'M. Chinnaswamy Stadium', city: 'Bengaluru', capacity: '40,000', team: 'Royal Challengers Bengaluru' },
    { name: 'Eden Gardens', city: 'Kolkata', capacity: '68,000', team: 'Kolkata Knight Riders' },
  ]
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="VENUE EXPLORER" title="The grounds that shaped the IPL." copy="Stadium identity and verified capacity." />
      <div className="venue-grid">{venues.map((venue) => <article key={venue.name}><p>{venue.city}</p><h3>{venue.name}</h3><div><span>Capacity</span><strong>{venue.capacity}</strong></div><div><span>Franchise</span><strong>{venue.team}</strong></div></article>)}</div>
    </PageShell>
  )
}

function SearchPage() {
  const params = new URLSearchParams(window.location.search)
  const query = params.get('q')?.trim().toLowerCase() ?? ''
  const results = useMemo(() => [
    ...teams.map((team) => ({ label: team.name, category: 'Team', to: `/teams/${team.id}` })),
    ...players.map((player) => ({ label: player.name, category: 'Player', to: `/players/${player.id}` })),
    ...matches.map((match) => ({ label: `${match.teamA} vs ${match.teamB}`, category: 'Match', to: `/matches/${match.id}` })),
    ...seasons.map((season) => ({ label: `IPL ${season.year}`, category: 'Season', to: '/seasons' })),
    ...rivalries.map((rivalry) => ({ label: `${rivalry.a} vs ${rivalry.b}`, category: 'Rivalry', to: '/rivalries' })),
  ].filter((item) => !query || item.label.toLowerCase().includes(query)), [query])
  return (
    <PageShell className="inner-page">
      <PageHead eyebrow="GLOBAL SEARCH" title={query ? `Results for “${query}”` : 'Search the IPL universe'} copy="Players, teams, matches, seasons and rivalries." />
      <SearchBox />
      {results.length ? <div className="search-results">{results.map((result) => <Link key={`${result.category}-${result.label}`} to={result.to}><span>{result.category}</span><strong>{result.label}</strong><b>→</b></Link>)}</div> : <div className="empty-state"><h2>No results found</h2><p>Try a team, player or season name.</p></div>}
    </PageShell>
  )
}

function PageHead({ eyebrow, title, copy }: { eyebrow: string, title: string, copy: string }) {
  return <header className="page-head"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></header>
}

function NotFound() {
  return <PageShell className="inner-page"><div className="empty-state"><p className="eyebrow">404</p><h1>This story is not in the archive.</h1><Link className="text-link" to="/">Return to Boundary →</Link></div></PageShell>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/teams/:id" element={<TeamProfile />} />
        <Route path="/players" element={<Players />} />
        <Route path="/players/:id" element={<PlayerProfile />} />
        <Route path="/rivalries" element={<Rivalries />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/:id" element={<MatchProfile />} />
        <Route path="/seasons" element={<Seasons />} />
        <Route path="/legends" element={<Legends />} />
        <Route path="/records" element={<Records />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
