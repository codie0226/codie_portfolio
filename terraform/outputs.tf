output "cloudfront_domain" {
  description = "CloudFront distribution domain name (use this as your site URL)"
  value       = "https://${aws_cloudfront_distribution.portfolio.domain_name}"
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID (used for cache invalidation in CI/CD)"
  value       = aws_cloudfront_distribution.portfolio.id
}

output "s3_bucket_name" {
  description = "S3 bucket name (used for deployment sync)"
  value       = aws_s3_bucket.portfolio.id
}
