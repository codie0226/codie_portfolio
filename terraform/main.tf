terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket         = "codie-portfolio-tfstate"
    key            = "portfolio/terraform.tfstate"
    region         = "ap-northeast-2"
    dynamodb_table = "codie-portfolio-tfstate-lock"
    encrypt        = true
  }
}

provider "aws" {
  region = var.aws_region
}
