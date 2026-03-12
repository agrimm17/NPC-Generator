# Code Documentation - AI-Brainstorming NPC Generator

This document provides a comprehensive overview of the codebase structure and how all components work together.

## 📁 Project Structure

```
AI-Brainstorming/
├── server/                    # Backend (Node.js/Express)
│   ├── server.js             # Main server entry point
│   ├── models/                # Data models (file-based storage)
│   │   ├── Campaign.js       # Campaign data operations
│   │   ├── NPC.js            # NPC data operations
│   │   └── Locale.js         # Locale data operations
│   ├── controllers/           # Request handlers
│   │   ├── campaignController.js
│   │   ├── npcController.js
│   │   └── localeController.js
│   ├── routes/                # API route definitions
│   │   └── api.js            # All API endpoints
│   └── utils/                 # Utility functions
│       └── aiService.js      # OpenAI integration
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── App.js            # Main app component
│   │   ├── App.css           # Main styles
│   │   ├── index.js          # React entry point
│   │   └── components/       # React components
│   │       ├── NPCGenerator.js
│   │       ├── NPCList.js
│   │       ├── CampaignManager.js
│   │       └── LocaleManager.js
│   └── public/                # Static files
├── data/                      # JSON file storage (auto-created)
│   ├── campaigns.json
│   ├── npcs.json
│   └── locales.json
└── .env                       # Environment variables (not in git)
```

## 🔄 Application Flow

### 1. **Server Startup** (`server/server.js`)
- Loads environment variables (`.env`)
- Initializes Express app
- Sets up middleware (CORS, JSON parsing)
- Registers API routes
- Starts listening on port 5001

### 2. **API Request Flow**
```
Client Request → Express Router → Controller → Model → File System
                                    ↓
                              Response ← JSON Data
```

### 3. **NPC Generation Flow** (Main Feature)
```
User fills form → NPCGenerator component
    ↓
POST /api/npcs/generate
    ↓
npcController.generate()
    ↓
Fetch campaign history (if provided)
    ↓
Fetch locale info (if provided)
    ↓
aiService.generateNPCWithAI()
    ↓
Build prompt with context
    ↓
Call OpenAI API
    ↓
Parse AI response
    ↓
Save to database (NPC.create)
    ↓
Return generated NPC
    ↓
Display in UI
```

## 🗂️ File-by-File Breakdown

### Backend Files

#### `server/server.js`
- **Purpose**: Main server entry point
- **Key Responsibilities**:
  - Initialize Express
  - Configure middleware
  - Register routes
  - Serve React app in production
- **Dependencies**: express, cors, dotenv

#### `server/models/` (Campaign.js, NPC.js, Locale.js)
- **Purpose**: Data persistence layer
- **Pattern**: Static class methods for CRUD operations
- **Storage**: JSON files in `data/` directory
- **Methods**: `getAll()`, `getById()`, `create()`, `update()`, `delete()`
- **Note**: All models follow the same pattern - easy to understand one, understand all

#### `server/controllers/` (campaignController.js, npcController.js, localeController.js)
- **Purpose**: Handle HTTP requests and responses
- **Pattern**: Object with async functions
- **Responsibilities**:
  - Validate request data
  - Call model methods
  - Handle errors
  - Return JSON responses
- **Special**: `npcController.generate()` is the main AI feature

#### `server/routes/api.js`
- **Purpose**: Define all API endpoints
- **Structure**: RESTful routes (GET, POST, PUT, DELETE)
- **Routes**:
  - `/api/campaigns/*` - Campaign operations
  - `/api/npcs/*` - NPC operations (including `/generate`)
  - `/api/locales/*` - Locale operations

#### `server/utils/aiService.js`
- **Purpose**: OpenAI API integration
- **Key Function**: `generateNPCWithAI()`
- **Process**:
  1. Builds comprehensive prompt from context
  2. Calls OpenAI API
  3. Parses response
  4. Returns structured NPC data
- **Error Handling**: Detailed error messages for common issues

### Frontend Files

#### `client/src/App.js`
- **Purpose**: Root React component
- **Responsibilities**:
  - Manage global state (campaigns, locales, selected campaign)
  - Handle tab navigation
  - Fetch initial data
  - Render appropriate component based on active tab

#### `client/src/components/NPCGenerator.js`
- **Purpose**: NPC generation form
- **Features**:
  - Campaign/locale selection
  - Optional character data inputs
  - AI generation trigger
  - Display generated NPC
- **State**: Form data, loading, error, success messages

