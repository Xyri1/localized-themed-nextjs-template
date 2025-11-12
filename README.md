# Localized Themed Next.js Template

A modern, production-ready Next.js template featuring internationalization, theming, and a beautiful UI component library.

## 🚀 Features

- **🌐 Internationalization**: Built-in support for Simplified Chinese (zh) and English (en) using [next-intl](https://next-intl-docs.vercel.app/)
- **🎨 Theming**: Light/dark mode support with [next-themes](https://github.com/pacocoursey/next-themes)
- **💎 ShadcnUI Components**: Pre-configured [shadcn/ui](https://ui.shadcn.com/) components for a beautiful, accessible UI
- **⚡ Next.js 16**: Built with the latest Next.js App Router for optimal performance
- **🎯 TypeScript**: Full TypeScript support for type safety
- **🎭 Tailwind CSS 4**: Modern styling with Tailwind CSS v4
- **📱 Responsive**: Mobile-first design approach

## 📦 What's Included

### UI Components
- Button
- Button Group
- Navigation Menu
- Separator
- Theme Toggle
- Locale Switcher

### Internationalization Setup
- Language files in `/messages` directory
  - `en.json` - English translations
  - `zh.json` - Simplified Chinese translations
- Automatic locale detection and routing
- Client and server-side i18n support

### Theme System
- Light/dark mode toggle
- System preference detection
- Persistent theme selection
- Smooth theme transitions

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone or use this template:

```bash
# Clone the repository
git clone <your-repo-url>
cd localized-themed-nextjs-template

# Install dependencies
npm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
localized-themed-nextjs-template/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Global styles
│   │   └── actions.ts         # Server actions
│   ├── components/            # React components
│   │   ├── Header.tsx         # Header with navigation
│   │   ├── LocaleSwitcher.tsx # Language switcher
│   │   ├── ThemeProvider.tsx  # Theme context provider
│   │   └── ThemeToggle.tsx    # Dark/light mode toggle
│   └── i18n/
│       └── request.ts         # i18n configuration
├── components/                # Shadcn UI components
│   └── ui/
│       ├── button.tsx
│       ├── button-group.tsx
│       ├── navigation-menu.tsx
│       └── separator.tsx
├── lib/
│   └── utils.ts              # Utility functions
├── messages/                 # Translation files
│   ├── en.json              # English
│   └── zh.json              # Simplified Chinese
└── public/                  # Static assets
```

## 🌍 Adding New Languages

1. Create a new JSON file in the `/messages` directory (e.g., `fr.json` for French)
2. Copy the structure from `en.json` and translate the values
3. Update your i18n configuration in `src/i18n/request.ts` to include the new locale

## 🎨 Adding New Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

## 🔧 Customization

### Updating Translations

Edit the JSON files in the `/messages` directory:

```json
// messages/en.json
{
  "HomePage": {
    "title": "Welcome to Next.js",
    "description": "Get started by editing src/app/page.tsx"
  }
}
```

### Modifying Theme Colors

Update your Tailwind configuration and CSS variables in `src/app/globals.css`.

### Adding New Pages

Create new directories in `src/app/` following the [Next.js App Router conventions](https://nextjs.org/docs/app).

## 📚 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Internationalization**: [next-intl](https://next-intl-docs.vercel.app/)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🚀 Deployment

### Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/localized-themed-nextjs-template)

### Other Platforms

This template can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Railway
- Render

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ using Next.js
