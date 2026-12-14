#!/bin/sh
# Builds the demo and publishes it to the gh-pages branch, which GitHub Pages serves.
# Needs the GitHub CLI signed in to an account that can push to this repo.
set -e
cd "$(dirname "$0")/.."
npm run build

dist="$PWD/dist"
remote=$(git remote get-url origin)
name=$(git config user.name)
email=$(git config user.email)
site=$(mktemp -d)

git clone -q --depth 1 --branch gh-pages "$remote" "$site" 2>/dev/null ||
  { git init -q -b gh-pages "$site" && git -C "$site" remote add origin "$remote"; }

cd "$site"
git rm -rq --ignore-unmatch .
cp -R "$dist/." .
touch .nojekyll
git add -A
if git diff --cached --quiet; then
  echo "The live site is already up to date."
  exit 0
fi
git -c user.name="$name" -c user.email="$email" commit -q -m "Deploy demo"
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin gh-pages
