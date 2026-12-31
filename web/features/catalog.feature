# Card - Catalog sorting (SauceDemo). Draf AI dari ROADMAP F1.3 (menunggu review QA, guardrail #1).
# Jalan DENGAN storageState standard_user.
@card-catalog @regression
Feature: Catalog sorting
  As a shopper
  I want to sort the product list
  So that I can find products faster

  Background:
    Given I am on the products page

  @SRT-01 @positive
  Scenario: Sort by price from low to high
    When I sort the products by "Price (low to high)"
    Then the product prices should be in ascending order

  @SRT-02 @positive
  Scenario: Sort by name from Z to A
    When I sort the products by "Name (Z to A)"
    Then the product names should be in reverse alphabetical order
