# Specifications Directory

This directory contains the **source of truth** for all features in development. Each feature has its own subdirectory with three key artifacts:

## Structure

```
specs/
├── README.md                    # This file
├── [feature-name]/
│   ├── specification.md         # What we're building (requirements)
│   ├── plan.md                  # How we'll build it (architecture)
│   └── tasks.md                 # Implementation breakdown
└── archive/                     # Completed features
    └── [completed-feature]/
        ├── specification.md
        ├── plan.md
        └── tasks.md
```

## Artifact Descriptions

### specification.md
**Purpose**: Defines WHAT we're building
**Contents**:
- Business context and user stories
- Success criteria (testable acceptance criteria)
- Data models and API contracts
- Error handling and edge cases
- Performance requirements
- Security considerations

**Format**: Uses GIVEN/WHEN/THEN for user stories

### plan.md
**Purpose**: Defines HOW we'll build it
**Contents**:
- Technical architecture and design decisions
- Technology choices with rationale
- Component interfaces and data flow
- Integration points and deployment strategy
- Risk assessment and mitigation plans

**Format**: Architecture Decision Records (ADRs) for major choices

### tasks.md
**Purpose**: Breaks implementation into atomic units
**Contents**:
- Tasks sized for 2-4 hour completion
- Acceptance criteria for each task
- Dependencies between tasks
- Test cases and validation steps
- File paths to create/modify

**Format**: Phased approach with clear deliverables

## Workflow

1. **Create Specification** - Define requirements clearly
2. **Review & Approve** - Product + Tech lead sign-off
3. **Create Plan** - Design technical solution
4. **Review & Approve** - Architecture review
5. **Create Tasks** - Break into implementable units
6. **Implement** - Code following specs and plans
7. **Verify** - All acceptance criteria met
8. **Archive** - Move completed specs here

## Quality Standards

### Specifications Must Include:
- [ ] At least 3 success criteria
- [ ] User stories in GIVEN/WHEN/THEN format
- [ ] Complete data model definition
- [ ] All API endpoints documented
- [ ] Error scenarios identified
- [ ] Performance targets specified

### Plans Must Include:
- [ ] Architecture diagram or description
- [ ] Technology decisions with rationale
- [ ] Component design and interfaces
- [ ] Data flow documentation
- [ ] Deployment and rollback strategy

### Tasks Must Include:
- [ ] Estimates (small/medium/large)
- [ ] Acceptance criteria for each task
- [ ] Dependencies clearly stated
- [ ] Test cases defined
- [ ] Files to create/modify listed

## Version Control

- Use git for all specification changes
- Commit specifications with feature branches
- Tag releases with specification versions
- Archive completed features with release tags

## AI Integration

When asking AI to work on features:
- Reference the specification for requirements
- Include relevant sections from the plan
- Point to specific tasks and acceptance criteria
- Remind AI of constitution rules

Example:
```
Implement task 1.2 according to:
- Specification: specs/user-auth/specification.md (API endpoints section)
- Plan: specs/user-auth/plan.md (Database layer design)
- Constitution: .myframework/constitution.md (Code standards)
```