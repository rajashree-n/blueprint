# Technical Plan: {{FEATURE_NAME}}

## Architecture Overview

### High-Level Diagram
```
{{ASCII_DIAGRAM_OR_DESCRIPTION}}
```

## Technology Decisions

### Decision 1: {{CHOICE}} vs {{ALTERNATIVE}}
**Why {{CHOICE}}?**
- {{REASON_1}}
- {{REASON_2}}

**Tradeoffs**:
- {{TRADEOFF}}

**Rationale**: {{DECISION_RATIONALE}}

## Component Design

### Component: {{NAME}}
**Purpose**: {{PURPOSE}}
**Responsibilities**:
- {{RESPONSIBILITY_1}}
- {{RESPONSIBILITY_2}}

**Dependencies**:
- {{DEPENDENCY}}

**Interfaces**:
```typescript
interface {{NAME}} {
  {{METHOD}}: ({{PARAMS}}) => {{RETURN_TYPE}}
}
```

## Data Flow

```
{{DATA_FLOW_DIAGRAM}}
```

## Integration Points

### With {{EXISTING_SYSTEM}}
- **How**: {{INTEGRATION_METHOD}}
- **Data Format**: {{FORMAT}}
- **Error Handling**: {{STRATEGY}}

## Deployment Strategy

### Phase 1: {{PHASE}}
- {{STEP}}

### Phase 2: {{PHASE}}
- {{STEP}}

### Rollback Plan
- {{ROLLBACK_STEPS}}

## Known Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| {{RISK}} | {{PROB}} | {{IMPACT}} | {{MITIGATION}} |

## Performance Considerations

- **Optimization**: {{TECHNIQUE}}
- **Caching**: {{STRATEGY}}
- **Monitoring**: {{METRICS}}

---
*Reviewed by: {{NAME}} | Date: {{DATE}}*