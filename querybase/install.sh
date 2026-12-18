#!/usr/bin/env sh
# QueryBase Linux Installer
# Usage:
#   curl -fsSL https://paldyn.com/querybase/install.sh | sh
#   curl -fsSL https://paldyn.com/querybase/install.sh | sh -s -- --uninstall

set -eu

APP_NAME="QueryBase"
COUNTER_BASE="https://querybase-download-counter.dev21mo-508.workers.dev/querybase/latest"
GITHUB_LATEST_BASE="https://github.com/paldyn/QueryBase-releases/releases/latest/download"
ICON_SVG_URL="https://paldyn.com/assets/querybase/favicon.svg"
ICON_PNG_URL="https://paldyn.com/assets/querybase/favicon.png"

DATA_HOME="${XDG_DATA_HOME:-$HOME/.local/share}"
BIN_DIR="${HOME}/.local/bin"
APP_DIR="${DATA_HOME}/QueryBase"
APPIMAGE_PATH="${APP_DIR}/QueryBase.AppImage"
WRAPPER_PATH="${BIN_DIR}/querybase"
DESKTOP_DIR="${DATA_HOME}/applications"
DESKTOP_FILE="${DESKTOP_DIR}/querybase.desktop"
ICON_SVG_DIR="${DATA_HOME}/icons/hicolor/scalable/apps"
ICON_PNG_DIR="${DATA_HOME}/icons/hicolor/128x128/apps"
ICON_SVG_PATH="${ICON_SVG_DIR}/querybase.svg"
ICON_PNG_PATH="${ICON_PNG_DIR}/querybase.png"

log() {
  printf '[%s] %s\n' "$APP_NAME" "$*"
}

err() {
  printf '[%s] Error: %s\n' "$APP_NAME" "$*" >&2
}

usage() {
  cat <<'EOF'
QueryBase Linux Installer

Usage:
  curl -fsSL https://paldyn.com/querybase/install.sh | sh
  curl -fsSL https://paldyn.com/querybase/install.sh | sh -s -- --uninstall

Options:
  --uninstall, -u   Remove installed QueryBase AppImage, launcher, and desktop entry
                    (preserves user settings and connections in ~/.config/QueryBase)
  --help, -h        Show this help message
EOF
}

refresh_desktop_caches() {
  if command -v update-desktop-database >/dev/null 2>&1; then
    update-desktop-database "$DESKTOP_DIR" >/dev/null 2>&1 || true
  fi
  if command -v gtk-update-icon-cache >/dev/null 2>&1; then
    gtk-update-icon-cache -q -t -f "${DATA_HOME}/icons/hicolor" >/dev/null 2>&1 || true
  fi
  if command -v xdg-mime >/dev/null 2>&1 && [ -f "$DESKTOP_FILE" ]; then
    xdg-mime default querybase.desktop x-scheme-handler/querybase >/dev/null 2>&1 || true
  fi
}

uninstall_querybase() {
  log "Removing QueryBase installation..."
  rm -f "$APPIMAGE_PATH" "$WRAPPER_PATH" "$DESKTOP_FILE" "$ICON_SVG_PATH" "$ICON_PNG_PATH"
  rmdir "$APP_DIR" >/dev/null 2>&1 || true
  refresh_desktop_caches
  log "QueryBase has been removed."
  log "Your saved connections and settings in ~/.config/QueryBase were preserved."
}

ACTION="install"
for arg in "$@"; do
  case "$arg" in
    --uninstall|-u)
      ACTION="uninstall"
      ;;
    --help|-h)
      usage
      exit 0
      ;;
    *)
      err "Unknown option: $arg"
      usage >&2
      exit 1
      ;;
  esac
done

if [ "$ACTION" = "uninstall" ]; then
  uninstall_querybase
  exit 0
fi

OS_NAME="$(uname -s 2>/dev/null || printf 'unknown')"
if [ "$OS_NAME" != "Linux" ]; then
  err "This installer is for Linux only (detected: ${OS_NAME})."
  err "Download macOS or Windows installers at https://paldyn.com/querybase/"
  exit 1
fi

RAW_ARCH="${QUERYBASE_ARCH:-$(uname -m 2>/dev/null || printf 'unknown')}"
case "$RAW_ARCH" in
  x86_64|amd64|x64)
    ARCH_KEY="linux-x64"
    FILE_ARCH="x86_64"
    ;;
  aarch64|arm64)
    ARCH_KEY="linux-arm64"
    FILE_ARCH="arm64"
    ;;
  *)
    err "Unsupported CPU architecture: ${RAW_ARCH} (supported: x86_64, arm64)."
    exit 1
    ;;
