# Declarative Terraform Configuration for Cloudflare DNS, TLS Strict Mode, WAF & Rate Limiting
# Usage:
#   export CLOUDFLARE_API_TOKEN="..."   # Provided via CI/Secrets Manager, never committed
#   terraform init && terraform plan -var="zone_id=<id>" -var="domain=<your-domain>" -var="origin_ip=<server-ip>"

terraform {
  required_version = ">= 1.6.0"
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.40"
    }
  }
}

variable "zone_id" {
  type        = string
  description = "Cloudflare Zone ID"
}

variable "domain" {
  type        = string
  description = "Apex domain name (e.g., ashishkumar.dev)"
}

variable "origin_ip" {
  type        = string
  description = "Public IPv4 of origin Nginx gateway"
}

resource "cloudflare_record" "root" {
  zone_id = var.zone_id
  name    = "@"
  content = var.origin_ip
  type    = "A"
  proxied = true
  ttl     = 1
}

resource "cloudflare_zone_settings_override" "security_hardening" {
  zone_id = var.zone_id
  settings {
    ssl                      = "strict"
    always_use_https         = "on"
    min_tls_version          = "1.2"
    tls_1_3                  = "on"
    automatic_https_rewrites = "on"
    security_level           = "medium"
    browser_check            = "on"
    websockets               = "on"
    security_header {
      enabled            = true
      preload            = true
      max_age            = 31536000
      include_subdomains = true
      nosniff            = true
    }
  }
}

# L7 WAF Rate Limiting on sensitive API endpoints
resource "cloudflare_ruleset" "api_waf_ratelimit" {
  zone_id     = var.zone_id
  name        = "Portfolio API L7 Rate Limiting"
  description = "Protects /api/v1/contact and /api/v1/auth/login against automated abuse"
  kind        = "zone"
  phase       = "http_ratelimit"

  rules {
    action      = "block"
    description = "Throttle contact & auth endpoints per IP"
    enabled     = true
    expression  = "(http.request.uri.path eq \"/api/v1/contact\" or http.request.uri.path eq \"/api/v1/auth/login\") and http.request.method eq \"POST\""
    ratelimit {
      characteristics     = ["cf.colo.id", "ip.src"]
      period              = 60
      requests_per_period = 10
      mitigation_timeout  = 60
    }
  }
}
