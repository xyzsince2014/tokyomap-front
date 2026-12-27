#!/bin/zsh

set -euo pipefail

cd "$(dirname "$0")/.."

# S3_BUCKET=tokyomapfrontstack-dev-tokyomapfront54a4c58f-jqg8opghxva4
# CF_DISTRIBUTION=E2URE157HO4L0Z

pnpm build

# todo:
# aws s3 sync public/ s3://$S3_BUCKET --delete
# aws cloudfront create-invalidation --distribution-id $CF_DISTRIBUTION --paths "/*"
