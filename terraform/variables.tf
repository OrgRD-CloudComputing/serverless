variable "region" {
  type    = string
  default = "us-east-1"
}

variable "sns_topic_arn" {
  description = "ARN of the existing SNS topic"
  type        = string
}

variable "domain" {
  description = "Domain for verification links"
  type        = string
}

variable "source_email" {
  description = "Verified SES sender email"
  type        = string
}
