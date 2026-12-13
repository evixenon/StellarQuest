#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_EXEC="$SCRIPT_DIR/serve"
BIN_DIR="${HOME}/.local/bin"
CMD_NAME="sq"
UNINSTALL=0
UPDATE_RC=0

usage() {
  cat <<EOF
Usage: ./setup.sh [options]

Install or uninstall the global '${CMD_NAME}' launcher pointing to ${TARGET_EXEC}.

Options:
  --bin-dir <dir>   Target directory for the symlink (default: ~/.local/bin)
  --update-rc       Append PATH export to ~/.bashrc or ~/.zshrc if missing
  --uninstall       Remove the '${CMD_NAME}' symlink
  -h, --help        Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --bin-dir)
      if [[ $# -lt 2 ]]; then
        echo "Error: --bin-dir requires a path argument" >&2
        exit 1
      fi
      BIN_DIR="$2"
      shift 2
      ;;
    --update-rc)
      UPDATE_RC=1
      shift
      ;;
    --uninstall)
      UNINSTALL=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Error: unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

LINK_PATH="${BIN_DIR}/${CMD_NAME}"

if [[ "$UNINSTALL" -eq 1 ]]; then
  if [[ -L "$LINK_PATH" ]]; then
    rm "$LINK_PATH"
    echo "Removed symlink: $LINK_PATH"
  elif [[ -e "$LINK_PATH" ]]; then
    echo "Refusing to remove non-symlink file: $LINK_PATH" >&2
    exit 1
  else
    echo "Nothing to uninstall at: $LINK_PATH"
  fi
  exit 0
fi

if [[ ! -f "$TARGET_EXEC" ]]; then
  echo "Error: launcher not found: $TARGET_EXEC" >&2
  exit 1
fi

chmod +x "$TARGET_EXEC" "$SCRIPT_DIR/serve.py"
mkdir -p "$BIN_DIR"
ln -sfn "$TARGET_EXEC" "$LINK_PATH"
echo "Installed '${CMD_NAME}' -> ${TARGET_EXEC}"
echo "Symlink created at: ${LINK_PATH}"

in_path=0
IFS=':' read -ra path_entries <<< "${PATH:-}"
for entry in "${path_entries[@]}"; do
  if [[ "$entry" == "$BIN_DIR" ]]; then
    in_path=1
    break
  fi
done

if [[ "$in_path" -eq 0 ]]; then
  export_line="export PATH=\"${BIN_DIR}:\$PATH\""
  echo ""
  echo "Note: ${BIN_DIR} is not currently in your PATH."
  if [[ "$UPDATE_RC" -eq 1 ]]; then
    shell_name="$(basename "${SHELL:-bash}")"
    case "$shell_name" in
      zsh) rc_file="${HOME}/.zshrc" ;;
      *) rc_file="${HOME}/.bashrc" ;;
    esac
    if [[ -f "$rc_file" ]] && grep -Fq "$BIN_DIR" "$rc_file"; then
      echo "${BIN_DIR} is already referenced in ${rc_file}."
    else
      {
        echo ""
        echo "# Added by StellarQuest setup.sh"
        echo "$export_line"
      } >> "$rc_file"
      echo "Added PATH entry to ${rc_file}. Reload with: source ${rc_file}"
    fi
  else
    echo "Run the following (or re-run ./setup.sh --update-rc):"
    echo "  ${export_line}"
  fi
else
  echo "Ready! Run '${CMD_NAME}' from any directory to start StellarQuest (port 8848)."
fi
