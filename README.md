# SCALE-IT Frontend Project

An Astro-based frontend project with custom GitHub Copilot instructions and skills.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 📁 Project Structure

```
├── .github/                    # Copilot customizations
│   ├── copilot-instructions.md
│   ├── instructions/           # File-scoped instructions
│   └── skills/                 # Custom workflows
├── src/
│   ├── components/             # Astro components
│   ├── layouts/                # Layout components
│   ├── pages/                  # Astro pages (routes)
│   ├── utils/                  # Utility functions
│   └── types/                  # TypeScript types
├── public/                     # Static assets
└── astro.config.mjs            # Astro configuration
```

## 📚 Copilot Customization

See [.github/COPILOT_SETUP.md](.github/COPILOT_SETUP.md) for:
- How to use your custom instructions and skills
- How to add your own customizations
- Troubleshooting guide

## 🛠️ Available Skills

Type `/` in the Copilot chat to see available skills:

- **component-generator**: Generate new Astro components quickly
- **api-setup**: Set up API integrations and data fetching

## 📖 Contributing

Follow the guidelines in:
- [.github/copilot-instructions.md](.github/copilot-instructions.md) - General code style
- [.github/instructions/astro-components.instructions.md](.github/instructions/astro-components.instructions.md) - Astro components
- [.github/instructions/typescript-code.instructions.md](.github/instructions/typescript-code.instructions.md) - TypeScript code

## 🔧 Configuration Files

- `astro.config.mjs` - Astro configuration
- `.env.example` - Environment variables template

## 📝 License

MIT
