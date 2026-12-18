#!/usr/bin/env bash
# 코어 듀얼 서버를 Ubuntu 서버(예: Oracle Cloud Always Free VM)에 설치하고 계속 켜 둡니다.
# 사용: curl -fsSL https://echshard.github.io/core-duel/source/deploy/vm-setup.sh | sudo bash
# 다시 실행하면 최신 코드로 업데이트합니다.
set -euo pipefail

REPO=https://github.com/echshard/echshard.github.io.git
DIR=/opt/core-duel
APP=$DIR/repo/core-duel/source
PORT=3001

echo "== 1/5 필요한 프로그램 설치"
apt-get update -y
apt-get install -y curl git ca-certificates debian-keyring debian-archive-keyring apt-transport-https gnupg
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
corepack enable
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi

echo "== 2/5 코드 받기"
mkdir -p $DIR
if [ -d $DIR/repo/.git ]; then git -C $DIR/repo pull --ff-only; else git clone --depth 1 $REPO $DIR/repo; fi

echo "== 3/5 빌드"
cd $APP
pnpm install --frozen-lockfile
pnpm build
mkdir -p $DIR/data

echo "== 4/5 서비스 등록 (재부팅해도 자동으로 켜짐)"
cat > /etc/systemd/system/core-duel.service <<UNIT
[Unit]
Description=Core Duel server
After=network.target
[Service]
WorkingDirectory=$APP/apps/server
Environment=PORT=$PORT
Environment=DB_FILE=$DIR/data/core-duel.db
ExecStart=/usr/bin/node --no-warnings --import tsx src/index.ts
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable --now core-duel
systemctl restart core-duel

echo "== 5/5 HTTPS 주소 만들기"
IP=$(curl -fsS https://api.ipify.org || curl -fsS ifconfig.me)
HOST="${CORE_DUEL_HOST:-$(echo "$IP" | tr . -).sslip.io}"
cat > /etc/caddy/Caddyfile <<CADDY
$HOST {
  reverse_proxy 127.0.0.1:$PORT
}
CADDY
# Oracle Ubuntu 이미지는 기본 방화벽(iptables)이 80/443을 막는다
if command -v iptables >/dev/null; then
  iptables -C INPUT -p tcp --dport 80 -j ACCEPT 2>/dev/null || iptables -I INPUT 6 -p tcp --dport 80 -j ACCEPT
  iptables -C INPUT -p tcp --dport 443 -j ACCEPT 2>/dev/null || iptables -I INPUT 6 -p tcp --dport 443 -j ACCEPT
  command -v netfilter-persistent >/dev/null && netfilter-persistent save || true
fi
systemctl restart caddy

echo
echo "완료! 서버 주소: https://$HOST"
echo "브라우저에서 https://$HOST 를 열면 바로 게임이 나옵니다."
echo "GitHub Pages 사이트에서 쓰려면 로비의 '대전 서버 주소'에 위 주소를 넣으세요."
