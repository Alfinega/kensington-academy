#!/bin/bash
# Copies public_html/ from this repository into the main domain's folder, ~/public_html.
# It never overwrites another website: it stops unless that folder is empty, already holds this site,
# or holds only Namecheap's parking page (nc_assets and parking-page.shtml), which stays where it is, unused.
set -eu
here="$(cd "$(dirname "$0")/.." && pwd)"
from="$here/public_html"
home="${HOME:-$(eval echo "~$(id -un)")}"
to="${1:-$home/public_html}"
mark="$to/.kensington-academy"

# A domain that points straight at this repository's public_html is already up to date after a pull.
if [ $# -eq 0 ] && uapi DomainInfo domains_data 2>/dev/null | grep -qE "documentroot: ['\"]?$from['\"]?\$"; then
  echo "A domain already serves $from, so there is nothing to copy."
  exit 0
fi

if [ ! -e "$mark" ]; then
  others="$(ls -A "$to" 2>/dev/null | grep -vxE 'cgi-bin|\.well-known|\.htaccess|\.ftpquota|error_log|nc_assets|parking-page\.shtml' || true)"
  if [ -n "$others" ]; then
    echo "Stopped: $to already holds other files. Move them away first:" >&2
    echo "$others" >&2
    exit 1
  fi
fi

mkdir -p "$to"
[ -e "$mark" ] || [ ! -e "$to/.htaccess" ] || cp "$to/.htaccess" "$to/.htaccess.before-kensington"
cp -R "$from/." "$to/"
date -u > "$mark"
echo "Copied to $to"
