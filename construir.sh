#!/bin/bash
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"

[ "$EUID" -eq 0 ] || { echo "Ejecutar con: sudo ./construir.sh"; exit 1; }
grep -q trixie /etc/os-release || { echo "Hace falta Debian 13 (trixie)."; exit 1; }

apt-get update
apt-get install -y live-build

chmod +x config/includes.chroot/usr/local/bin/*
lb clean
lb config \
  --distribution trixie \
  --architectures amd64 \
  --binary-images iso-hybrid \
  --archive-areas "main contrib non-free non-free-firmware" \
  --debian-installer none \
  --uefi-secure-boot auto \
  --memtest memtest86+ \
  --iso-volume "TechFaRo OS" \
  --bootappend-live "boot=live components persistence locales=es_UY.UTF-8 keyboard-layouts=latam timezone=America/Montevideo username=techfaro hostname=techfaro"
lb build

mv live-image-amd64.hybrid.iso techfaro-os.iso
echo "Listo: $PWD/techfaro-os.iso"
