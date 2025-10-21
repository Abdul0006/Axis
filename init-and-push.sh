#!/bin/bash

# Initialize git repository (if not already initialized)
git init

# Check if we're on master branch and rename it to main if needed
current_branch=$(git branch --show-current)
if [ "$current_branch" = "master" ]; then
  git branch -m master main
fi

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: Governance Axis website"

# Add remote origin (if not already added)
git remote add origin https://github.com/Abdul0006/governance-axis.git

# Push to GitHub
git push -u origin main