output "workload_identity_provider" {
  value       = google_iam_workload_identity_pool_provider.github.name
  description = "GitHub Actions の認証に渡す Workload Identity プロバイダーの名前"
}

output "service_account_email" {
  value       = google_service_account.deployer.email
  description = "GitHub Actions がなりかわるサービスアカウントのメールアドレス"
}
