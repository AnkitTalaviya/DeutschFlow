#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_ID="com.deutschflow.ai"
TARGET_ID=""
OPEN_XCODE=false
LIST_TARGETS=false
SKIP_BUILD=false
SKIP_SYNC=false

print_usage() {
  cat <<'EOF'
Usage: ./run-ios.sh [options]

Build, sync, install, and run DeutschFlow AI on a connected iPhone/iPad from macOS.

Options:
  --target <device-id>  Run on a specific iOS device UDID.
  --list               List available iOS targets, then exit.
  --open               Build/sync, then open the iOS project in Xcode.
  --skip-build         Skip npm run build.
  --skip-sync          Skip Capacitor sync.
  -h, --help           Show this help.

Examples:
  ./run-ios.sh
  ./run-ios.sh --list
  ./run-ios.sh --target 00008110-001234567890801E
  ./run-ios.sh --open
EOF
}

log() {
  printf '\033[36m%s\033[0m\n' "$1"
}

success() {
  printf '\033[32m%s\033[0m\n' "$1"
}

fail() {
  printf '\033[31m%s\033[0m\n' "$1" >&2
}

require_command() {
  if ! command -v "$1" >/dev/null 2>&1; then
    fail "Missing required command: $1"
    return 1
  fi
}

detect_ios_device() {
  xcrun xctrace list devices 2>/dev/null | awk '
    /== Devices ==/ { in_devices = 1; next }
    /== Simulators ==/ { in_devices = 0; next }
    in_devices && ($0 ~ /(iPhone|iPad)/) {
      line = $0
      sub(/^.*\(/, "", line)
      sub(/\).*$/, "", line)
      if (line ~ /^[0-9A-Fa-f-]+$/) {
        print line
        exit
      }
    }
  '
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      if [[ $# -lt 2 ]]; then
        fail "--target requires a device id."
        exit 1
      fi
      TARGET_ID="$2"
      shift 2
      ;;
    --list)
      LIST_TARGETS=true
      shift
      ;;
    --open)
      OPEN_XCODE=true
      shift
      ;;
    --skip-build)
      SKIP_BUILD=true
      shift
      ;;
    --skip-sync)
      SKIP_SYNC=true
      shift
      ;;
    -h|--help)
      print_usage
      exit 0
      ;;
    *)
      fail "Unknown option: $1"
      print_usage
      exit 1
      ;;
  esac
done

if [[ "$(uname -s)" != "Darwin" ]]; then
  fail "iOS builds can only be created on macOS with Xcode installed."
  exit 1
fi

require_command npm
require_command npx
require_command xcodebuild
require_command xcrun

if ! xcode-select -p >/dev/null 2>&1; then
  fail "Xcode command line tools are not selected. Run: sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer"
  exit 1
fi

if ! command -v pod >/dev/null 2>&1; then
  fail "CocoaPods is required for Capacitor iOS sync."
  printf 'Install it on your Mac with one of:\n' >&2
  printf '  sudo gem install cocoapods\n' >&2
  printf '  brew install cocoapods\n' >&2
  exit 1
fi

cd "$PROJECT_DIR"

if [[ ! -d node_modules ]]; then
  log "Installing npm dependencies..."
  npm install
fi

if [[ "$SKIP_BUILD" == false ]]; then
  log "Building web bundle..."
  npm run build
else
  log "Skipping web build."
fi

if [[ ! -d ios ]]; then
  log "iOS platform not found. Adding Capacitor iOS platform..."
  npx cap add ios
fi

if [[ "$SKIP_SYNC" == false ]]; then
  log "Syncing Capacitor iOS project..."
  npx cap sync ios
else
  log "Skipping Capacitor sync."
fi

if [[ "$OPEN_XCODE" == true ]]; then
  log "Opening iOS project in Xcode..."
  npx cap open ios
  success "Xcode opened. Select your Apple Team/signing settings if this is the first iPhone build."
  exit 0
fi

if [[ "$LIST_TARGETS" == true ]]; then
  log "Available iOS targets:"
  npx cap run ios --list
  exit 0
fi

if [[ -z "$TARGET_ID" ]]; then
  log "Detecting connected iPhone/iPad..."
  TARGET_ID="$(detect_ios_device || true)"
fi

if [[ -z "$TARGET_ID" ]]; then
  fail "No connected iPhone/iPad was detected."
  printf 'Make sure the device is unlocked, trusted, and connected by USB, then run:\n' >&2
  printf '  npm run ios:list\n' >&2
  printf 'You can also open Xcode once to configure signing:\n' >&2
  printf '  npm run ios:open\n' >&2
  exit 1
fi

log "Running app on iOS device: $TARGET_ID"
if ! npx cap run ios --target "$TARGET_ID"; then
  fail "iOS run failed."
  printf '\nCommon first-time fixes:\n' >&2
  printf '  1. Run: npm run ios:open\n' >&2
  printf '  2. In Xcode, select App > Signing & Capabilities > your Apple Team.\n' >&2
  printf '  3. Make sure the iPhone trusts this Mac and Developer Mode is enabled.\n' >&2
  printf '  4. Rerun: npm run ios:run\n' >&2
  exit 1
fi

success "Done. DeutschFlow AI is running on your iPhone/iPad."
