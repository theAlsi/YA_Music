#!/usr/bin/env bash

BLUE='\033[0;34m'
log()  { echo -e "${BLUE}▶${NC} $1"; }

# --- Workspace ---
WORKSPACE=$(find macos -maxdepth 1 -name "*.xcworkspace" | head -n 1)
[[ -z "$WORKSPACE" ]] && fail "Не найден .xcworkspace в macos/"
log "Workspace: $(basename "$WORKSPACE")"

# --- Схема ---
SCHEME="YAMusic-macOS"
log "Схема: ${SCHEME}"

BUILD_DIR="macos/build"

# --- Версии ---
MARKETING_VERSION=$(node -p "require('./package.json').version || '0.0.0'" 2>/dev/null || echo "0.0.0")
BUILD_NUMBER=$(date +%Y%m%d%H%M)
log "Версия: ${MARKETING_VERSION} (build ${BUILD_NUMBER})"

# --- Сборка ---
log "Сборка (Release)..."
START_TS=$(date +%s)

XCB_ARGS=(
  -workspace "$WORKSPACE"
  -scheme "$SCHEME"
  -configuration Release
  -derivedDataPath "$BUILD_DIR"
  -destination "platform=macOS"
  MARKETING_VERSION="$MARKETING_VERSION"
  CURRENT_PROJECT_VERSION="$BUILD_NUMBER"
)

log XCB_ARGS

xcodebuild "${XCB_ARGS[@]}" build
