# Contribution Guide

Thank you for contributing to the Blueprint framework! This file describes how to contribute, report issues, and help improve the project.

## How to Contribute

1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes.
4. Commit with a clear message:
   ```bash
   git commit -m "Add feature: ..."
   ```
5. Push your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
6. Open a Pull Request.

## Contribution Types

- Bug fixes
- Documentation improvements
- New templates or CLI enhancements
- Workflow automation or publishing improvements

## Pull Request Checklist

- [ ] I have read the project documentation and contribution guide.
- [ ] My changes are covered by tests or validation steps.
- [ ] I updated relevant documentation if necessary.
- [ ] I followed the existing code style and naming conventions.
- [ ] I verified the CLI still works after my changes.

## Issue Reporting

To report a bug or request a feature, provide:

- A clear summary of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Any relevant logs or screenshots

## Workflow Guidelines

- Keep changes focused and small.
- Use descriptive commit messages.
- Prefer one feature/fix per PR.
- Reference related issues in the PR description.

## Code Style

- Use `kebab-case` for file and directory names.
- Use `camelCase` for JavaScript/TypeScript functions.
- Use `PascalCase` for classes and constructor functions.
- Keep functions short and focused.

## Testing

If you add or modify commands, please verify them by running:

```bash
node bin/dev-blueprint-cli.js help
```

If you modify package metadata or scripts, confirm by running:

```bash
npm test
```

## License

By contributing, you agree that your contributions will be licensed under the project’s MIT license.
