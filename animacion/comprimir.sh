#!/bin/bash
# Reduce el peso de los cuadros recién renderizados (necesita ImageMagick). Úsalo una sola vez por render.
cd "$(dirname "$0")/../docs" && ls {h,v}/[01]*.jpg | xargs -P4 -I{} mogrify -sampling-factor 4:2:0 -interlace Plane -quality 42 {}
