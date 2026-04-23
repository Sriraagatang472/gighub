# 🎸 GigHub — Where Fans Make It Happen

GigHub is a fan-powered concert pledging platform that connects artists with their audiences. Fans pledge to attend a show before tickets are sold — once enough fans commit, the gig goes live!

---

## ✨ Features

- 🎤 **Artists** can post gigs and set a pledge goal (minimum audience needed)
- 🙋 **Fans** can pledge to attend gigs in their city
- 📣 **Fan Campaigns** — fans can demand artists perform in their city
- 🌙 Dark / Light theme toggle
- 📱 Responsive design

---

## 🗂️ Project Structure

```
gighub/
├── frontend/
│   └── index.html          # Main frontend (single HTML file)
├── backend/
│   └── server.js           # Express.js REST API
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/gighub.git
cd gighub

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

Then open your browser at **http://localhost:3000**

For development with auto-reload:
```bash
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user (fan or artist) |
| `POST` | `/api/auth/login` | Login with email & password |
| `GET` | `/api/gigs` | Get all gigs (filter by `?city=Mumbai&genre=Indie`) |
| `GET` | `/api/gigs/:id` | Get a single gig |
| `POST` | `/api/gigs` | Create a new gig (artist) |
| `PUT` | `/api/gigs/:id` | Update a gig |
| `DELETE` | `/api/gigs/:id` | Delete a gig |
| `POST` | `/api/gigs/:id/pledge` | Pledge to attend a gig |
| `GET` | `/api/pledges` | Get pledges (filter by `?userId=1`) |
| `GET` | `/api/campaigns` | Get all fan demand campaigns |
| `POST` | `/api/campaigns` | Start a new fan campaign |
| `POST` | `/api/campaigns/:id/join` | Join an existing campaign |
| `GET` | `/api/artists` | Get all registered artists |
| `GET` | `/api/health` | Health check |

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Data | In-memory (upgrade to MongoDB or PostgreSQL for production) |

---

## 📦 Deploying

### Render / Railway / Fly.io (free tiers)

1. Push your code to GitHub
2. Connect your repo to [Render](https://render.com) or [Railway](https://railway.app)
3. Set the start command to `npm start`
4. Done! 🎉

---

## 🔮 Future Improvements

- [ ] MongoDB / PostgreSQL database
- [ ] JWT authentication
- [ ] Payment gateway integration (Razorpay / Stripe)
- [ ] Email notifications when pledge goal is reached
- [ ] Artist profile pages
- [ ] Admin dashboard

---

## 📄 License

MIT — feel free to fork and build on this!
