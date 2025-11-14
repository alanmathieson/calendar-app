# Calendar App

A contemporary calendar application built with Next.js and shadcn/ui components.

## Features

- **Monthly Calendar View** - Navigate through months with an intuitive calendar interface
- **Event Management** - Add, view, and delete events with ease
- **Contemporary Design** - Clean, minimalist interface with smooth animations
- **Responsive Layout** - Works beautifully on desktop and mobile devices
- **Local State Management** - Events stored in local state (no database required)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful, accessible UI components
- **date-fns** - Modern date manipulation library
- **Lucide React** - Icon library

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- Click on any date to select it
- Click the "Add Event" button to create a new event
- Fill in event details (title, time, and optional description)
- View events in the sidebar (filtered by selected date or showing upcoming events)
- Hover over events to reveal the delete button
- Navigate between months using the arrow buttons

## Build

To create a production build:
```bash
npm run build
```

To start the production server:
```bash
npm start
```

## Design Philosophy

This calendar app follows a contemporary design aesthetic inspired by modern productivity tools like Notion and Apple Calendar:

- Clean, minimalist interface with plenty of white space
- Subtle shadows and smooth transitions
- Modern system fonts for optimal readability
- Refined color palette with muted tones
- Smooth animations and micro-interactions
- Card-based layouts with subtle borders
- Glassmorphism effects
- Mobile-responsive with a polished, app-like feel

## License

MIT
