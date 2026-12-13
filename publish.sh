#!/bin/sh
# Build the static Pages root only. No push or device access.
set -eu
cd "$(dirname "$0")"
python3 -B Knob1/emoji/preset.py
(cd Knob1-3D && npm ci && npm run build && npm test)
mkdir -p docs/display-assets
for file in index.html inter.woff2 licenses.txt viewer.css viewer.js Knob1-Layers.bttpreset; do
    cp "Knob1-3D/dist/$file" docs/
done
cp Knob1-3D/dist/display-assets/*.png docs/display-assets/
touch docs/.nojekyll
