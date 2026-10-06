#!/usr/bin/env bash
# Usage: ./build.sh <workdir with node_modules (docx, sharp, simple-icons)>
# Two-pass build: render once to locate headings, then rebuild with Contents page numbers.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; W="$1"; A="$W/assets"; OUT="$HERE/iPhone_AD_Analysis_and_Tracing_Promotions.docx"
SOFFICE="${SOFFICE:-soffice}"
cp "$HERE"/make_assets.js "$HERE"/build_report.js "$W"/
[ -f "$HERE/assets/iift_logo.png" ] && mkdir -p "$A" && cp "$HERE/assets/iift_logo.png" "$A/"
rm -f "$A/pagemap.json"
(cd "$W" && node make_assets.js "$A" && node build_report.js "$A" "$OUT")
for pass in 1 2; do
  (cd "$W" && $SOFFICE --headless --convert-to pdf --outdir "$W" "$OUT" >/dev/null 2>&1)
  python3 "$HERE/pagemap.py" "$W/$(basename "${OUT%.docx}").pdf" "$HERE/build_report.js" > "$A/pagemap.json"
  (cd "$W" && node build_report.js "$A" "$OUT")
done
echo "built $OUT"
