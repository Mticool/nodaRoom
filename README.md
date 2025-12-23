# NodaRoom - AI Image Generation Platform

An AI-powered SaaS platform for generating stunning images using ComfyDeploy.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **UI Components:** Shadcn UI
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the environment variables:

```bash
cp .env.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with dark theme
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles with Tailwind
├── components/
│   ├── ui/                # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── card.tsx
│   │   ├── slider.tsx
│   │   ├── sonner.tsx     # Toast notifications
│   │   ├── dialog.tsx
│   │   └── skeleton.tsx
│   └── shared/            # Reusable components
│       ├── header.tsx
│       └── footer.tsx
├── lib/                   # Utility functions
│   ├── utils.ts           # cn() helper and other utilities
│   └── api-client.ts      # API client configuration
├── actions/               # Server Actions
│   └── comfy-deploy.ts    # ComfyDeploy API integration
├── types/                 # TypeScript type definitions
│   ├── index.ts           # Base types
│   └── api.ts             # API-related types
└── public/                # Static assets
    ├── images/
    └── assets/
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## UI Components

The project includes the following Shadcn UI components:

- **Button** - Various button styles and sizes
- **Input** - Text input fields
- **Textarea** - Multi-line text input
- **Card** - Content containers
- **Slider** - Range input for parameters
- **Sonner** - Toast notifications
- **Dialog** - Modal dialogs
- **Skeleton** - Loading placeholders

## Theme

The application uses a dark theme by default with:
- High contrast for accessibility
- Modern color palette
- Smooth transitions and animations
- Responsive design

## Environment Variables

See `.env.example` for required environment variables:

- `COMFY_DEPLOY_API_KEY` - Your ComfyDeploy API key
- `COMFY_DEPLOY_API_URL` - ComfyDeploy API endpoint
- `NEXT_PUBLIC_API_URL` - Your API base URL

## Next Steps

1. Implement image generation form
2. Connect to ComfyDeploy API
3. Add user authentication
4. Create gallery page
5. Add database integration
6. Implement payment system

## License

ISC
