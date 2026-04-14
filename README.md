# Dev Blueprint Framework

[![npm version](https://badge.fury.io/js/dev-blueprint.svg)](https://badge.fury.io/js/dev-blueprint)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A framework for **Spec-Driven Development** that transforms how AI coding agents build software by establishing **specifications as the source of truth** instead of chat prompts.

## 🚀 Installation

### Global Installation (Recommended)

```bash
npm install -g dev-blueprint
```

This makes the `dev-blueprint` command available globally on your system.

### Local Installation

```bash
npm install --save-dev dev-blueprint
```

Then use `npx dev-blueprint` or add scripts to your `package.json`:

```json
{
  "scripts": {
    "dev-blueprint:init": "dev-blueprint init",
    "dev-blueprint:spec": "dev-blueprint spec",
    "dev-blueprint:plan": "dev-blueprint plan",
    "dev-blueprint:tasks": "dev-blueprint tasks",
    "dev-blueprint:status": "dev-blueprint status"
  }
}
```

## 📋 Quick Start

```bash
# Initialize Dev Blueprint in any project
dev-blueprint init

# Create a specification for a new feature
dev-blueprint spec user-authentication

# Edit specs/user-authentication/specification.md with your requirements

# Create a technical plan
dev-blueprint plan user-authentication

# Create implementation tasks
dev-blueprint tasks user-authentication

# Check progress
dev-blueprint status user-authentication
```

## 🎯 What is Spec-Driven Development?

Dev Blueprint establishes **specifications as the source of truth** for software development:

1. **Specifications First**: Write detailed requirements before any code
2. **AI-Guided Development**: Use AI assistants with structured context
3. **Traceable Implementation**: Every line of code links back to requirements
4. **Quality Gates**: Human review at each phase
5. **Consistent Process**: Standardized workflow for all features

## 📁 Framework Structure

After running `dev-blueprint init`, your project gets this structure:

```
.myframework/                    # Framework configuration
├── constitution.md              # Immutable development rules
├── config.yml                   # Project-specific settings
├── templates/                   # Artifact templates
│   ├── specification.md
│   ├── plan.md
│   └── tasks.md
└── prompts/                     # AI instruction templates

specs/                           # Source of truth
└── [feature-name]/
    ├── specification.md         # What we're building
    ├── plan.md                  # How we'll build it
    └── tasks.md                 # Implementation breakdown

.memory/                         # Project knowledge
├── decisions.md                 # Architecture decisions
├── patterns.md                  # Coding patterns
└── dependencies.md              # External dependencies
```

## 🛠️ Commands

| Command | Description |
|---------|-------------|
| `dev-blueprint init` | Initialize Dev Blueprint framework in current project |
| `dev-blueprint spec <feature>` | Create specification template |
| `dev-blueprint plan <feature>` | Create technical plan template |
| `dev-blueprint tasks <feature>` | Create task breakdown template |
| `dev-blueprint status <feature>` | Show completion status |
| `dev-blueprint help` | Show this help information |

## 📝 Development Workflow

### Phase 1: Specification
```bash
dev-blueprint spec user-login
# Edit specs/user-login/specification.md
```
- Define business requirements
- Write user stories (GIVEN/WHEN/THEN)
- Set success criteria
- Document APIs and data models

### Phase 2: Planning
```bash
dev-blueprint plan user-login
# Edit specs/user-login/plan.md
```
- Design technical architecture
- Choose technologies
- Define component interfaces
- Plan deployment strategy

### Phase 3: Tasks
```bash
dev-blueprint tasks user-login
# Edit specs/user-login/tasks.md
```
- Break into 2-4 hour tasks
- Define acceptance criteria
- Identify dependencies

### Phase 4: Implementation
Use AI assistants with context:
```
Implement task 1.1 according to:
- Specification: specs/user-login/specification.md
- Plan: specs/user-login/plan.md
- Constitution: .myframework/constitution.md
```

## 🤖 AI Integration

### With Claude/Cursor
```
You: Create a specification for user authentication

Dev Blueprint Context:
- Use template: .myframework/templates/specification.md
- Follow constitution: .myframework/constitution.md
- Include 3+ success criteria
- Use GIVEN/WHEN/THEN format
- Define API endpoints
```

### With GitHub Copilot
```
You: @copilot implement user auth API

Dev Blueprint Requirements:
- Specification: specs/user-auth/specification.md (API section)
- Plan: specs/user-auth/plan.md (architecture)
- Constitution: .myframework/constitution.md (code standards)
```

## ⚙️ Configuration

### Constitution (`constitution.md`)
Immutable rules that govern all development:
- Test-Driven Development
- Modular architecture
- Performance requirements
- Code standards

### Config (`config.yml`)
Project-specific settings:
- Required specification sections
- Task estimation scales
- AI model preferences
- Validation rules

## 📊 Quality Assurance

The framework includes quality gates:

- ✅ **Specification Review**: Product + Tech lead approval
- ✅ **Plan Review**: Architecture validation
- ✅ **Task Validation**: Acceptance criteria defined
- ✅ **Implementation**: Tests pass, code follows constitution
- ✅ **Traceability**: Every code change links to specs

## 🔧 Advanced Usage

### Custom Templates
Modify templates in `.myframework/templates/` for your domain:
- Add domain-specific sections
- Include organization-specific requirements
- Customize for different project types

### Team Workflow
```bash
# Team lead creates spec
dev-blueprint spec payment-processing

# Team reviews and approves
# Then creates plan
dev-blueprint plan payment-processing

# Developer creates tasks
dev-blueprint tasks payment-processing

# AI implements following specs
```

### Integration with CI/CD
Add to your CI pipeline:
```yaml
# .github/workflows/sdd-validation.yml
- name: Validate Specifications
  run: |
    sdd status $FEATURE_NAME
    # Add custom validation logic
```

## 🌟 Benefits

- **Consistency**: Standardized approach across all features
- **Quality**: Comprehensive specs prevent misunderstandings
- **AI-Friendly**: Structured context guides assistants
- **Traceable**: Every decision documented and linked
- **Scalable**: Works for teams of any size
- **Reviewable**: Human-reviewable artifacts at every phase

## 📚 Examples

### Web API Feature
```bash
dev-blueprint spec user-registration
dev-blueprint plan user-registration
dev-blueprint tasks user-registration
# Implement with AI using spec context
```

### Mobile App Feature
```bash
dev-blueprint spec offline-sync
dev-blueprint plan offline-sync
dev-blueprint tasks offline-sync
# AI implements following mobile-specific requirements
```

### Data Pipeline Feature
```bash
dev-blueprint spec data-aggregation
dev-blueprint plan data-aggregation
dev-blueprint tasks data-aggregation
# AI implements with data processing specs
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🔗 Links

- [GitHub Repository](https://github.com/yourusername/sdd-framework)
- [Documentation](https://github.com/yourusername/sdd-framework/wiki)
- [Issues](https://github.com/yourusername/sdd-framework/issues)

---

**Transform your development workflow with Spec-Driven Development!** 🚀

### 1. Specification Phase
- Create detailed requirements using GIVEN/WHEN/THEN user stories
- Define success criteria and acceptance tests
- Document API contracts and data models
- Identify edge cases and error handling

### 2. Planning Phase
- Design technical architecture
- Choose technologies and frameworks
- Define component interfaces
- Plan deployment and integration

### 3. Task Breakdown Phase
- Break implementation into 2-4 hour tasks
- Define acceptance criteria for each task
- Identify dependencies and risks
- Estimate effort and complexity

### 4. Implementation Phase
- Implement tasks following the specification
- Write tests before code (TDD)
- Follow constitution rules and code standards
- Update documentation

## AI Integration

When working with AI coding assistants (Cursor, Claude Code, etc.):

```
You: Create a specification for user authentication

Framework Context:
- Use template: .myframework/templates/specification.md
- Follow constitution: .myframework/constitution.md
- Include at least 3 success criteria
- Use GIVEN/WHEN/THEN for user stories
- Define data model and API endpoints
```

## Constitution Rules

All development must follow these immutable rules:

- **Spec First**: Always write specification before code
- **Test-Driven**: Tests written before implementation
- **Modular Design**: Clear component boundaries
- **Performance Conscious**: Meet latency and throughput targets
- **Documentation as Code**: All APIs documented with examples

## Commands

- `./myframework.sh init` - Initialize framework in new project
- `./myframework.sh spec <feature>` - Create specification template
- `./myframework.sh plan <feature>` - Create technical plan template
- `./myframework.sh tasks <feature>` - Create task breakdown template
- `./myframework.sh status <feature>` - Show completion status

## Example: Building User Authentication

```bash
# 1. Create specification
./myframework.sh spec user-authentication

# 2. Edit specs/user-authentication/specification.md
# - Add user stories (GIVEN/WHEN/THEN)
# - Define success criteria
# - Document API endpoints
# - List error cases

# 3. Create technical plan
./myframework.sh plan user-authentication

# 4. Edit specs/user-authentication/plan.md
# - Design architecture
# - Choose technologies
# - Define components

# 5. Create tasks
./myframework.sh tasks user-authentication

# 6. Edit specs/user-authentication/tasks.md
# - Break into 2-4 hour tasks
# - Define acceptance criteria

# 7. Implement with AI
# "Implement task 1.1 according to the specification and plan"
```

## Quality Gates

- ✅ Specification reviewed and approved
- ✅ Technical plan reviewed and approved
- ✅ All acceptance criteria defined
- ✅ Tests written for all requirements
- ✅ Code follows constitution rules
- ✅ Performance targets met
- ✅ Documentation updated

## Benefits

- **Consistency**: Standardized approach to all features
- **Quality**: Comprehensive specifications prevent misunderstandings
- **Traceability**: Every code change links back to requirements
- **AI-Friendly**: Clear context and templates guide AI assistants
- **Reviewable**: Human-reviewable artifacts at every phase
- **Scalable**: Framework works for teams of any size

## 📦 Publishing to npm

### Prerequisites
1. Create an npm account: `npm login`
2. Create a GitHub repository for the framework
3. Set up npm publishing access token

### Publishing Steps

1. **Update package.json** with your repository information:
   ```json
   {
     "repository": {
       "url": "https://github.com/yourusername/dev-blueprint.git"
     },
     "author": "Your Name"
   }
   ```

2. **Test locally**:
   ```bash
   npm install -g .
   dev-blueprint help
   ./test-installation.sh
   ```

3. **Publish to npm**:
   ```bash
   npm publish
   ```

4. **Set up automated publishing** (optional):
   - Add `NPM_TOKEN` secret to GitHub repository
   - The `.github/workflows/publish.yml` will handle releases

### Installation Verification

After publishing, users can verify installation:

```bash
# Install globally
npm install -g dev-blueprint

# Run installation test
curl -fsSL https://raw.githubusercontent.com/yourusername/dev-blueprint/main/test-installation.sh | bash
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly: `./test-installation.sh`
5. Commit changes: `git commit -m 'Add amazing feature'`
6. Push to branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🔗 Links

- [GitHub Repository](https://github.com/rajashree-n/dev-blueprint)
- [npm Package](https://www.npmjs.com/package/dev-blueprint)
- [Documentation](https://github.com/rajashree-n/dev-blueprint/wiki)
- [Issues](https://github.com/rajashree-n/dev-blueprint/issues)

---

**Transform your development workflow with Spec-Driven Development!** 🚀