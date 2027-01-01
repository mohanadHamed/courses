#!/bin/sh
# The screens of the Big Data worksheets (Labs 2-7): each one is a
# simulator of the page itself (<sim>.html?shot=<name>), with its orange
# numbers, taken with headless Chrome. Labs 2-3 are done on these
# simulators (no Google account), so their pictures match them exactly.
# Lab 4 is done in RStudio or, without it, on the R Lab, a simulator drawn
# after RStudio Desktop on Windows: its screens show both.
#
#   python3 -m http.server 8765 --bind 127.0.0.1 &     # from the project root (or BASE=<url of _site>)
#   sh tools/bq_sim_shots.sh                           # every screen
#   sh tools/bq_sim_shots.sh bq2-count                 # one screen
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"   # on Linux: CHROME=<path of Chromium>
[ "$(uname)" = Linux ] && LINUX="--no-sandbox" || LINUX=""
BASE="${BASE:-http://127.0.0.1:8765}/courses/big-data"
# picture:week/simulator:shot:height (the width is 1000)
SHOTS="
bq2-menu-ds:week-02/bq-lab2:menu-ds:330 bq2-dataset:week-02/bq-lab2:dataset:600 bq2-menu-tbl:week-02/bq-lab2:menu-tbl:330
bq2-upload:week-02/bq-lab2:upload:600 bq2-picker:week-02/bq-lab2:picker:600 bq2-table:week-02/bq-lab2:table:600
bq2-schema:week-02/bq-lab2:schema:470 bq2-details:week-02/bq-lab2:details:430 bq2-preview:week-02/bq-lab2:preview:470
bq2-where:week-02/bq-lab2:where:600
bq3-open:week-03/bq-lab3:open:470 bq3-where:week-03/bq-lab3:where:600
dash-add:week-03/dash-lab:add:470 dash-menu:week-03/dash-lab:menu:380 dash-score:week-03/dash-lab:score:470
dash-series:week-03/dash-lab:series:600 dash-bar:week-03/dash-lab:bar:760 dash-control:week-03/dash-lab:control:520
dash-filter:week-03/dash-lab:filter:760 dash-view:week-03/dash-lab:view:760
r4-file-menu:week-04/r-lab:file-menu:430 r4-wizard-1:week-04/r-lab:wizard-1:700 r4-wizard-2:week-04/r-lab:wizard-2:700
r4-wizard-3:week-04/r-lab:wizard-3:700 r4-new-script:week-04/r-lab:new-script:430 r4-panes:week-04/r-lab:panes:700
r4-download:week-04/r-lab:download:700 r4-read:week-04/r-lab:read:700 r4-look:week-04/r-lab:look:700
r4-subset:week-04/r-lab:subset:700 r4-save:week-04/r-lab:save:700 r4-saved:week-04/r-lab:saved:700 r4-view:week-04/r-lab:view:700
r5-file-menu:week-05/r-lab:file-menu:430 r5-wizard-1:week-05/r-lab:wizard-1:700 r5-wizard-2:week-05/r-lab:wizard-2:700
r5-wizard-3:week-05/r-lab:wizard-3:700 r5-browse:week-05/r-lab:browse:700 r5-create:week-05/r-lab:create:700 r5-project:week-05/r-lab:project:700
r5-new-script:week-05/r-lab:new-script:430 r5-idline:week-05/r-lab:idline:700 r5-read:week-05/r-lab:read:700 r5-problems:week-05/r-lab:problems:700
r5-clean:week-05/r-lab:clean:700 r5-revenue:week-05/r-lab:revenue:700 r5-write:week-05/r-lab:write:700 r5-save:week-05/r-lab:save:700 r5-saved:week-05/r-lab:saved:700
r6-wizard-3:week-06/r-lab:wizard-3:700 r6-idline:week-06/r-lab:idline:700 r6-ready:week-06/r-lab:ready:700 r6-top5:week-06/r-lab:top5:700
r6-chart1:week-06/r-lab:chart1:700 r6-export:week-06/r-lab:export:700 r6-image:week-06/r-lab:image:700 r6-answer1:week-06/r-lab:answer1:700
r6-months:week-06/r-lab:months:700 r6-chart2:week-06/r-lab:chart2:700 r6-save:week-06/r-lab:save:700 r6-saved:week-06/r-lab:saved:700
r7-wizard-3:week-07/r-lab:wizard-3:700 r7-idline:week-07/r-lab:idline:700 r7-ready:week-07/r-lab:ready:700 r7-tree:week-07/r-lab:tree:700
r7-plot:week-07/r-lab:plot:700 r7-export:week-07/r-lab:export:700 r7-image:week-07/r-lab:image:700 r7-answer1:week-07/r-lab:answer1:700
r7-table:week-07/r-lab:table:700 r7-accuracy:week-07/r-lab:accuracy:700 r7-save:week-07/r-lab:save:700 r7-saved:week-07/r-lab:saved:700
"
PROFILE=$(mktemp -d)
for s in $SHOTS; do
  pic=${s%%:*}; rest=${s#*:}; sim=${rest%%:*}; rest=${rest#*:}; name=${rest%%:*}; h=${rest##*:}
  [ -n "$1" ] && [ "$1" != "$pic" ] && continue
  week=${sim%%/*}
  "$CHROME" --headless=new $LINUX --user-data-dir="$PROFILE" --hide-scrollbars --force-device-scale-factor=1.5 \
    --window-size=1000,"$h" --virtual-time-budget=8000 --screenshot="courses/big-data/$week/images/$pic.png" "$BASE/$week/sims/${sim#*/}.html?shot=$name" 2>/dev/null
  echo "courses/big-data/$week/images/$pic.png"
done
rm -rf "$PROFILE"
