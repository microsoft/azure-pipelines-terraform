# Changelog

All notable changes to the Terraform extension for Azure Pipelines are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Extension and task versions are set by the release pipeline. Changes before 0.1.36 were not recorded.

## [0.1.37]

> **Breaking:** the tasks no longer run on Node 10 or Node 16. Agents older than 4.248.0 upgrade automatically; agents that cannot upgrade can no longer run these tasks. See Removed.

### Added

- Terraform Plan tab in the pipeline run view, showing published plans for TerraformTask V4 and V5 (#302).
- TerraformTask V5 can fall back to ID token generation for Workload identity federation, for older `azurerm` backend and provider versions (#300).

### Changed

- All tasks (TerraformTask V1–V5, TerraformInstaller V0/V1) run on Node 24, with Node 20 as the fallback (#386). Thanks to Carl in 't Veld for the TerraformInstaller V1 Node 24 handler (#385, #391).
- `minimumAgentVersion` is 4.248.0, the first agent with the Node 20 handler (#386).

### Deprecated

- TerraformTask V1, V2 and V3 show a removal warning. Migrate to `TerraformTask@5` (#362).

### Removed

- **BREAKING:** the Node 10 and Node 16 execution handlers, from every task (#386).

### Fixed

- `terraformVersion: latest` resolves the version from releases.hashicorp.com, because the checkpoint API it used now returns 404. If no version can be determined, the task fails with a message asking you to pin one (#357, #359).

### Security

- Dependency updates clear the open Dependabot alerts across every task, the plan view and the build tooling (#364, #370, #386).

## [0.1.36] - 2025-05-27

### Added

- `TerraformTask@5`, with ID token refresh for Workload identity federation (#292).

[0.1.37]: https://github.com/microsoft/azure-pipelines-terraform/compare/0.1.36...0.1.37
[0.1.36]: https://github.com/microsoft/azure-pipelines-terraform/releases/tag/0.1.36
