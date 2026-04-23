const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// ── In-memory data store (replace with a DB like MongoDB/PostgreSQL in production) ──

let users = [
  {
    id: 1,
    name: 'Anika Sharma',
    email: 'anika@example.com',
    password: 'password123', // In production, hash with bcrypt
    role: 'fan',
    avatar: 'https://i.pravatar.cc/80?img=47',
    city: 'Mumbai',
  },
  {
    id: 2,
    name: 'Rohan Mehra',
    email: 'rohan@example.com',
    password: 'password123',
    role: 'artist',
    avatar: 'https://i.pravatar.cc/80?img=33',
    city: 'Delhi',
    genre: 'Indie Rock',
    fee: '₹25,000',
  },
];

let gigs = [
  {
    id: 1,
    title: 'Midnight Echoes Live',
    artist: 'Rohan Mehra',
    artistId: 2,
    avatar: 'https://i.pravatar.cc/80?img=33',
    city: 'Mumbai',
    venue: 'Blue Frog',
    date: '15 Jun 2025',
    price: '₹999',
    pledgeGoal: 200,
    pledged: 140,
    status: 'live',
    genre: 'Indie',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
  },
  {
    id: 2,
    title: 'Carnatic Fusion Night',
    artist: 'Priya Krishnan',
    artistId: 3,
    avatar: 'https://i.pravatar.cc/80?img=44',
    city: 'Bangalore',
    venue: 'Humming Tree',
    date: '20 Jun 2025',
    price: '₹799',
    pledgeGoal: 150,
    pledged: 90,
    status: 'live',
    genre: 'Classical',
    img: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80',
  },
];

let pledges = [];
let campaigns = [
  {
    id: 1,
    artistName: 'Nucleya',
    city: 'Hyderabad',
    goal: 500,
    pledged: 342,
    amount: '₹3,42,000',
    status: 'active',
  },
];

let nextId = {
  users: 10,
  gigs: 10,
  pledges: 10,
  campaigns: 10,
};

// ─── AUTH ROUTES ───────────────────────────────────────────

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role, city, genre } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'Please fill all required fields.' });
  }
  const exists = users.find((u) => u.email === email);
  if (exists) return res.status(409).json({ error: 'Email already registered.' });

  const newUser = {
    id: nextId.users++,
    name,
    email,
    password, // Hash with bcrypt in production!
    role,
    avatar: `https://i.pravatar.cc/80?img=${nextId.users}`,
    city: city || '',
    genre: genre || '',
  };
  users.push(newUser);
  const { password: _, ...safeUser } = newUser;
  res.status(201).json({ message: 'Account created!', user: safeUser });
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid email or password.' });
  const { password: _, ...safeUser } = user;
  res.json({ message: 'Login successful!', user: safeUser });
});

// ─── GIG ROUTES ────────────────────────────────────────────

// GET /api/gigs — get all gigs (optional ?city=Mumbai&genre=Indie)
app.get('/api/gigs', (req, res) => {
  let result = [...gigs];
  if (req.query.city && req.query.city !== 'all') {
    result = result.filter((g) => g.city.toLowerCase() === req.query.city.toLowerCase());
  }
  if (req.query.genre) {
    result = result.filter((g) => g.genre.toLowerCase() === req.query.genre.toLowerCase());
  }
  res.json(result);
});

// GET /api/gigs/:id
app.get('/api/gigs/:id', (req, res) => {
  const gig = gigs.find((g) => g.id === parseInt(req.params.id));
  if (!gig) return res.status(404).json({ error: 'Gig not found.' });
  res.json(gig);
});

