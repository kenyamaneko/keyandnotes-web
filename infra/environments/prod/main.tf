terraform {
  required_version = ">= 1.9"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 8.0"
    }
  }

  backend "gcs" {
    bucket = "keyandnotes-web-tfstate"
    prefix = "prod"
  }
}

provider "google" {
  project = "keyandnotes-web"
}

module "firebase_hosting_deploy" {
  source = "../../modules/firebase-hosting-deploy"

  project_id        = "keyandnotes-web"
  github_repository = "kenyamaneko/keyandnotes-web"
  deploy_branch_ref = "refs/heads/main"
}

output "workload_identity_provider" {
  value = module.firebase_hosting_deploy.workload_identity_provider
}

output "service_account_email" {
  value = module.firebase_hosting_deploy.service_account_email
}
