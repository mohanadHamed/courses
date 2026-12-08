#!/bin/bash
# usage: tools/medical_bank/opts.sh <file-id> [more ids] — prints each question's five options on one line, " | " between them
D=$(cd "$(dirname "$0")" && pwd)
for f in "$@"; do
  echo "## $f"
  node -e 'global.MEDBANK={add:(i,q)=>q.forEach((x,k)=>console.log((k+1)+". "+x.o.join(" | ")))};require(process.argv[1])' "$D/../../medical/bank/$f.js"
done
