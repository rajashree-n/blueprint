#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get the directory where this script is located
const scriptDir = path.dirname(__filename);
const packageRoot = path.resolve(scriptDir, '..');

// Template source directory
const templateDir = path.join(packageRoot, 'templates');

function copyTemplate(templateName, targetPath, featureName) {
  const templatePath = path.join(templateDir, templateName);
  const targetDir = path.dirname(targetPath);

  // Ensure target directory exists
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Copy template
  if (fs.existsSync(templatePath)) {
    let content = fs.readFileSync(templatePath, 'utf8');

    // Replace placeholders
    if (featureName) {
      content = content.replace(/\{\{FEATURE_NAME\}\}/g, featureName);
      content = content.replace(/\{\{DATE\}\}/g, new Date().toISOString().split('T')[0]);
    }

    fs.writeFileSync(targetPath, content);
    return true;
  }
  return false;
}

function initFramework() {
  console.log('🚀 Initializing Dev Blueprint project');

  const dirs = [
    '.myframework/templates',
    '.myframework/prompts',
    '.myframework/schemas',
    'specs',
    '.memory'
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Copy framework files
  const frameworkFiles = [
    ['constitution.md', '.myframework/constitution.md'],
    ['config.yml', '.myframework/config.yml'],
    ['spec-prompt.txt', '.myframework/prompts/spec-prompt.txt'],
    ['plan-prompt.txt', '.myframework/prompts/plan-prompt.txt'],
    ['specification.md', '.myframework/templates/specification.md'],
    ['plan.md', '.myframework/templates/plan.md'],
    ['tasks.md', '.myframework/templates/tasks.md']
  ];

  frameworkFiles.forEach(([source, target]) => {
    const sourcePath = path.join(templateDir, source);
    if (fs.existsSync(sourcePath)) {
      const targetDir = path.dirname(target);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.copyFileSync(sourcePath, target);
    }
  });

  console.log('✅ Dev Blueprint framework initialized');
}

function createSpec(featureName) {
  console.log(`📝 Creating spec for: ${featureName}`);
  const specPath = `specs/${featureName}/specification.md`;

  if (copyTemplate('specification.md', specPath, featureName)) {
    console.log(`✅ Created: ${specPath}`);
    console.log('📋 Next: Edit this file with your requirements');
  } else {
    console.error('❌ Failed to create specification');
  }
}

function createPlan(featureName) {
  console.log(`🏗️  Creating plan for: ${featureName}`);
  const planPath = `specs/${featureName}/plan.md`;

  if (copyTemplate('plan.md', planPath, featureName)) {
    console.log(`✅ Created: ${planPath}`);
  } else {
    console.error('❌ Failed to create plan');
  }
}

function createTasks(featureName) {
  console.log(`✅ Creating tasks for: ${featureName}`);
  const tasksPath = `specs/${featureName}/tasks.md`;

  if (copyTemplate('tasks.md', tasksPath, featureName)) {
    console.log(`✅ Created: ${tasksPath}`);
  } else {
    console.error('❌ Failed to create tasks');
  }
}

function showStatus(featureName) {
  console.log(`\n📊 Status: ${featureName}\n`);

  const files = [
    { name: 'specification.md', phase: 'Specification' },
    { name: 'plan.md', phase: 'Plan' },
    { name: 'tasks.md', phase: 'Tasks' }
  ];

  files.forEach(file => {
    const exists = fs.existsSync(`specs/${featureName}/${file.name}`);
    console.log(`  ${exists ? '✅' : '⭕'} ${file.phase}: ${file.name}`);
  });

  console.log();
}

function showHelp() {
  console.log(`
Dev Blueprint Framework v1.0.0

Usage:
  dev-blueprint init                      # Initialize Dev Blueprint in current project
  dev-blueprint spec <feature-name>       # Create specification
  dev-blueprint plan <feature-name>       # Create technical plan
  dev-blueprint tasks <feature-name>      # Create task breakdown
  dev-blueprint status <feature-name>     # Show progress
  dev-blueprint help                      # Show this help

Examples:
  dev-blueprint init
  dev-blueprint spec user-authentication
  dev-blueprint plan user-authentication
  dev-blueprint tasks user-authentication
  dev-blueprint status user-authentication

For more information, visit: https://github.com/rajashree-n/dev-blueprint
`);
}

// Main CLI logic
const [,, command, ...args] = process.argv;

switch (command) {
  case 'init':
    initFramework();
    break;

  case 'spec':
    if (!args[0]) {
      console.error('❌ Please provide a feature name');
      console.log('Usage: sdd spec <feature-name>');
      process.exit(1);
    }
    createSpec(args[0]);
    break;

  case 'plan':
    if (!args[0]) {
      console.error('❌ Please provide a feature name');
      console.log('Usage: sdd plan <feature-name>');
      process.exit(1);
    }
    createPlan(args[0]);
    break;

  case 'tasks':
    if (!args[0]) {
      console.error('❌ Please provide a feature name');
      console.log('Usage: sdd tasks <feature-name>');
      process.exit(1);
    }
    createTasks(args[0]);
    break;

  case 'status':
    if (!args[0]) {
      console.error('❌ Please provide a feature name');
      console.log('Usage: sdd status <feature-name>');
      process.exit(1);
    }
    showStatus(args[0]);
    break;

  case 'help':
  case '--help':
  case '-h':
    showHelp();
    break;

  default:
    console.error(`❌ Unknown command: ${command}`);
    showHelp();
    process.exit(1);
}