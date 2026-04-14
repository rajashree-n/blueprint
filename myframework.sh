#!/bin/bash

# Simple SDD workflow script

case "$1" in
  init)
    echo "🚀 Initializing SDD project"
    mkdir -p .myframework/templates .myframework/prompts
    mkdir -p specs .memory
    echo "✅ Done"
    ;;
  
  spec)
    FEATURE=$2
    echo "📝 Creating spec for: $FEATURE"
    mkdir -p "specs/$FEATURE"
    cp ".myframework/templates/specification.md" "specs/$FEATURE/specification.md"
    sed -i '' "s/{{FEATURE_NAME}}/$FEATURE/g" "specs/$FEATURE/specification.md"
    echo "✅ Created: specs/$FEATURE/specification.md"
    echo "📋 Next: Edit this file with your requirements"
    ;;
  
  plan)
    FEATURE=$2
    echo "🏗️  Creating plan for: $FEATURE"
    cp ".myframework/templates/plan.md" "specs/$FEATURE/plan.md"
    sed -i '' "s/{{FEATURE_NAME}}/$FEATURE/g" "specs/$FEATURE/plan.md"
    echo "✅ Created: specs/$FEATURE/plan.md"
    ;;
  
  tasks)
    FEATURE=$2
    echo "✅ Creating tasks for: $FEATURE"
    cp ".myframework/templates/tasks.md" "specs/$FEATURE/tasks.md"
    sed -i '' "s/{{FEATURE_NAME}}/$FEATURE/g" "specs/$FEATURE/tasks.md"
    echo "✅ Created: specs/$FEATURE/tasks.md"
    ;;
  
  status)
    FEATURE=$2
    echo ""
    echo "📊 Status: $FEATURE"
    echo ""
    [ -f "specs/$FEATURE/specification.md" ] && echo "✅ Specification" || echo "⭕ Specification"
    [ -f "specs/$FEATURE/plan.md" ] && echo "✅ Plan" || echo "⭕ Plan"
    [ -f "specs/$FEATURE/tasks.md" ] && echo "✅ Tasks" || echo "⭕ Tasks"
    echo ""
    ;;
  
  *)
    echo "Usage:"
    echo "  $0 init                      # Initialize project"
    echo "  $0 spec <feature-name>       # Create specification"
    echo "  $0 plan <feature-name>       # Create plan"
    echo "  $0 tasks <feature-name>      # Create tasks"
    echo "  $0 status <feature-name>     # Show progress"
    ;;
esac