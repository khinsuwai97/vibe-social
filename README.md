## Build & Development Commands

```bash
npm run dev      # Start development server with hot reload (localhost:3000)
npm run build    # Create production build
npm run start    # Run production server
npm run lint     # Run ESLint
```

## Architecture Overview

**Vibe Social** is a modern social media application built with Next.js 16, React 19, and TypeScript 5.

### Tech Stack

- **Framework:** Next.js 16 with App Router
- **UI:** React 19 + Tailwind CSS 4
- **Icons:** Lucide React
- **State:** React Context API

### Project Structure

```
app/                    # Next.js App Router (layout.tsx, page.tsx)
components/             # React client components
contexts/               # React Context providers (AppContext, WebSocketContext)
types/                  # Centralized TypeScript type definitions
styles/                 # Global CSS with Tailwind and custom utilities
```

### State Management

Two context providers wrap the application:

1. **AppContext** (`contexts/AppContext.tsx`) - Manages global state:
   - `currentUser` - Authenticated user
   - `posts` - Social feed posts
   - `notifications` - User notifications
   - `messages` - Direct message conversations
   - CRUD methods: `addPost()`, `updatePost()`, `addNotification()`, etc.

2. **WebSocketContext** (`contexts/Websocketcontext.tsx`) - Real-time events:
   - Currently mocked with in-memory event emitter
   - Supports `emit()`, `on()`, `off()` for event handling
   - Ready for real WebSocket integration

### Component Pattern

All interactive components use `'use client'` directive. The main App component (`components/App.tsx`) manages view routing and modal state, rendering appropriate views based on `activeView` state.

### Core Types

Types are centralized in `types/index.ts`:

- `User`, `Post`, `Notification`, `Message`, `ChatMessage`
- `ViewType`: `"feed" | "explore" | "messages" | "profile"`
- `WebSocketEvent` for real-time payloads

### Styling

- Custom utility classes in `styles/globals.css`: `.glass-card`, `.gradient-text`, `.hover-lift`, `.gradient-border`
- Dark theme with gradient backgrounds (slate/purple)
- Glass morphism effects with backdrop blur

### External Image Domains

Configured in `next.config.ts` for Next.js Image optimization:

- `api.dicebear.com` (avatar generation)
- `images.unsplash.com` (stock photos)

### Path Aliases

TypeScript path alias configured: `@/*` maps to project root (e.g., `@/components/App`)
