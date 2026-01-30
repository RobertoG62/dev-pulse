# Dev-Pulse

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A beautiful Terminal Dashboard for developers. Monitor your system, track tasks, get inspired by quotes, check crypto prices, and see live weather—all from your terminal.

![Dev-Pulse Dashboard](https://raw.githubusercontent.com/RobertoG62/dev-pulse/main/screenshot.png)

## Features

- **System Monitor** — Live CPU and Memory usage with color-coded donut gauges
- **Quote of the Day** — Inspiring quotes fetched from Quotable API (with offline fallback)
- **Crypto Pulse** — Real-time BTC & ETH prices with 24h change indicators (CoinGecko API)
- **Live Weather** — Current temperature, conditions, humidity & wind for your location (wttr.in)
- **Task Manager** — Interactive todo list with persistent storage
- **Global CLI** — Run from anywhere with the `pulse` command

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/RobertoG62/dev-pulse.git
cd dev-pulse

# Install dependencies
npm install

# Build the project
npm run build

# Link globally
npm link
```

### Quick Start (Development)

```bash
npm start
```

## Usage

Launch the dashboard from any terminal:

```bash
pulse
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `q` | Quit dashboard |
| `a` | Add new task |
| `d` | Delete selected task |
| `Enter` | Toggle task complete |
| `r` | Refresh quote |
| `c` | Refresh crypto prices |
| `w` | Refresh weather |
| `↑` / `↓` | Navigate tasks |
| `Tab` | Focus task list |

## Data Storage

Tasks are stored in your home directory for persistence across sessions:

```
~/.dev-pulse/tasks.json
```

## Tech Stack

- **Runtime:** Node.js with TypeScript
- **Terminal UI:** [blessed](https://github.com/chjj/blessed) + [blessed-contrib](https://github.com/yaronn/blessed-contrib)
- **System Info:** [systeminformation](https://github.com/sebhildebrandt/systeminformation)
- **HTTP Client:** [axios](https://github.com/axios/axios)

## APIs Used

| Feature | API | Auth Required |
|---------|-----|---------------|
| Quotes | [Quotable](https://quotable.io/) | No |
| Crypto | [CoinGecko](https://www.coingecko.com/en/api) | No |
| Weather | [wttr.in](https://wttr.in/) | No |

## Project Structure

```
dev-pulse/
├── src/
│   ├── index.ts              # Entry point
│   ├── dashboard.ts          # Main layout & controls
│   ├── components/
│   │   ├── systemMonitor.ts  # CPU/Memory gauges
│   │   ├── quoteWidget.ts    # Quote display
│   │   ├── cryptoWidget.ts   # Crypto prices
│   │   ├── weatherWidget.ts  # Weather display
│   │   └── taskManager.ts    # Task list
│   ├── services/
│   │   ├── systemStats.ts    # System info fetching
│   │   ├── quoteApi.ts       # Quote API
│   │   ├── cryptoApi.ts      # CoinGecko API
│   │   ├── weatherApi.ts     # Weather API
│   │   └── taskStorage.ts    # Task persistence
│   └── types/
│       └── index.ts          # TypeScript interfaces
├── package.json
└── tsconfig.json
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT
