#!/usr/bin/env bash
# Run ONCE before `terraform init` to create the remote state backend.
# Idempotent — safe to re-run.

set -euo pipefail

REGION="${TF_STATE_REGION:-ap-northeast-2}"
BUCKET="${TF_STATE_BUCKET:-codie-portfolio-tfstate}"
TABLE="${TF_STATE_TABLE:-codie-portfolio-tfstate-lock}"

echo "==> Creating Terraform state S3 bucket: $BUCKET ($REGION)"
aws s3api create-bucket \
  --bucket "$BUCKET" \
  --region "$REGION" \
  --create-bucket-configuration LocationConstraint="$REGION" 2>/dev/null \
  || echo "    (bucket already exists — skipping)"

echo "==> Enabling versioning on $BUCKET"
aws s3api put-bucket-versioning \
  --bucket "$BUCKET" \
  --versioning-configuration Status=Enabled

echo "==> Enabling SSE-S3 encryption on $BUCKET"
aws s3api put-bucket-encryption \
  --bucket "$BUCKET" \
  --server-side-encryption-configuration '{
    "Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"AES256"}}]
  }'

echo "==> Blocking public access on $BUCKET"
aws s3api put-public-access-block \
  --bucket "$BUCKET" \
  --public-access-block-configuration \
    "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"

echo "==> Creating DynamoDB lock table: $TABLE"
aws dynamodb create-table \
  --table-name "$TABLE" \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region "$REGION" 2>/dev/null \
  || echo "    (table already exists — skipping)"

echo ""
echo "Bootstrap complete. Update terraform/main.tf backend block:"
echo "  bucket = \"$BUCKET\""
echo "  region = \"$REGION\""
echo "  dynamodb_table = \"$TABLE\""
