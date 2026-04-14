# Project Memory

This directory stores **persistent project knowledge** that accumulates over time. Unlike specifications (which are feature-specific), memory contains cross-cutting knowledge that applies to the entire project.

## Structure

```
.memory/
├── README.md                    # This file
├── decisions.md                 # Architecture Decision Records (ADRs)
├── patterns.md                  # Coding patterns and conventions
├── dependencies.md              # External dependencies and rationale
├── glossary.md                  # Project-specific terms
└── lessons.md                   # Lessons learned from implementations
```

## Files

### decisions.md
**Purpose**: Document significant architecture decisions
**Format**: Architecture Decision Records (ADRs)

```
# Decision: Use PostgreSQL over MongoDB

## Status: Accepted
## Date: 2024-01-15

## Context
We need to store user data with complex relationships...

## Decision
We will use PostgreSQL as our primary database...

## Consequences
- Positive: ACID compliance, complex queries
- Negative: Schema migrations required
- Risk: Learning curve for team
```

### patterns.md
**Purpose**: Document coding patterns and conventions
**Contents**:
- Error handling patterns
- Data validation approaches
- API response formats
- Logging conventions
- Testing patterns

### dependencies.md
**Purpose**: Track external dependencies and why we chose them
**Contents**:
- Libraries with version ranges
- Rationale for each dependency
- Known issues or limitations
- Upgrade plans

### glossary.md
**Purpose**: Define project-specific terms
**Contents**:
- Domain-specific vocabulary
- Abbreviations and acronyms
- Technical terms with context

### lessons.md
**Purpose**: Capture lessons from implementations
**Contents**:
- What worked well
- What didn't work
- Performance insights
- Security considerations
- Debugging tips

## Usage Guidelines

### When to Add to Memory
- After completing a significant feature
- When discovering a better approach
- After resolving a major technical challenge
- When establishing a new pattern
- After making an architecture decision

### How to Reference Memory
When working with AI assistants:
```
Remember our established patterns from .memory/patterns.md
Check .memory/decisions.md for similar architecture choices
Review .memory/dependencies.md for library recommendations
```

### Maintenance
- Review memory files quarterly
- Update outdated information
- Remove obsolete decisions
- Consolidate duplicate entries
- Archive old lessons into summaries

## Integration with Framework

Memory files are referenced in:
- **Specifications**: Link to relevant past decisions
- **Plans**: Reference established patterns
- **Tasks**: Note dependencies from memory
- **AI Prompts**: Include relevant memory context

## Examples

### From decisions.md:
```
## Decision: API Response Format

**Status**: Accepted
**Context**: Need consistent API responses across all endpoints
**Decision**: Use JSON:API specification for all REST endpoints
**Rationale**: Standard format, good tooling support, pagination built-in
```

### From patterns.md:
```
## Error Handling Pattern

Always use this structure for API errors:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email format is invalid",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  }
}
```
```

### From dependencies.md:
```
## Express.js v4.18.x

**Purpose**: Web framework for API endpoints
**Why Chosen**: Mature, large ecosystem, TypeScript support
**Constraints**: Must use middleware pattern
**Upgrade Path**: v5.x when stable
```