#### `client/src/components/NPCList.js`
- **Purpose**: Display all NPCs
- **Features**:
  - List view with expandable cards
  - Filter by campaign
  - Delete functionality
  - Shows full NPC details on click

#### `client/src/components/CampaignManager.js`
- **Purpose**: Campaign CRUD operations
- **Features**:
  - Create/edit/delete campaigns
  - Select campaign for filtering
  - Display campaign history

#### `client/src/components/LocaleManager.js`
- **Purpose**: Locale CRUD operations
- **Features**:
  - Create/edit/delete locales
  - Associate with campaigns
  - Display locale details (culture, economy, climate)

## 🔌 API Endpoints Reference

### Campaigns
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign by ID
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

### NPCs
- `GET /api/npcs?campaignId=xxx` - Get all NPCs (optional filter)
- `GET /api/npcs/:id` - Get NPC by ID
- `POST /api/npcs/generate` - **Generate NPC with AI** (main feature)
- `POST /api/npcs` - Create NPC manually
- `PUT /api/npcs/:id` - Update NPC
- `DELETE /api/npcs/:id` - Delete NPC

### Locales
- `GET /api/locales?campaignId=xxx` - Get all locales (optional filter)
- `GET /api/locales/:id` - Get locale by ID
- `POST /api/locales` - Create locale
- `PUT /api/locales/:id` - Update locale
- `DELETE /api/locales/:id` - Delete locale

## 🔑 Key Concepts

### Data Storage
- **Type**: File-based (JSON files)
- **Location**: `data/` directory
- **Files**: `campaigns.json`, `npcs.json`, `locales.json`
- **Format**: Each file contains an object with an array property
- **Advantage**: No database setup required, easy to backup/edit

### State Management
- **Frontend**: React useState hooks
- **Backend**: Stateless (each request is independent)
- **Data Flow**: Unidirectional (parent → child via props)

### Error Handling
- **Backend**: Try-catch blocks in controllers, detailed error messages
- **Frontend**: Error state in components, user-friendly messages
- **AI Service**: Specific error messages for API issues (quota, invalid key, etc.)

### Component Communication
- **Parent → Child**: Props
- **Child → Parent**: Callback functions (e.g., `onNPCGenerated`)
- **Sibling Components**: Shared state in parent (App.js)

## 🎯 How to Extend the Codebase

### Adding a New Model
1. Create `server/models/NewModel.js` (follow Campaign.js pattern)
2. Create `server/controllers/newModelController.js` (follow campaignController.js pattern)
3. Add routes to `server/routes/api.js`
4. Create React component in `client/src/components/NewModelManager.js`

### Adding a New Field to NPC
1. Update `server/models/NPC.js` - fields are automatically saved
2. Update `client/src/components/NPCGenerator.js` - add input field
3. Update `client/src/components/NPCList.js` - display new field

### Changing AI Prompt
- Edit `server/utils/aiService.js`
- Modify the prompt building section (lines ~52-95)
- Adjust response parsing if needed

## 🐛 Common Issues & Solutions

### "Cannot find module" errors
- Run `npm install` in root directory
- Run `npm install` in `client/` directory

### API key errors
- Check `.env` file exists and has `OPENAI_API_KEY`
- Verify key starts with `sk-`
- Check for spaces or quotes around the key

### CORS errors
- Ensure backend is running on port 5001
- Check `client/package.json` has `"proxy": "http://localhost:5001"`

### Data not persisting
- Check `data/` directory exists and is writable
- Verify JSON files are valid JSON format

## 📝 Code Style Notes

- **Backend**: CommonJS (require/module.exports)
- **Frontend**: ES6 modules (import/export)
- **Naming**: camelCase for variables, PascalCase for components/classes
- **Comments**: JSDoc-style headers in each file
- **Error Messages**: User-friendly, actionable

## 🔍 Where to Look for Specific Features

- **AI Generation**: `server/utils/aiService.js` + `server/controllers/npcController.js`
- **Data Storage**: `server/models/*.js`
- **UI Components**: `client/src/components/*.js`
- **API Routes**: `server/routes/api.js`
- **Styling**: `client/src/App.css`

## 🚀 Next Steps for Learning

1. **Start with**: `server/server.js` - understand the entry point
2. **Then**: `server/models/Campaign.js` - understand data layer
3. **Then**: `server/controllers/campaignController.js` - understand request handling
4. **Then**: `server/utils/aiService.js` - understand AI integration
5. **Finally**: `client/src/App.js` - understand frontend structure

Each file has detailed comments explaining its purpose and key sections!

