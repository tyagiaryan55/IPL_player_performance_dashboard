export type Team = {
  id: string
  name: string
  short: string
  city: string
  venue: string
  founded: number
  titles: number
  color: string
  accent: string
  record: string
}

export type Player = {
  id: string
  name: string
  role: string
  team: string
  nation: string
  image: string
  matches: number
  runs: number
  wickets: number
  sr: number
  average: number
  high: number
  best: string
  seasons: number[]
}

export const teams: Team[] = [
  { id: 'csk', name: 'Chennai Super Kings', short: 'CSK', city: 'Chennai', venue: 'M. A. Chidambaram Stadium', founded: 2008, titles: 5, color: '#F0B323', accent: '#184C9C', record: 'Chennai has won 5 IPL titles: 2010, 2011, 2018, 2021 and 2023.' },
  { id: 'mi', name: 'Mumbai Indians', short: 'MI', city: 'Mumbai', venue: 'Wankhede Stadium', founded: 2008, titles: 5, color: '#1768AC', accent: '#D7A32D', record: 'Mumbai has won 5 IPL titles: 2013, 2015, 2017, 2019 and 2020.' },
  { id: 'rcb', name: 'Royal Challengers Bengaluru', short: 'RCB', city: 'Bengaluru', venue: 'M. Chinnaswamy Stadium', founded: 2008, titles: 1, color: '#B51F32', accent: '#171717', record: 'RCB won its first IPL title in 2025.' },
  { id: 'kkr', name: 'Kolkata Knight Riders', short: 'KKR', city: 'Kolkata', venue: 'Eden Gardens', founded: 2008, titles: 3, color: '#3C246A', accent: '#D4AF37', record: 'Kolkata won IPL titles in 2012, 2014 and 2024.' },
  { id: 'rr', name: 'Rajasthan Royals', short: 'RR', city: 'Jaipur', venue: 'Sawai Mansingh Stadium', founded: 2008, titles: 1, color: '#E83E80', accent: '#174A85', record: 'Rajasthan won the inaugural IPL season in 2008.' },
  { id: 'srh', name: 'Sunrisers Hyderabad', short: 'SRH', city: 'Hyderabad', venue: 'Rajiv Gandhi International Stadium', founded: 2013, titles: 1, color: '#F26722', accent: '#161616', record: 'Sunrisers won the IPL title in 2016.' },
  { id: 'dc', name: 'Delhi Capitals', short: 'DC', city: 'Delhi', venue: 'Arun Jaitley Stadium', founded: 2008, titles: 0, color: '#2872B8', accent: '#E43A47', record: 'Delhi reached the IPL final for the first time in 2020.' },
  { id: 'pbks', name: 'Punjab Kings', short: 'PBKS', city: 'Chandigarh', venue: 'Maharaja Yadavindra Singh Stadium', founded: 2008, titles: 0, color: '#ED1C24', accent: '#B7B7B7', record: 'Punjab Kings reached the final in 2008 and 2025.' },
  { id: 'gt', name: 'Gujarat Titans', short: 'GT', city: 'Ahmedabad', venue: 'Narendra Modi Stadium', founded: 2022, titles: 1, color: '#1C2935', accent: '#C69A56', record: 'Gujarat won the title in their debut 2022 season.' },
  { id: 'lsg', name: 'Lucknow Super Giants', short: 'LSG', city: 'Lucknow', venue: 'BRSABV Ekana Cricket Stadium', founded: 2022, titles: 0, color: '#59C5F2', accent: '#EE4D64', record: 'Lucknow reached the playoffs in each of their first three seasons.' },
]

