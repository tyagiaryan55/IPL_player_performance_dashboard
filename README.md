# BOUNDARY - The IPL Universe

BOUNDARY is a premium, editorial-style IPL cricket experience built with React, TypeScript and Vite. It combines team discovery, player profiles, rivalries, match details, season history, records, venue information and global search in one responsive digital archive.

**Tagline:** WHERE EVERY INNING HAS A STORY.

## Highlights

- Premium sports-media visual identity
- Responsive desktop, tablet and mobile layouts
- Franchise directory and individual franchise profiles
- Player gallery and player career profiles
- Interactive rivalry room
- Match explorer and match scorecard views
- IPL season journey and season statistics
- Legacy collection with an MS Dhoni feature
- Searchable and filterable record book
- Cricket Lab player comparison and Recharts visualizations
- Stadium and venue explorer
- Global search across teams, players, matches, seasons and rivalries
- Functional navigation, filtering, season selection and route-based detail pages

## Tech Stack

- React 19
- TypeScript
- Vite 8
- React Router
- Recharts
- CSS3
- Google Fonts
- Unsplash editorial imagery

## Local Dataset

The project includes a structured demonstration IPL dataset in `src/data.ts`. The dataset contains:

- Teams
- Players
- Seasons
- Rivalries
- Matches
- Record categories
- Franchise and player relationships

The data is intentionally labeled as a demonstration archive. Statistical values and historical references should be verified against official IPL, ESPNcricinfo or Cricbuzz sources before publication or production use.

No invented live scores or delivery-by-delivery commentary are presented. Match flow charts are demonstration visualizations, not claimed ball-by-ball records.

## Routes

| Route | Description |
|---|---|
| `/` | Homepage, universe overview and featured franchise |
| `/teams` | Franchise directory |
| `/teams/:id` | Individual franchise profile |
| `/players` | Player gallery and role filters |
| `/players/:id` | Individual player profile |
| `/rivalries` | Interactive rivalry explorer |
| `/matches` | Match schedule and results |
| `/matches/:id` | Match detail and scoring visualization |
| `/seasons` | Season journeys and season statistics |
| `/legends` | IPL legacy collection |
| `/records` | Interactive record book |
| `/lab` | Statistical comparisons and charts |
| `/venues` | Venue explorer |
| `/search?q=...` | Global search |

## Run Locally

Requirements:

- Node.js 20 or later
- npm

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Build and Preview

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Project Structure

```text
src/
  App.tsx       Application routes and page components
  App.css       Complete responsive visual system
  data.ts       Structured IPL demonstration dataset
  index.css     Global base styles
  main.tsx      React entry point
public/
  favicon.svg   BOUNDARY brand favicon
screenshots/    Desktop and mobile screenshots
```

## Desktop Screenshots

### Homepage

![BOUNDARY homepage](./screenshots/home.png)

### Franchise World

![Franchise directory](./screenshots/teams.png)

### Franchise Profile

![Chennai Super Kings profile](./screenshots/teams-csk.png)

### Player Gallery

![IPL player gallery](./screenshots/players.png)

### Player Profile

![MS Dhoni player profile](./screenshots/players-dhoni.png)

### Rivalry Room

![IPL rivalry explorer](./screenshots/rivalries.png)

### Match Explorer

![Match explorer](./screenshots/matches.png)

### Match Detail

![Match scorecard and match flow](./screenshots/matches-m1.png)

### Season Journey

![IPL season journey](./screenshots/seasons.png)

### Legacy Collection

![IPL legends archive](./screenshots/legends.png)

### Record Book

![IPL record book](./screenshots/records.png)

### Cricket Lab

![Cricket Lab charts and comparisons](./screenshots/lab.png)

### Venue Explorer

![IPL venue explorer](./screenshots/venues.png)

### Global Search

![Global search results](./screenshots/search.png)

## Mobile Screenshot

### Homepage

![BOUNDARY mobile homepage](./screenshots/mobile-home.png)
