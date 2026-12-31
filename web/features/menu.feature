# Card - Menu / logout (SauceDemo). Draf AI dari ROADMAP F1.3 (menunggu review QA, guardrail #1).
# @no-auth: login sendiri di context kosong supaya logout tidak menyentuh sesi tersimpan.
@card-menu @no-auth @regression
Feature: Side menu
  As a logged-in user
  I want to log out from the side menu
  So that nobody else can use my session

  Background:
    Given I have no active session
    And I am on the login page

  @LGO-01 @positive
  Scenario: Logout returns to the login page and ends the session
    When I log in as "standard"
    And I log out from the side menu
    Then I should be back on the login page without a session
