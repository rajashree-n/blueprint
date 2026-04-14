# Project Constitution

## Core Principles

### 1. Modular First
- Every feature starts as a standalone module
- No monolithic changes
- Clear component boundaries

### 2. Test-Driven
- Write tests before implementation
- 80% minimum code coverage
- All acceptance criteria must have tests

### 3. Documentation as Code
- Every public API documented with examples
- TypeDoc/JSDoc for all functions
- Architecture decisions in DECISIONS.md

### 4. Performance Conscious
- No N+1 queries
- Bundle size limits: 500KB gzipped for client
- Response time limits: <200ms for API endpoints

## Technology Stack

- **Language**: TypeScript 5.x
- **Runtime**: Node.js 20+
- **Testing**: Jest + React Testing Library
- **Database**: PostgreSQL
- **API Style**: REST with JSON, OpenAPI 3.0

## Code Standards

### Naming Conventions
- Files: kebab-case
- Directories: lowercase
- Classes: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE

### Structure Rules
```
src/
├── domain/          # Business logic (no framework dependencies)
├── application/     # Use cases, orchestration
├── infrastructure/  # Database, external APIs
└── presentation/    # UI/API controllers
```

### Required PR Checklist
- [ ] Spec created and reviewed
- [ ] Tests written for all new functions
- [ ] No console.log in production code
- [ ] Documentation updated
- [ ] Performance impact analyzed
- [ ] Architecture Decision Record (ADR) if major change

## Enforcement Rules

### No Code Without Spec
Every piece of production code must be traceable back to a specification section.

### No Spec Without Requirements
Specifications must include:
- Success criteria
- User stories (GIVEN/WHEN/THEN)
- Edge cases
- Error handling

### Specs Are Immutable Between Phases
Once implementation begins, specs can only be modified through a "spec update" process that requires human review.

## Review Authority

- **Constitution Changes**: Tech lead approval
- **Specification Changes**: Product + Tech lead
- **Implementation Review**: Peer review against spec compliance