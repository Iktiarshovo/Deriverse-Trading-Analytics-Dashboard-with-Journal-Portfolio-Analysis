# Contributing to Deriverse Dashboard

Thank you for your interest in contributing to Deriverse Dashboard! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)

---

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what is best for the community

---

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git

### Setup

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR-USERNAME/deriverse-dashboard.git
cd deriverse-dashboard

# Add upstream remote
git remote add upstream https://github.com/original/deriverse-dashboard.git

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Development Workflow

### Branch Naming

| Type | Format | Example |
|------|--------|---------|
| Feature | `feature/description` | `feature/add-trade-modal` |
| Bug Fix | `fix/description` | `fix/win-rate-calculation` |
| Documentation | `docs/description` | `docs/update-readme` |
| Refactor | `refactor/description` | `refactor/utils-module` |

### Commit Messages

Follow Conventional Commits specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

**Examples:**
```
feat(journal): add trade export functionality
fix(utils): correct profit factor calculation for edge cases
docs(readme): update installation instructions
test(utils): add unit tests for calculateWinRate
```

---

## Pull Request Process

### Before Submitting

1. **Update from upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run checks**
   ```bash
   npm run lint
   npm test
   npm run build
   ```

3. **Self-review**
   - Check for console.logs
   - Verify TypeScript types
   - Ensure tests pass

### PR Template

```markdown
## Description
[Brief description of changes]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

### Review Process

1. PR is submitted
2. Automated checks run (lint, test, build)
3. Code review by maintainers
4. Address feedback
5. Approval and merge

---

## Coding Standards

### TypeScript

```typescript
// ✅ Good: Explicit types
function calculateWinRate(trades: TradeData[]): number {
  if (trades.length === 0) return 0;
  const winners = trades.filter(t => t.pnl > 0);
  return (winners.length / trades.length) * 100;
}

// ❌ Bad: Implicit any
function calculateWinRate(trades) {
  return trades.filter(t => t.pnl > 0).length / trades.length * 100;
}
```

### React Components

```tsx
// ✅ Good: Functional component with TypeScript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

// ❌ Bad: No types, inline styles
export function Button(props) {
  return (
    <button style={{color: 'red'}} onClick={props.onClick}>
      {props.label}
    </button>
  );
}
```

### JSDoc Comments

```typescript
/**
 * Calculates the win rate from a list of trades
 * 
 * @param trades - Array of trade data objects
 * @returns Win rate as a percentage (0-100)
 * 
 * @example
 * const rate = calculateWinRate(trades);
 * console.log(rate); // 65.5
 */
export function calculateWinRate(trades: TradeData[]): number {
  // implementation
}
```

### File Organization

```
// Component file structure
ComponentName.tsx
├── Imports (React, libraries, local)
├── Types/Interfaces
├── Constants
├── Helper functions
├── Component definition
└── Export
```

---

## Testing Guidelines

### Unit Tests

```typescript
// Test file naming: [module].test.ts

describe('ModuleName', () => {
  describe('functionName', () => {
    it('should handle normal case', () => {
      expect(functionName(input)).toBe(expectedOutput);
    });

    it('should handle edge case', () => {
      expect(functionName(edgeInput)).toBe(expectedOutput);
    });

    it('should handle error case', () => {
      expect(() => functionName(badInput)).toThrow();
    });
  });
});
```

### Test Coverage Requirements

| Type | Minimum Coverage |
|------|------------------|
| Utility functions | 90% |
| Hooks | 80% |
| Components | 70% |

### Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

---

## Documentation

### Code Documentation

- Add JSDoc to all exported functions
- Include `@param`, `@returns`, and `@example`
- Document complex logic with inline comments

### README Updates

- Update README for new features
- Add new scripts to available scripts table
- Update architecture diagrams if structure changes

### Changelog

For significant changes, add to CHANGELOG.md:

```markdown
## [Unreleased]

### Added
- New feature description

### Changed
- Changed feature description

### Fixed
- Bug fix description
```

---

## Questions?

- Open an issue for bugs
- Start a discussion for feature requests
- Tag maintainers for urgent matters

Thank you for contributing! 🎉
