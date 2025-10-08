Feature: ParaBank Registration and Login

  Scenario: User registers and logs in successfully
    Given the user is on the ParaBank registration page
    When the user registers with valid details
    Then the user prints account balances from Accounts Overview