export const players: Player[] = [
  { id: 'kohli', name: 'Virat Kohli', role: 'Top-order batter', team: 'Royal Challengers Bengaluru', nation: 'India', image: 'https://images.unsplash.com/photo-1629285483773-6b5cde2171d1?auto=format&fit=crop&w=900&q=85', matches: 267, runs: 8661, wickets: 4, sr: 132.86, average: 39.55, high: 113, best: '2/25', seasons: [2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'dhoni', name: 'MS Dhoni', role: 'Wicketkeeper-batter', team: 'Chennai Super Kings', nation: 'India', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=85', matches: 278, runs: 5439, wickets: 0, sr: 137.45, average: 39.13, high: 84, best: '-', seasons: [2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'rohit', name: 'Rohit Sharma', role: 'Top-order batter', team: 'Mumbai Indians', nation: 'India', image: 'https://images.unsplash.com/photo-1593341646782-e0b495cff860?auto=format&fit=crop&w=900&q=85', matches: 272, runs: 6630, wickets: 15, sr: 131.18, average: 32.18, high: 109, best: '4/6', seasons: [2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'warner', name: 'David Warner', role: 'Opening batter', team: 'Delhi Capitals', nation: 'Australia', image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=900&q=85', matches: 184, runs: 6567, wickets: 0, sr: 139.77, average: 40.54, high: 126, best: '-', seasons: [2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024] },
  { id: 'bumrah', name: 'Jasprit Bumrah', role: 'Fast bowler', team: 'Mumbai Indians', nation: 'India', image: 'https://images.unsplash.com/photo-1626248801379-51a0748a5f96?auto=format&fit=crop&w=900&q=85', matches: 133, runs: 65, wickets: 168, sr: 119.0, average: 22.88, high: 16, best: '5/21', seasons: [2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'russell', name: 'Andre Russell', role: 'All-rounder', team: 'Kolkata Knight Riders', nation: 'West Indies', image: 'https://images.unsplash.com/photo-1629285483773-6b5cde2171d1?auto=format&fit=crop&w=900&q=85', matches: 127, runs: 2651, wickets: 123, sr: 174.16, average: 31.93, high: 88, best: '5/15', seasons: [2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'narine', name: 'Sunil Narine', role: 'All-rounder', team: 'Kolkata Knight Riders', nation: 'West Indies', image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=900&q=85', matches: 175, runs: 1588, wickets: 180, sr: 168.9, average: 15.57, high: 109, best: '5/19', seasons: [2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
  { id: 'chahal', name: 'Yuzvendra Chahal', role: 'Leg-spin bowler', team: 'Punjab Kings', nation: 'India', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=85', matches: 159, runs: 39, wickets: 205, sr: 96.0, average: 22.44, high: 8, best: '5/40', seasons: [2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025] },
]

export const seasons = [
  { year: 2024, champion: 'Kolkata Knight Riders', runnerUp: 'Sunrisers Hyderabad', orange: 'Virat Kohli', purple: 'Harshal Patel', matches: 74, highScore: 287, final: 'KKR won by 8 wickets' },
  { year: 2023, champion: 'Chennai Super Kings', runnerUp: 'Gujarat Titans', orange: 'Shubman Gill', purple: 'Mohammed Shami', matches: 74, highScore: 257, final: 'CSK won by 5 wickets (DLS)' },
  { year: 2022, champion: 'Gujarat Titans', runnerUp: 'Rajasthan Royals', orange: 'Jos Buttler', purple: 'Yuzvendra Chahal', matches: 74, highScore: 222, final: 'GT won by 7 wickets' },
  { year: 2021, champion: 'Chennai Super Kings', runnerUp: 'Kolkata Knight Riders', orange: 'Ruturaj Gaikwad', purple: 'Harshal Patel', matches: 60, highScore: 219, final: 'CSK won by 27 runs' },
]

export const rivalries = [
  { id: 'mi-csk', a: 'Mumbai Indians', b: 'Chennai Super Kings', shortA: 'MI', shortB: 'CSK', matches: 38, winsA: 20, winsB: 18, closest: 'Mumbai won by 1 run in 2019' },
  { id: 'rcb-csk', a: 'Royal Challengers Bengaluru', b: 'Chennai Super Kings', shortA: 'RCB', shortB: 'CSK', matches: 33, winsA: 11, winsB: 21, closest: 'RCB won by 1 run in 2019' },
  { id: 'mi-rcb', a: 'Mumbai Indians', b: 'Royal Challengers Bengaluru', shortA: 'MI', shortB: 'RCB', matches: 34, winsA: 19, winsB: 15, closest: 'Mumbai won by 6 runs in 2017' },
  { id: 'kkr-rcb', a: 'Kolkata Knight Riders', b: 'Royal Challengers Bengaluru', shortA: 'KKR', shortB: 'RCB', matches: 35, winsA: 21, winsB: 14, closest: 'Kolkata won by 4 runs in 2024' },
]

export const matches = [
  { id: 'm1', season: 2024, date: '26 May 2024', teamA: 'Kolkata Knight Riders', teamB: 'Sunrisers Hyderabad', venue: 'MA Chidambaram Stadium', result: 'Kolkata Knight Riders won by 8 wickets', status: 'Completed', scoreA: '114/2 (10.3)', scoreB: '113 (18.3)' },
  { id: 'm2', season: 2024, date: '21 Apr 2024', teamA: 'Sunrisers Hyderabad', teamB: 'Royal Challengers Bengaluru', venue: 'M. Chinnaswamy Stadium', result: 'Sunrisers Hyderabad won by 25 runs', status: 'Completed', scoreA: '287/3 (20)', scoreB: '262/7 (20)' },
  { id: 'm3', season: 2024, date: '23 Mar 2024', teamA: 'Royal Challengers Bengaluru', teamB: 'Chennai Super Kings', venue: 'M. Chinnaswamy Stadium', result: 'Chennai Super Kings won by 6 wickets', status: 'Completed', scoreA: '173/6 (20)', scoreB: '176/4 (18.4)' },
  { id: 'm4', season: 2025, date: 'TBA', teamA: 'Mumbai Indians', teamB: 'Chennai Super Kings', venue: 'Wankhede Stadium', result: 'Schedule to be announced', status: 'Upcoming', scoreA: '-', scoreB: '-' },
]

export const records = [
  { category: 'Batting', title: 'Most IPL runs', holder: 'Virat Kohli', value: '8,661', reference: 'Completed matches through 2025' },
  { category: 'Batting', title: 'Highest individual score', holder: 'Chris Gayle', value: '175*', reference: 'Royal Challengers Bengaluru vs Pune Warriors, 2013' },
  { category: 'Bowling', title: 'Most IPL wickets', holder: 'Yuzvendra Chahal', value: '205', reference: 'Completed matches through 2025' },
  { category: 'Team', title: 'Highest team total', holder: 'Sunrisers Hyderabad', value: '287/3', reference: 'vs Royal Challengers Bengaluru, 2024' },
  { category: 'Fielding', title: 'Most IPL catches', holder: 'Virat Kohli', value: '115+', reference: 'Career record update varies by database' },
]
