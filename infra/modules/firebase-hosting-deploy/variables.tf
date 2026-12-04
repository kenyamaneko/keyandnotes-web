variable "project_id" {
  type        = string
  description = "Firebase Hosting を配信する Google Cloud プロジェクトの ID"
}

variable "github_repository" {
  type        = string
  description = "デプロイを許可する GitHub リポジトリ (オーナー名/リポジトリ名)"
}

variable "deploy_branch_ref" {
  type        = string
  description = "デプロイを許可するブランチの ref (例: refs/heads/main)"
}
