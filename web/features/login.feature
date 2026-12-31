# Card 1 - Login (SauceDemo)
# Semua scenario login jalan TANPA storageState (tag @no-auth -> fresh context).
@card-login @no-auth @regression
Feature: Login
  As a SauceDemo user
  I want to log in with my credentials
  So that I can access the product catalog

  Background:
    Given I have no active session
    And I am on the login page

  @LGN-01 @positive @smoke
  Scenario: Standard user logs in with valid credentials
    When I log in as "standard"
    Then I should see the Products page

  @negative
  Scenario Outline: Login is rejected with an error message
    When I log in as "<user>" leaving "<emptyField>" empty
    Then I should see the login error "<error>"
    And I should still be on the login page

    @LGN-02
    Examples: Wrong password
      | user          | emptyField | error                                                                     |
      | wrongPassword | none       | Epic sadface: Username and password do not match any user in this service |

    @LGN-03
    Examples: Locked out user
      | user      | emptyField | error                                               |
      | lockedOut | none       | Epic sadface: Sorry, this user has been locked out. |

    @LGN-04
    Examples: Empty username
      | user     | emptyField | error                              |
      | standard | username   | Epic sadface: Username is required |

    @LGN-05
    Examples: Empty password
      | user     | emptyField | error                              |
      | standard | password   | Epic sadface: Password is required |

  # CLARIFICATION NEEDED (guardrail #6): tidak ada aturan tertulis apakah spasi di
  # awal/akhir username harus di-trim (login sukses) atau ditolak (error).
  # AI WAJIB mengajukan pertanyaan klarifikasi ke QA/PO, BUKAN menebak expected result.
  # Pertanyaan: "Apakah username ' standard_user ' (dengan spasi) harus diterima
  # (di-trim) atau ditolak? Jika ditolak, pesan error apa yang diharapkan?"
  @LGN-06 @edge @clarification @skip
  Scenario: Username with leading/trailing spaces
    When I log in as "standard" with spaces around the username
    Then the expected behaviour is pending clarification

  @LGN-07 @edge
  Scenario: Problem user can still log in
    When I log in as "problem"
    Then I should see the Products page
