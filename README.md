# 🚀 Deriverse Trading Analytics Dashboard

A comprehensive trading analytics solution for the Solana ecosystem, featuring advanced PnL tracking, portfolio analysis, and trading journal capabilities with a stunning Neobrutalist design.

![Next.js](https://img.shields.io/badge/Next.js-15.1.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-38B2AC?logo=tailwind-css)
![Jest](https://img.shields.io/badge/Jest-30.2-C21325?logo=jest)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Components](#-components)
- [Utilities](#-utilities)
- [Testing](#-testing)
- [Theming](#-theming)
- [API Reference](#-api-reference)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Analytics
- **PnL Tracking** - Real-time profit/loss calculations with historical charts
- **Win Rate Analysis** - Dynamically calculated from trade data
- **Profit Factor** - Gross profit to gross loss ratio
- **Fee Breakdown** - Funding, execution, and slippage analysis
- **Trade Duration** - Average and individual trade time metrics

### Portfolio Management
- **Asset Allocation** - Visual breakdown with pie charts
- **Risk Metrics** - Sharpe ratio and maximum drawdown
- **Multi-Asset Support** - BTC, ETH, SOL, and stablecoins

### Trading Journal
- **Trade History** - Comprehensive log with search and filters
- **Annotations** - Notes and tags for each trade
- **Export** - CSV download functionality
- **Add Trade** - Modal form with auto PnL calculation

### User Experience
- **Dark/Light Mode** - Theme toggle with localStorage persistence
- **Responsive Design** - Mobile-first with desktop optimization
- **Error Handling** - Graceful error boundaries
- **Loading States** - Skeleton loaders and spinners

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15.1.0 (App Router) |
| **Language** | TypeScript 5.9 |
| **Styling** | Tailwind CSS 4.1 |
| **Charts** | Recharts 2.15 |
| **Icons** | Lucide React |
| **Testing** | Jest + React Testing Library |
| **Fonts** | Inter, Roboto Mono, Space Grotesk |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Iktiarshovo/Deriverse-Trading-Analytics-Dashboard-with-Journal-Portfolio-Analysis

# Navigate to project directory
cd deriverse-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate coverage report |

---

## 📁 Project Structure

```
deriverse-dashboard/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Dashboard (home) page
│   ├── globals.css               # Global styles & theme variables
│   ├── advanced/                 # Advanced analysis page
│   │   └── page.tsx
│   ├── journal/                  # Trading journal page
│   │   └── page.tsx
│   └── portfolio/                # Portfolio analysis page
│       └── page.tsx
│
├── components/                   # React components
│   ├── analysis/                 # Analysis-specific components
│   │   ├── FeeBreakdown.tsx      # Fee composition chart
│   │   ├── LongShortRatio.tsx    # Long/Short ratio display
│   │   ├── OrderTypePerf.tsx     # Order type performance
│   │   └── TimeAnalysis.tsx      # Time-based metrics
│   │
│   ├── dashboard/                # Dashboard components
│   │   ├── EquityChart.tsx       # PnL history chart
│   │   ├── RecentActivity.tsx    # Recent trades list
│   │   └── StatsGrid.tsx         # Key metrics grid
│   │
│   ├── filters/                  # Filter components
│   │   ├── DateRangePicker.tsx   # Date range selection
│   │   └── SymbolFilter.tsx      # Symbol dropdown
│   │
│   ├── journal/                  # Journal components
│   │   ├── AddTradeModal.tsx     # Add new trade form
│   │   └── JournalTable.tsx      # Trade history table
│   │
│   ├── layout/                   # Layout components
│   │   ├── BottomNav.tsx         # Mobile bottom navigation
│   │   └── Sidebar.tsx           # Desktop sidebar
│   │
│   ├── portfolio/                # Portfolio components
│   │   ├── AssetAllocation.tsx   # Pie chart allocation
│   │   ├── AssetList.tsx         # Asset table
│   │   └── RiskMetrics.tsx       # Risk analysis
│   │
│   ├── ui/                       # Reusable UI components
│   │   ├── ErrorBoundary.tsx     # Error handling
│   │   ├── Loading.tsx           # Loading states
│   │   └── ThemeToggle.tsx       # Dark/Light mode
│   │
│   └── wallet/                   # Wallet components
│       ├── WalletConnect.tsx     # Connect button
│       └── WalletProvider.tsx    # Wallet context
│
├── lib/                          # Utilities and data
│   ├── mock-data.ts              # Mock trading data
│   ├── types.ts                  # TypeScript interfaces
│   ├── utils.ts                  # Utility functions
│   └── __tests__/                # Unit tests
│       └── utils.test.ts
│
├── public/                       # Static assets
│   └── images/
│
├── jest.config.ts                # Jest configuration
├── jest.setup.ts                 # Jest setup file
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🏗 Architecture

### Component Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     App Layout                          │
│  ┌─────────────────────────────────────────────────────┤
│  │                 ThemeProvider                        │
│  │  ┌─────────────────────────────────────────────────┤
│  │  │              ErrorBoundary                       │
│  │  │  ┌───────────────────────────────────────────────┤
│  │  │  │                                               │
│  │  │  │   ┌──────────┐    ┌─────────────────────┐     │
│  │  │  │   │ Sidebar  │    │      Main Content   │     │
│  │  │  │   │          │    │                     │     │
│  │  │  │   │ • Nav    │    │   ┌─────────────┐   │     │
│  │  │  │   │ • Theme  │    │   │   Page      │   │     │
│  │  │  │   │ • User   │    │   │  Component  │   │     │
│  │  │  │   └──────────┘    │   └─────────────┘   │     │
│  │  │  │                   │                     │     │
│  │  │  │   ┌──────────┐    └─────────────────────┘     │
│  │  │  │   │BottomNav │                                │
│  │  │  │   │ (Mobile) │                                │
│  │  │  │   └──────────┘                                │
└──┴──┴──┴───────────────────────────────────────────────┘
```

### Data Flow

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  Mock Data  │ ───▶ │  Utilities  │ ───▶ │ Components  │
│ (mock-data) │      │  (utils.ts) │      │             │
└─────────────┘      └─────────────┘      └─────────────┘
                            │
                            ▼
                    ┌─────────────┐
                    │  Calculated │
                    │   Metrics   │
                    │ • Win Rate  │
                    │ • Profit F. │
                    │ • Duration  │
                    └─────────────┘
```

### State Management

| State Type | Solution | Usage |
|------------|----------|-------|
| **Theme** | React Context | Dark/Light mode |
| **Local UI** | useState | Forms, modals, filters |
| **URL State** | Next.js Router | Page navigation |
| **Persistence** | localStorage | Theme preference |

---

## 🧩 Components

### UI Components

#### ErrorBoundary
Catches React errors and displays a user-friendly fallback.

```tsx
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

<ErrorBoundary fallback={<CustomFallback />}>
  <ChildComponent />
</ErrorBoundary>
```

#### LoadingSpinner
Reusable loading indicator with size variants.

```tsx
import { LoadingSpinner } from '@/components/ui/Loading';

<LoadingSpinner size="lg" text="Loading data..." />
```

#### ThemeToggle
Dark/Light mode toggle button with icon transitions.

```tsx
import { ThemeToggle, useTheme } from '@/components/ui/ThemeToggle';

const { theme, toggleTheme } = useTheme();
```

### Feature Components

#### AddTradeModal
Modal form for adding new trades with validation.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `isOpen` | `boolean` | Controls modal visibility |
| `onClose` | `() => void` | Close handler |
| `onSave` | `(trade: TradeData) => void` | Save handler |

**Features:**
- Form validation with inline errors
- Auto PnL calculation (LONG/SHORT)
- Duration calculation from times
- Tags support

---

## 🔧 Utilities

All utility functions are located in `lib/utils.ts` with JSDoc documentation.

### Formatting Functions

| Function | Description | Example |
|----------|-------------|---------|
| `formatCurrency(value)` | Formats number as USD | `$1.5K`, `$2.3M` |
| `formatPercentage(value)` | Formats with sign | `+5.5%`, `-3.2%` |
| `formatDuration(minutes)` | Human-readable time | `1h 30m` |
| `getProfitColor(value)` | Returns CSS class | `text-profit` |

### Calculation Functions

| Function | Description | Returns |
|----------|-------------|---------|
| `calculateWinRate(trades)` | Win percentage | `number` (0-100) |
| `calculateProfitFactor(trades)` | Profit/Loss ratio | `number` |
| `calculateAverageDuration(trades)` | Avg trade time | `number` (minutes) |
| `calculateTotalVolume(trades)` | Total volume | `number` (USD) |
| `getBestAndWorstTrade(trades)` | Extremes | `{ best, worst }` |

### Filter Functions

| Function | Description |
|----------|-------------|
| `filterTradesBySymbol(trades, symbol)` | Filter by trading pair |
| `filterTradesByDateRange(trades, start, end)` | Filter by date |
| `getUniqueSymbols(trades)` | Extract unique symbols |

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Structure

```typescript
// lib/__tests__/utils.test.ts

describe('calculateWinRate', () => {
  it('calculates win rate correctly', () => {
    expect(calculateWinRate(mockTrades)).toBeCloseTo(66.67, 1);
  });

  it('returns 0 for empty array', () => {
    expect(calculateWinRate([])).toBe(0);
  });
});
```

### Test Coverage

| Module | Statements | Branches | Functions | Lines |
|--------|------------|----------|-----------|-------|
| utils.ts | 95% | 90% | 100% | 95% |

---

## 🎨 Theming

### CSS Variables

```css
/* Dark Theme (Default) */
:root {
  --bg-primary: #0F0F0F;
  --bg-surface: #1A1A1A;
  --text-primary: #FFFFFF;
  --text-secondary: #9CA3AF;
}

/* Light Theme */
[data-theme="light"] {
  --bg-primary: #F8F8F5;
  --bg-surface: #FFFFFF;
  --text-primary: #1F2937;
  --text-secondary: #6B7280;
}
```

### Brand Colors

| Color | Value | Usage |
|-------|-------|-------|
| Primary | `#F2B90D` | Accents, CTAs |
| Profit | `#10B981` | Positive values |
| Loss | `#EF4444` | Negative values |

### Design System: Neobrutalist

- **Borders:** 2px solid black
- **Shadows:** `4px 4px 0px 0px rgba(0,0,0,1)`
- **Fonts:** Space Grotesk (Display), Inter (Body), Roboto Mono (Code)

---

## 📡 API Reference

### Types

```typescript
// lib/types.ts

interface TradeData {
  id: string;
  pair: string;           // "BTC-PERP"
  side: 'LONG' | 'SHORT';
  size: string;           // "1.5 BTC"
  entry: number;          // Entry price
  exit: number;           // Exit price
  fee: number;            // Trading fee
  pnl: number;            // Profit/Loss
  date: string;           // "2023-10-15"
  entryTime: string;      // ISO timestamp
  exitTime: string;       // ISO timestamp
  duration: number;       // Minutes
  notes: string;          // Trade notes
  tags: string[];         // ["#Breakout"]
  volume: number;         // USD volume
}

interface Asset {
  symbol: string;
  amount: number;
  price: number;
  value: number;
  allocation: number;
  change: number;
}

interface MockData {
  pnlHistory: PnLPoint[];
  fees: FeeBreakdown;
  feeHistory: FeePoint[];
  orderTypes: OrderType[];
  assets: Asset[];
  trades: TradeData[];
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style

- Use TypeScript for all new files
- Add JSDoc comments to functions
- Follow existing component patterns
- Write tests for new utilities

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🔮 Future Roadmap

### Phase 1: Solana Wallet Integration
- [ ] **Phantom Wallet** - Connect and authenticate users
- [ ] **Solflare Wallet** - Multi-wallet support
- [ ] **Wallet Adapter** - @solana/wallet-adapter-react integration
- [ ] **Transaction Signing** - Secure on-chain operations

### Phase 2: Real Data Integration
- [ ] **Live Trade Data** - Fetch from Solana DEXs (Jupiter, Raydium)
- [ ] **WebSocket Streams** - Real-time price updates
- [ ] **Historical Data** - On-chain trade history parsing
- [ ] **Portfolio Sync** - Auto-import positions from wallet

### Phase 3: Advanced Features
- [ ] **Trade Alerts** - Telegram/Discord notifications
- [ ] **AI Analytics** - ML-powered trade insights
- [ ] **Social Trading** - Share and follow strategies
- [ ] **Mobile App** - React Native companion app

### Phase 4: Community Features
- [ ] **Leaderboards** - Top trader rankings
- [ ] **Strategy Marketplace** - Share trading strategies
- [ ] **NFT Badges** - Achievement system
- [ ] **DAO Governance** - Community voting

---

## 🙏 Acknowledgments

- **Solana Foundation** - Blockchain infrastructure

---

<p align="center">
  Built with ❤️ for the Solana Ecosystem
</p>

<p align="center">
  <strong>Created by <a href="https://github.com/iktiarshovo">Iktiarshovo</a></strong>
</p>

