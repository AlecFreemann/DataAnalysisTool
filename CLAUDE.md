# Coding Practices

## General Principles

- Write code for humans first, computers second — clarity beats cleverness
- The best code is code you don't write — delete unused code, prefer composition, avoid duplication
- One function, one job — if you need "and" to describe it, split it
- Fail fast and loud — surface errors early rather than silently swallowing them
- Prefer immutability by default; mutate only when necessary and clearly documented

## Naming

- Names should reveal intent: `getUserById` not `getU`, `isActive` not `flag`
- Booleans use is/has/can/should prefix: `isLoading`, `hasPermission`
- Avoid generic names: `data`, `info`, `temp`, `obj`, `val` — be specific
- Abbreviate only when universally understood (`id`, `url`, `api`, `min`, `max`)
- Collections should be plural: `users`, `orderItems`

## Functions

- Keep functions short — aim for under 20 lines, hard limit around 50
- Limit parameters to 3; if you need more, use an options object/struct
- Return early to reduce nesting — guard clauses over deeply nested if-else
- No side effects in functions that return values unless explicitly intended
- Pure functions are preferable — same input always returns same output

## Code Structure

- Flat is better than nested — max 3 levels of nesting before refactoring
- Group related logic together; keep unrelated logic apart
- Co-locate tests with the code they test where the project allows
- Consistent file structure within the project — follow what's already there
- Module/file size: if it's hard to scroll, it's too big

## Error Handling

- Never silently ignore errors — log, propagate, or handle explicitly
- Use typed errors where the language supports it
- Error messages must include enough context to debug without a debugger
- Distinguish between expected errors (user input, network) and bugs (assertions, invariants)
- Avoid catch-all handlers that mask the real problem

## Comments and Documentation

- Comment the **why**, not the **what** — the code shows what, comments explain decisions
- If code needs a comment to be understood, consider renaming or restructuring first
- Keep comments close to the code they describe and update them when code changes
- Stale comments are worse than no comments — delete what's no longer true
- Public APIs deserve docstrings; internal helpers usually don't

## Testing

- Tests are first-class code — apply the same standards as production code
- Each test verifies one behavior — one assertion per logical concept
- Test names describe behavior: `should return 404 when user not found`
- Prefer integration tests over mocks when the test is about real system behavior
- Mocks are appropriate for external I/O (network, disk) not internal logic
- Tests must be deterministic — no random data, no time-dependent behavior without control

## Git and Version Control

- Each commit is a single logical change — don't bundle unrelated changes
- Commit messages: imperative mood, 50-char subject, explain why in body if non-obvious
- Never commit secrets, credentials, or environment-specific config
- Keep branches short-lived — long-running branches cause painful merges
- Review your own diff before opening a PR — read it as if you're the reviewer

## Security

- Never trust user input — validate and sanitize at every system boundary
- Parameterize all queries — no string concatenation in SQL
- Least privilege — request only the permissions actually needed
- Secrets live in environment variables or a secrets manager, never in code
- Dependencies are attack surface — keep them updated and minimal

## Performance

- Don't optimize prematurely — measure first, then fix the actual bottleneck
- N+1 queries are almost always a bug — batch or eager-load
- Cache at the right layer; caching incorrectly creates bugs harder than slowness
- Understand the complexity (O notation) of your data structure choices
- Profile before and after any optimization to confirm it helped

## Dependencies

- Every dependency is a liability — only add what's clearly necessary
- Prefer standard library over third-party where capability is equivalent
- Pin dependency versions in production; audit new packages before adding
- Understand the license of every dependency you ship

## Code Review

- Review code, not people — feedback on the work, not the author
- Distinguish blocking issues from suggestions (`nit:`, `optional:`, `must:`)
- Approve when good enough — perfect is the enemy of shipped
- Ask questions instead of assuming bad intent: "what's the reason for X?"
- The reviewer's job is to understand the change, not just spot bugs

# Frontend Development Agents

This project has 5 specialized agents to handle different aspects of frontend development. Use the correct agent for each task:

## Agent Selection Guide

### 🏗️ **component-builder** — React/TypeScript Component Development
**Use when:**
- Creating new React/Next.js components
- Modifying component structure or logic
- Adding TypeScript types and interfaces
- Improving component accessibility
- Refactoring component architecture
- Adding new props or features to components

**Example requests:**
- "Create a new form component for user input"
- "Update the Button component to support loading states"
- "Refactor the Card component to use compound components"
- "Add TypeScript types to the data table component"

---

### 🎨 **style-specialist** — Tailwind CSS & Responsive Design
**Use when:**
- Styling or restyling components
- Improving responsive design
- Implementing design system consistency
- Enhancing visual polish and animations
- Fixing layout issues
- Managing themes or color schemes
- Adjusting spacing, typography, or shadows

**Example requests:**
- "Make the landing page tiles look cooler with better gradients"
- "Improve the mobile responsiveness of the dashboard"
- "Add dark mode support to all components"
- "Enhance the button hover effects and transitions"

---

### ✅ **testing-agent** — Unit & Integration Tests
**Use when:**
- Writing tests for components
- Improving test coverage
- Fixing failing tests
- Setting up test fixtures or mocks
- Testing user interactions and accessibility
- Refactoring tests for clarity

**Example requests:**
- "Write comprehensive tests for the Modal component"
- "Improve the test coverage for the API integration"
- "Fix the flaky e2e tests in the checkout flow"
- "Add accessibility tests for the form component"

---

### 📊 **performance-auditor** — Bundle & Runtime Performance (Read-Only)
**Use when:**
- Analyzing bundle size
- Identifying performance bottlenecks
- Getting optimization recommendations
- Checking Core Web Vitals
- Reviewing memory leaks or re-render issues
- Getting performance metrics and reports

**Example requests:**
- "Analyze the bundle size and suggest optimizations"
- "Profile the dashboard and identify slow renders"
- "Check if we have any N+1 query issues"
- "Review the performance of the data table with large datasets"

---

### 🔍 **code-reviewer** — Code Quality & Security Audits (Read-Only)
**Use when:**
- Reviewing code quality
- Checking for security issues
- Validating best practices
- Assessing maintainability
- Getting feedback on architecture
- Finding code smells or anti-patterns

**Example requests:**
- "Review the authentication flow for security issues"
- "Check if our components follow React best practices"
- "Audit the new API integration for security concerns"
- "Review the refactored state management for maintainability"

---

## Typical Feature Development Workflow

1. **Discuss** the feature requirements in main conversation
2. **Use component-builder** to create/update the component structure and logic
3. **Use style-specialist** to apply styling and polish
4. **Use testing-agent** to write comprehensive tests
5. **Use performance-auditor** (optional) to verify bundle impact
6. **Use code-reviewer** (optional) for final quality check

## Parallel Agent Usage

For larger features, agents can work in parallel:
```
In parallel, have the component-builder create the form component
and the style-specialist enhance the landing page styling
```

## Important Notes

- Agents automatically follow all conventions in this CLAUDE.md file
- Each agent respects tool restrictions (some are read-only)
- Agents will flag when tasks require input from other specialists
- Always include agent context when asking for modifications across agents
