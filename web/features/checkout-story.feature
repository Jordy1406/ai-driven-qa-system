# Card - Checkout story (F5.1 /alur-ai, docs/examples/checkout-story/). Draf AI, menunggu review QA (guardrail #1).
# Jalan DENGAN storageState standard_user; keranjang disiapkan fixture cartWithItem.
@card-checkout-story @regression
Feature: Checkout story edge cases
  As a logged-in shopper
  I want the checkout to validate my input and compute totals correctly
  So that my order is recorded correctly

  # TC-06 / Q2: First Name berisi spasi saja dianggap KOSONG (AC2 "wajib diisi").
  # BUG DIKETAHUI: aplikasi menerima spasi dan lanjut ke Overview -> docs/examples/checkout-story/bugreport.md.
  # @fail = Playwright MENGHARAPKAN test ini gagal selama bug ada. Kalau bug diperbaiki, test jadi merah
  # ("expected to fail but passed") -> tanda untuk menghapus @fail. Assertion TIDAK dilemahkan.
  @CHK-10 @negative @fail
  Scenario: First Name with only spaces is rejected
    Given I have an item in my cart
    And I am on the checkout information page
    When I fill the checkout information with "blankFirstName" data
    And I continue the checkout
    Then I should see the checkout error for "firstName"
    And I should still be on the checkout information page

  # TC-09: total 2 barang = jumlah harga barang (+ pajak).
  @CHK-11 @positive
  Scenario: Order total for two items
    Given I have an item in my cart
    And I also add the extra product to my cart
    When I check out the cart with valid information
    Then the item total should equal the sum of the item prices
    And the order total should equal the item total plus tax
