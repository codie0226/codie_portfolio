variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "ap-northeast-2"
}

variable "project_name" {
  description = "Project name prefix for resource naming"
  type        = string
  default     = "codie-portfolio"
}

variable "environment" {
  description = "Environment tag"
  type        = string
  default     = "production"
}
