# Card 2 - Submit Checkout Information (SauceDemo)
# Jalan DENGAN storageState standard_user (project golden).
# Precondition "barang di keranjang" disediakan fixture `cartWithItem`.
@card-checkout @regression
Feature: Submit Checkout Information
  As a logged-in shopper with an item in my cart
  I want to submit my checkout information
  So that I can review my order

  Background:
    Given I have an item in my cart
    And I am on the checkout information page

  @CHK-01 @positive @smoke
  Scenario: All fields filled continues to the overview
    When I fill the checkout information with "valid" data
    And I continue the checkout
    Then I should see the "Checkout: Overview" page

  @negative
  Scenario Outline: Missing required field shows an error
    When I fill the checkout information with "valid" data except "<field>"
    And I continue the checkout
    Then I should see the checkout error for "<field>"
    And I should still be on the checkout information page

    @CHK-02
    Examples: First Name empty
      | field     |
      | firstName |

    @CHK-03
    Examples: Last Name empty
      | field    |
      | lastName |

    @CHK-04
    Examples: Postal Code empty
      | field      |
      | postalCode |

  @CHK-05
  Scenario: Cancel returns to the cart
    When I cancel the checkout
    Then I should be back on the cart page

  # CHK-07..08: draf AI dari ROADMAP F1.3 (menunggu review QA, guardrail #1)
  @CHK-07 @positive @smoke
  Scenario: Complete checkout shows the order confirmation
    When I fill the checkout information with "valid" data
    And I continue the checkout
    And I finish the checkout
    Then I should see the order confirmation
    And my cart should be empty

  @CHK-08 @positive
  Scenario: Order total equals item total plus tax
    When I fill the checkout information with "valid" data
    And I continue the checkout
    Then I should see the "Checkout: Overview" page
    And the order total should equal the item total plus tax

  # CHK-09: dari TC-11 (docs/examples/checkout-story/testcases.md) lewat /tocode (F1.4)
  @CHK-09 @positive
  Scenario: Cancel keeps the cart contents
    When I cancel the checkout
    Then I should be back on the cart page
    And my cart should still contain the item

  # CLARIFICATION NEEDED (guardrail #6): tidak ada aturan tertulis apakah Postal Code
  # boleh berisi huruf. AI WAJIB bertanya ke QA/PO, bukan mengarang validasi.
  # Pertanyaan: "Apakah Postal Code alfanumerik (mis. 'ABC12') valid? Jika tidak,
  # pesan error apa yang diharapkan?"
  @CHK-06 @edge @clarification @skip
  Scenario: Postal Code containing letters
    When I fill the checkout information with "postalWithLetters" data
    And I continue the checkout
    Then the expected behaviour is pending clarification
