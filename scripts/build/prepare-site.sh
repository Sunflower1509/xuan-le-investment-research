#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

if [[ $# -ne 1 ]]; then
  printf 'Usage: %s EMPTY_STAGE_DIRECTORY\n' "$0" >&2
  exit 2
fi

stage_dir="$(realpath -m "$1")"
if [[ "$stage_dir" == "/" || "$stage_dir" == "$repo_dir" ]]; then
  printf 'Refusing unsafe stage directory: %s\n' "$stage_dir" >&2
  exit 2
fi

if [[ -d "$stage_dir" ]] && [[ -n "$(find "$stage_dir" -mindepth 1 -print -quit)" ]]; then
  printf 'Stage directory must be empty: %s\n' "$stage_dir" >&2
  exit 2
fi

mkdir -p "$stage_dir"
cd "$repo_dir"

runtime_paths=(
  .nojekyll
  favicon.svg
  index.html
  robots.txt
  sitemap.xml
  reports
)

for path in "${runtime_paths[@]}"; do
  if [[ ! -e "$path" ]]; then
    printf 'Missing required runtime path: %s\n' "$path" >&2
    exit 1
  fi
  cp -a "$path" "$stage_dir/"
done

for path in assets/css assets/js assets/images assets/fonts; do
  if [[ ! -d "$path" ]]; then
    printf 'Missing required runtime directory: %s\n' "$path" >&2
    exit 1
  fi
done

mkdir -p "$stage_dir/assets/fonts"
cp -a assets/css assets/js assets/images "$stage_dir/assets/"

shopt -s nullglob
font_files=(assets/fonts/*.woff2)
if [[ ${#font_files[@]} -eq 0 ]]; then
  printf 'No production font files found in assets/fonts\n' >&2
  exit 1
fi
cp -a "${font_files[@]}" "$stage_dir/assets/fonts/"

# Encode the portrait once for the staged site. Keep the original and fall back
# to it if the optional encoder cannot be installed or the conversion fails.
portrait="$stage_dir/assets/images/xuan-le-portrait-hero"
encoder="$(mktemp -d)"
if npm install --prefix "$encoder" --no-audit --no-fund --fetch-retries=1 --fetch-timeout=20000 sharp@0.34.5 >/dev/null &&
   node -e 'const sharp=require(process.argv[1]+"/node_modules/sharp");
     const name=process.argv[2];
     sharp(name+".png").resize({height:1000,withoutEnlargement:true})
       .webp({quality:88,alphaQuality:100,effort:5}).toFile(name+".webp")
       .then(info=>console.log("Portrait WebP bytes",info.size))
       .catch(e=>{console.error(e);process.exitCode=1})' "$encoder" "$portrait" &&
   [[ -s "$portrait.webp" ]] && [[ "$(stat -c%s "$portrait.webp")" -lt "$(stat -c%s "$portrait.png")" ]]; then
  sed -i 's/xuan-le-portrait-hero[.]png/xuan-le-portrait-hero.webp/g' "$stage_dir/assets/css/site.min.css"
  sed -i '/xuan-le-portrait-hero[.]png/s/portrait-hero[.]png" type="image\/png"/portrait-hero.webp" type="image\/webp"/' "$stage_dir/index.html"
else
  echo "::warning::Using original PNG portrait"
fi
rm -rf -- "$encoder"

# Fingerprint mutable production assets in the staged HTML so every deployment
# gets a fresh URL without changing the site's public structure. This prevents
# browsers/CDNs from reusing an older JS or CSS bundle after a successful deploy.
js_fingerprint="$(sha256sum assets/js/site.min.js | awk '{print substr($1,1,12)}')"
css_fingerprint="$(sha256sum "$stage_dir/assets/css/site.min.css" | awk '{print substr($1,1,12)}')"

sed -E -i \
  -e "s#assets/js/site\.min\.js(\?v=[^\"']*)?#assets/js/site.min.js?v=${js_fingerprint}#g" \
  -e "s#assets/css/site\.min\.css(\?v=[^\"']*)?#assets/css/site.min.css?v=${css_fingerprint}#g" \
  "$stage_dir/index.html"

grep -qF "assets/js/site.min.js?v=${js_fingerprint}" "$stage_dir/index.html"
grep -qF "assets/css/site.min.css?v=${css_fingerprint}" "$stage_dir/index.html"

printf 'Prepared production artifact at %s (js=%s css=%s)\n' \
  "$stage_dir" "$js_fingerprint" "$css_fingerprint"
