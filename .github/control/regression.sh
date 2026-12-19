#!/usr/bin/env bash
set -euo pipefail
base=$1
candidate=$2
out=$3
here=$(cd "$(dirname "$0")" && pwd)
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$out"
for file in index.html CNAME app.js catalog.json patch.json users/mgr.html users/index.html users/mgr-only-ai.js users/mgr-only-quote.js montazh/index.html montazh/retail.json; do
 mkdir -p "$scratch/$(dirname "$file")"
 cp "$candidate/$file" "$scratch/$file"
done
test_block(){
  case=$1
  if node "$here/check.cjs" "$base" "$scratch" "$out/$case" >"$out/$case.log" 2>&1; then echo "Unsafe pass $case";exit 1;fi
  grep -F "BLOCK $2" "$out/$case.log"
  echo "EXPECTED BLOCK $case"
}
sed -i 's|<button[^>]*id="go"[^>]*>[^<]*</button>||g' "$scratch/users/mgr.html"
test_block missing-button 'users/mgr.html id="go"'
cp "$candidate/users/mgr.html" "$scratch/users/mgr.html"
sed -i "s/a:'ask'/a:'removed'/g" "$scratch/users/mgr-only-ai.js"
test_block missing-ai "users/mgr-only-ai.js a:'ask'"
cp "$candidate/users/mgr-only-ai.js" "$scratch/users/mgr-only-ai.js"
sed -i 's|/oq?p=|/removed|g' "$scratch/users/mgr-only-quote.js"
test_block missing-1c 'users/mgr-only-quote.js /oq?p='
cp "$candidate/users/mgr-only-quote.js" "$scratch/users/mgr-only-quote.js"
node -e 'let fs=require("fs"),f=process.argv[1],c=JSON.parse(fs.readFileSync(f));c.items.pop();fs.writeFileSync(f,JSON.stringify(c))' "$scratch/catalog.json"
test_block lost-product 'items preserve IDs'
