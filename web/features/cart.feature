# Card - Cart (SauceDemo). Draf AI dari ROADMAP F1.3 (menunggu review QA, guardrail #1).
# Jalan DENGAN storageState standard_user; precondition keranjang lewat fixture `cartWithItem`.
@card-cart @regression
Feature: Cart
  As a logged-in shopper
  I want to manage the items in my cart
  So that I only buy what I want

  Background:
    Given I have an item in my cart
    And I am on the cart page

  @CRT-01 @negative
  Scenario: Removing the only item empties the cart
    When I remove the item from the cart
    Then my cart should be empty
    And the cart page should list no items
