# Card - Visual baseline (ROADMAP F1.5). Draf AI, menunggu review QA (guardrail #1).
# Hanya jalan dengan VISUAL=1 (lihat grepInvert di playwright.config.ts): baseline dibuat di macOS,
# render font beda OS/versi browser bisa membuat diff palsu.
# Perbarui baseline HANYA kalau perubahan tampilan memang disengaja dan sudah dicek manusia.
@card-visual @visual
Feature: Visual baseline
  As a QA
  I want to compare key pages against an approved screenshot
  So that unintended layout changes are caught

  @VIS-01
  Scenario: Products page matches the approved baseline
    Given I am on the products page
    Then the products page should match the visual baseline
