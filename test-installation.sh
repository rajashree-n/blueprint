#!/bin/bash

# Blueprint Framework Installation Test Script
# Run this after installing the package to verify everything works

echo "🧪 Testing Blueprint Framework Installation"
echo "====================================="

# Check if blueprint command is available
if command -v blueprint &> /dev/null; then
    echo "✅ Blueprint command found in PATH"
else
    echo "❌ Blueprint command not found in PATH"
    echo "   Make sure you installed with: npm install -g blueprint-framework"
    exit 1
fi

# Test help command
echo ""
echo "📋 Testing help command:"
blueprint help

# Test init command in temp directory
echo ""
echo "🏗️  Testing init command:"
TEMP_DIR=$(mktemp -d)
cd "$TEMP_DIR"
echo "   Working in: $TEMP_DIR"

blueprint init

if [ -d ".myframework" ] && [ -d "specs" ] && [ -d ".memory" ]; then
    echo "✅ Framework initialized successfully"
else
    echo "❌ Framework initialization failed"
    exit 1
fi

# Test spec creation
echo ""
echo "📝 Testing spec creation:"
blueprint spec test-feature

if [ -f "specs/test-feature/specification.md" ]; then
    echo "✅ Specification created successfully"
else
    echo "❌ Specification creation failed"
    exit 1
fi

# Test status command
echo ""
echo "📊 Testing status command:"
blueprint status test-feature

# Cleanup
cd /
rm -rf "$TEMP_DIR"

echo ""
echo "🎉 All tests passed! Blueprint Framework is ready to use."
echo ""
echo "Next steps:"
echo "  1. Create a new project: mkdir my-project && cd my-project"
echo "  2. Initialize Blueprint: blueprint init"
echo "  3. Start building: blueprint spec my-first-feature"