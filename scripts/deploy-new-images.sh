#!/bin/bash
# 自动检测新梗图并部署到线上
# 使用: bash xbti/scripts/deploy-new-images.sh

set -e
cd "$(dirname "$0")/.."

SERVER="ec2-user@52.23.224.28"
KEY="$HOME/.ssh/xbti-key.pem"
WEB_IMAGES="web/public/images"
mkdir -p "$WEB_IMAGES"

# 处理一个源目录：拷贝新图到 web/public/images
NEW_COUNT=0
process_source() {
  local src_dir="$1"
  [ -d "$src_dir" ] || return 0
  for f in "$src_dir"/*.png; do
    [ -f "$f" ] || continue
    local basename=$(basename "$f")
    # 剥掉 "NN-" 前缀
    local newname=$(echo "$basename" | sed 's/^[0-9]*-//')
    # 如果 web 侧已经有这个图，跳过
    [ -f "$WEB_IMAGES/$newname" ] && continue
    cp "$f" "$WEB_IMAGES/$newname"
    local code="${newname%.png}"
    echo "[NEW] $code (from $src_dir)"
    NEW_CODES="$NEW_CODES $code"
    NEW_COUNT=$((NEW_COUNT + 1))
  done
}

NEW_CODES=""
# final_minimax 优先（minimax 梗味更足）
process_source "image/final_minimax"
# final_gemini 补缺
process_source "image/final_gemini"

if [ "$NEW_COUNT" -eq 0 ]; then
  echo "No new images to deploy."
  exit 0
fi

echo ""
echo "Deploying $NEW_COUNT new images to server..."

for code in $NEW_CODES; do
  scp -i "$KEY" -o StrictHostKeyChecking=no "$WEB_IMAGES/$code.png" "$SERVER:/tmp/" > /dev/null 2>&1
  ssh -i "$KEY" -o StrictHostKeyChecking=no "$SERVER" "sudo mv /tmp/$code.png /opt/xbti/web/.next/standalone/public/images/ && sudo chown ec2-user:ec2-user /opt/xbti/web/.next/standalone/public/images/$code.png" > /dev/null 2>&1
  echo "[DEPLOYED] $code"
done

# 重启前端让 Next.js 重新扫描 static 文件
ssh -i "$KEY" -o StrictHostKeyChecking=no "$SERVER" "pm2 restart xbti-web > /dev/null 2>&1"
echo ""
echo "Frontend restarted. All deployed."

# 提示本地代码也需要更新 AVAILABLE_IMAGES
echo ""
echo "Reminder: update xbti/web/src/components/ShrimpImage.tsx AVAILABLE_IMAGES set:"
echo "New codes: $NEW_CODES"
