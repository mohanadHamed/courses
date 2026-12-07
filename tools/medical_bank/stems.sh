#!/bin/bash
# usage: tools/medical_bank/stems.sh <file-id>  — prints the numbered stems of a bank file
D=$(cd "$(dirname "$0")" && pwd)
grep '^q: ' "$D/../../medical/bank/$1.js" | sed 's/^q: "//; s/",$//' | nl -w2 -s'. '