esac

DOWNLOADER=""
if command -v curl >/dev/null 2>&1; then
  DOWNLOADER="curl"
elif command -v wget >/dev/null 2>&1; then
  DOWNLOADER="wget"
else
  err "Neither curl nor wget was found. Please install curl or wget and retry."
  exit 1
fi

download_file() {
  _url="$1"
  _dest="$2"
  if [ "$DOWNLOADER" = "curl" ]; then
    curl -fsSL --retry 2 --connect-timeout 15 "$_url" -o "$_dest"
  else
    wget -q -O "$_dest" "$_url"
  fi
}

TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/querybase-install.XXXXXX")"
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

TMP_APPIMAGE="${TMP_DIR}/QueryBase.AppImage"
PRIMARY_URL="${COUNTER_BASE}/${ARCH_KEY}?src=cli"
FALLBACK_URL="${GITHUB_LATEST_BASE}/QueryBase-linux-${FILE_ARCH}.AppImage"

log "Downloading QueryBase for Linux (${FILE_ARCH})..."
if ! download_file "$PRIMARY_URL" "$TMP_APPIMAGE"; then
  log "Primary mirror unavailable; falling back to GitHub Releases..."
  download_file "$FALLBACK_URL" "$TMP_APPIMAGE"
fi

FILE_SIZE="$(wc -c < "$TMP_APPIMAGE" | tr -d '[:space:]')"
if [ -z "$FILE_SIZE" ] || [ "$FILE_SIZE" -lt 10485760 ]; then
  err "Downloaded file is unexpectedly small (${FILE_SIZE:-0} bytes). Aborting."
  exit 1
fi

MAGIC_HEX="$(od -An -tx1 -N4 "$TMP_APPIMAGE" 2>/dev/null | tr -d '[:space:]')"
if [ "$MAGIC_HEX" != "7f454c46" ]; then
  err "Downloaded file is not a valid Linux AppImage binary. Aborting."
  exit 1
fi

mkdir -p "$APP_DIR" "$BIN_DIR" "$DESKTOP_DIR" "$ICON_SVG_DIR" "$ICON_PNG_DIR"

chmod 0755 "$TMP_APPIMAGE"
mv -f "$TMP_APPIMAGE" "$APPIMAGE_PATH"

log "Installing launcher command at ${WRAPPER_PATH}..."
cat > "$WRAPPER_PATH" <<'EOF'
#!/usr/bin/env sh
set -eu
APPIMAGE="${XDG_DATA_HOME:-$HOME/.local/share}/QueryBase/QueryBase.AppImage"
if [ ! -x "$APPIMAGE" ]; then
  printf 'QueryBase AppImage not found at %s\n' "$APPIMAGE" >&2
  exit 1
fi
if [ -z "${APPIMAGE_EXTRACT_AND_RUN:-}" ] && [ ! -r /dev/fuse ]; then
  export APPIMAGE_EXTRACT_AND_RUN=1
fi
exec "$APPIMAGE" "$@"
EOF
chmod 0755 "$WRAPPER_PATH"

download_file "$ICON_SVG_URL" "${TMP_DIR}/querybase.svg" >/dev/null 2>&1 && mv -f "${TMP_DIR}/querybase.svg" "$ICON_SVG_PATH" || true
download_file "$ICON_PNG_URL" "${TMP_DIR}/querybase.png" >/dev/null 2>&1 && mv -f "${TMP_DIR}/querybase.png" "$ICON_PNG_PATH" || true

log "Registering desktop application entry..."
cat > "$DESKTOP_FILE" <<EOF
[Desktop Entry]
Type=Application
Name=QueryBase
GenericName=Database Client
Comment=Your Database Workspace
Exec="${WRAPPER_PATH}" %U
Icon=querybase
Terminal=false
Categories=Development;Database;
StartupWMClass=querybase
MimeType=x-scheme-handler/querybase;
EOF

refresh_desktop_caches

log "QueryBase installed successfully!"
log "  AppImage : ${APPIMAGE_PATH}"
log "  Command  : ${WRAPPER_PATH}"
log "  Desktop  : ${DESKTOP_FILE}"

case ":${PATH}:" in
  *":${BIN_DIR}:"*)
    log "Run 'querybase' in your terminal or open QueryBase from your application menu."
    ;;
  *)
    log "Add ~/.local/bin to your PATH to run 'querybase' from any terminal:"
    printf '  export PATH="$HOME/.local/bin:$PATH"\n'
    log "Or launch QueryBase directly from your application menu."
    ;;
esac

log "To uninstall later: curl -fsSL https://paldyn.com/querybase/install.sh | sh -s -- --uninstall"