// POST /api/gigs — create a gig (artist only)
app.post('/api/gigs', (req, res) => {
  const { title, city, venue, date, price, pledgeGoal, genre, artistId, artist, avatar } = req.body;
  if (!title || !city || !venue || !date) {
    return res.status(400).json({ error: 'Title, city, venue, and date are required.' });
  }
  const newGig = {
    id: nextId.gigs++,
    title, city, venue, date,
    price: price || '₹999',
    pledgeGoal: parseInt(pledgeGoal) || 100,
    pledged: 0,
    status: 'live',
    genre: genre || 'Music',
    artistId: artistId || null,
    artist: artist || 'Unknown Artist',
    avatar: avatar || 'https://i.pravatar.cc/80?img=1',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
  };
  gigs.push(newGig);
  res.status(201).json({ message: 'Gig created!', gig: newGig });
});

// PUT /api/gigs/:id — update a gig
app.put('/api/gigs/:id', (req, res) => {
  const idx = gigs.findIndex((g) => g.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Gig not found.' });
  gigs[idx] = { ...gigs[idx], ...req.body, id: gigs[idx].id };
  res.json({ message: 'Gig updated!', gig: gigs[idx] });
});

// DELETE /api/gigs/:id
app.delete('/api/gigs/:id', (req, res) => {
  const idx = gigs.findIndex((g) => g.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Gig not found.' });
  gigs.splice(idx, 1);
  res.json({ message: 'Gig removed.' });
});

// ─── PLEDGE ROUTES ─────────────────────────────────────────

// POST /api/gigs/:id/pledge — fan pledges for a gig
app.post('/api/gigs/:id/pledge', (req, res) => {
  const gig = gigs.find((g) => g.id === parseInt(req.params.id));
  if (!gig) return res.status(404).json({ error: 'Gig not found.' });
  if (gig.pledged >= gig.pledgeGoal) {
    return res.status(400).json({ error: 'Pledge goal already reached!' });
  }
  const { userId, userName } = req.body;
  const pledge = {
    id: nextId.pledges++,
    gigId: gig.id,
    userId: userId || null,
    userName: userName || 'Anonymous Fan',
    createdAt: new Date().toISOString(),
  };
  pledges.push(pledge);
  gig.pledged = Math.min(gig.pledged + 1, gig.pledgeGoal);
  res.status(201).json({ message: 'Pledged successfully!', pledge, gig });
});

// GET /api/pledges?userId=1 — get pledges by user
app.get('/api/pledges', (req, res) => {
  if (req.query.userId) {
    const userPledges = pledges.filter((p) => p.userId === parseInt(req.query.userId));
    return res.json(userPledges);
  }
  res.json(pledges);
});

// ─── CAMPAIGN ROUTES ───────────────────────────────────────

// GET /api/campaigns
app.get('/api/campaigns', (req, res) => {
  res.json(campaigns);
});

// POST /api/campaigns — fan starts a demand campaign
app.post('/api/campaigns', (req, res) => {
  const { artistName, city, goal, amount } = req.body;
  if (!artistName || !city) {
    return res.status(400).json({ error: 'Artist name and city are required.' });
  }
  const newCampaign = {
    id: nextId.campaigns++,
    artistName, city,
    goal: parseInt(goal) || 200,
    pledged: 1,
    amount: amount || '₹0',
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  campaigns.push(newCampaign);
  res.status(201).json({ message: 'Campaign started!', campaign: newCampaign });
});

// POST /api/campaigns/:id/join — fan joins a campaign
app.post('/api/campaigns/:id/join', (req, res) => {
  const campaign = campaigns.find((c) => c.id === parseInt(req.params.id));
  if (!campaign) return res.status(404).json({ error: 'Campaign not found.' });
  campaign.pledged = Math.min(campaign.pledged + 1, campaign.goal);
  if (campaign.pledged >= campaign.goal) campaign.status = 'funded';
  res.json({ message: 'Joined campaign!', campaign });
});

// ─── ARTISTS ROUTE ─────────────────────────────────────────

// GET /api/artists
app.get('/api/artists', (req, res) => {
  const artists = users.filter((u) => u.role === 'artist').map(({ password, ...a }) => a);
  res.json(artists);
});

// ─── HEALTH CHECK ──────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'GigHub API running 🎸' }));

// Serve frontend for all other routes (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`🎸 GigHub server running at http://localhost:${PORT}`);
});
