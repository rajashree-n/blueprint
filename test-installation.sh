#!/bin/bash

# Dev Blueprint Framework Installation Test Script
# Run this after installing the package to verify everything works

echo "🧪 Testing Dev Blueprint Framework Installation"
echo "====================================="

# Check if dev-blueprint command is available
if command -v dev-blueprint &> /dev/null; then
    echo "✅ Dev Blueprint command found in PATH"
else
    echo "❌ Dev Blueprint command not found in PATH"
    echo "   Make sure you installed with: npm install -g dev-blueprint"
    exit 1
fi

# Test help command
echo ""
echo "📋 Testing help command:"
dev-blueprint help

# Test init command in temp directory
echo ""
echo "🏗️  Testing init command:"
TEMP_DIR=$(mktemp -d)
cd "$TEMP_DIR"
echo "   Working in: $TEMP_DIR"

dev-blueprint init

if [ -d ".myframework" ] && [ -d "specs" ] && [ -d ".memory" ]; then
    echo "✅ Framework initialized successfully"
else
    echo "❌ Framework initialization failed"
    exit 1
fi

# Test spec creation
echo ""
echo "📝 Testing spec creation:"
dev-blueprint spec test-feature

if [ -f "specs/test-feature/specification.md" ]; then
    echo "✅ Specification created successfully"
else
    echo "❌ Specification creation failed"
    exit 1
fi

# Test status command
echo ""
echo "📊 Testing status command:"
dev-blueprint status test-feature

# Cleanup
cd /
rm -rf "$TEMP_DIR"

echo ""
echo "🎉 All tests passed! Blueprint Framework is ready to use."
echo ""
echo "Next steps:"
echo "  1. Create a new project: mkdir my-project && cd my-project"
echo "  2. Initialize Dev Blueprint: dev-blueprint init"
echo "  3. Start building: dev-blueprint spec my-first-feature"