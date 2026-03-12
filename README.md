# AI-Brainstorming: NPC Generator

An AI-powered NPC (Non-Player Character) generator for tabletop RPG campaigns. Generate rich, contextually-aware NPCs using OpenAI's API, with support for campaign history tracking and locale-specific information.

## Overview

This full-stack application helps game masters create detailed NPCs for their tabletop RPG campaigns. The AI considers your campaign's history, locale information, and optional character specifications to generate unique, memorable characters that fit seamlessly into your world.

## Features

- 🤖 **AI-Powered NPC Generation**: Uses OpenAI GPT to generate detailed NPCs with personality, background, and motivations
- 📚 **Campaign History Storage**: Store and manage campaign history that AI uses for context
- 🗺️ **Locale Management**: Create and manage locales (cities, regions, etc.) with cultural, economic, and environmental details
- 🎭 **Optional Character Data**: Provide optional specifications (name, race, class, etc.) or let AI generate everything
- 💾 **Data Persistence**: All campaigns, NPCs, and locales are saved locally in JSON files
- 🎨 **Modern UI**: Clean, intuitive React interface for managing all aspects of your campaign

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key

### Setup

1. Clone or navigate to the project directory:

```bash
cd AI-Brainstorming
```

2. Install server dependencies:

```bash
npm install
```

3. Install client dependencies:

```bash
cd client
npm install
cd ..
```

4. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

5. Add your OpenAI API key to `.env`:

```
OPENAI_API_KEY=your_openai_api_key_here
PORT=5001
NODE_ENV=development
OPENAI_MODEL=gpt-4
```

## Usage

### Starting the Application

1. Start the backend server:

```bash
npm run server
```

or

```bash
npm start
```

2. In a new terminal, start the frontend:

```bash
npm run client
```

3. Open your browser to `http://localhost:3000`

### Using the Application

1. **Create a Campaign**:

   - Go to the "Campaigns" tab
   - Click "+ New Campaign"
   - Enter campaign name and history (this provides context for AI-generated NPCs)
   - Save the campaign

2. **Create Locales** (Optional):

   - Go to the "Locales" tab
   - Create locales with details about cities, regions, etc.
   - This information helps AI generate NPCs that fit the locale

3. **Generate NPCs**:

   - Go to the "Generate NPC" tab
   - Select a campaign (optional) to provide context
   - Select a locale (optional) for location-specific NPCs
   - Optionally fill in character data (name, race, class, etc.)
   - Click "Generate NPC with AI"
   - View and save the generated NPC

4. **View NPCs**:
   - Go to the "NPCs" tab to see all generated NPCs
   - Click on an NPC to expand and view full details

## Project Structure

```
AI-Brainstorming/
├── server/
│   ├── models/          # Data models (Campaign, NPC, Locale)
│   ├── controllers/     # Request handlers
│   ├── routes/          # API routes
│   ├── utils/           # AI service integration
│   └── server.js        # Express server
├── client/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── public/          # Static files
├── data/                # JSON data storage (auto-created)
└── package.json
```

## API Endpoints

### Campaigns

- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign by ID
- `POST /api/campaigns` - Create new campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

### NPCs

- `GET /api/npcs` - Get all NPCs (optional ?campaignId query)
- `GET /api/npcs/:id` - Get NPC by ID
- `POST /api/npcs/generate` - Generate NPC with AI
- `POST /api/npcs` - Create NPC manually
- `PUT /api/npcs/:id` - Update NPC
- `DELETE /api/npcs/:id` - Delete NPC

### Locales

- `GET /api/locales` - Get all locales (optional ?campaignId query)
- `GET /api/locales/:id` - Get locale by ID
- `POST /api/locales` - Create new locale
- `PUT /api/locales/:id` - Update locale
- `DELETE /api/locales/:id` - Delete locale

## Technologies Used

- **Backend**: Node.js, Express
- **Frontend**: React
- **AI**: OpenAI GPT-4
- **Storage**: JSON files (fs-extra)
- **Styling**: CSS3 with modern design

## License

MIT
