# Eclipse Timepieces - Goth Watch E-Commerce Site

A demo e-commerce site for selling goth-aesthetic watches. This project features an AI-powered chatbot assistant, admin dashboard, product catalog, and authentication system.

## What This Project Does

This is an online watch store with a goth theme. You can browse watches by category, view product details, and chat with an AI assistant ("The Oracle") for watch recommendations. There's also an admin page where you can manage products (add, edit, delete).

## Tech Stack

- **Frontend:** React 19 with Vite
- **Styling:** Tailwind CSS 4
- **Backend/Database:** Firebase (Firestore for database, Authentication)
- **AI Assistant:** Google Gemini API
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Build Tool:** Vite 8

## Features

- Product catalog with category filtering
- AI chatbot (The Oracle) for product recommendations
- User authentication with Firebase
- Admin dashboard for managing products
- Responsive design for mobile and desktop
- Smooth animations and transitions

## Demo Admin Access

This is a demo project. You can access the admin panel with these test credentials:

- **Email:** affanraze@gmail.com
- **Password:** eclipse@void

Just go to `/admin` page and log in to manage products.

## Getting Started

### Installation

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add:
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Start the dev server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates optimized files in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AIAgent.jsx     # Chat bot component
│   ├── Navbar.jsx      # Navigation bar
│   ├── Footer.jsx      # Footer
│   ├── Hero.jsx        # Hero section
│   ├── ProductCard.jsx # Product card display
│   └── StarterAnimation.jsx  # Startup animation
├── pages/              # Page components
│   ├── Home.jsx        # Home page
│   ├── Collection.jsx  # Products collection
│   └── Admin.jsx       # Admin dashboard
├── context/            # React Context for state
│   ├── AuthContext.jsx      # User authentication state
│   ├── CategoryContext.jsx  # Category state
│   └── ProductContext.jsx   # Products state
├── firebase.js         # Firebase configuration
└── App.jsx             # Main app component
```

## How to Use

### For Customers

1. Browse the homepage to see featured products
2. Click "Collection" to see all watches
3. Filter by category (if available)
4. Click on a product to see details
5. Use the AI chatbot (bottom right) to get recommendations
6. Create an account to track orders (if checkout is implemented)

### For Admin

1. Go to `/admin`
2. Log in with the demo credentials above
3. Add new products
4. Edit existing products
5. Delete products you don't want to sell
6. Products update in real-time on the site

## Environment Variables

You need to add these to your `.env.local` for local development and Vercel for production:

- `VITE_GEMINI_API_KEY` - Your Google Gemini API key for the AI chatbot

Firebase configuration is already set up in the code for the demo project.


## Notes

- This is a demo/portfolio project
- Admin credentials are intentionally public (for demo purposes only)
- Firebase is configured for this specific project
- The AI chatbot uses Gemini 2.5 Flash model
- All styling uses Tailwind CSS with a dark, minimal aesthetic
