#!/bin/bash
# usage: tools/medical_bank/check.sh <file-id, e.g. h-o-03-4>
# Validates the whole bank, then lists questions in that file whose right answer
# is the longest or the shortest option (rebalance until both lists are empty).
D=$(cd "$(dirname "$0")" && pwd); cd "$D/../.." || exit 1
node tools/check_medical_bank.js | grep -E "Hard bank|ERROR|error|OK|Missing" | head -20
echo "LONGEST:";  node "$D/longest.js" "$1" | cut -c1-60
echo "SHORTEST:"; MIN=1 node "$D/longest.js" "$1" | cut -c1-60
echo "LENGTHS (question: option lengths, correct is the 2nd):"
node -e 'global.MEDBANK={add:(i,q)=>q.forEach((x,k)=>console.log(k+1, x.o.map(o=>o.length).join(" ")))};require("./medical/bank/'"$1"'.js")'
