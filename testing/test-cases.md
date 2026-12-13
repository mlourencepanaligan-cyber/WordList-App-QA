# Test Cases: Word List App

**Tester:** Mark Lourence Panaligan
**App version:** 1.0
**Browser:** [Chrome / Edge, version]
**Test date:** December 13, 2026

## Summary

- Total: 8
- Passed: 0
- Failed: 0

| ID | Test | Result | Bug |
|----|------|--------|-----|
| TC-001 | Register with valid data |  |  |
| TC-002 | Register with a short password |  |  |
| TC-003 | Register with an empty username |  |  |
| TC-004 | Register with a taken username |  |  |
| TC-005 | Login with valid data |  |  |
| TC-006 | Login with a wrong password |  |  |
| TC-007 | Add a word |  |  |
| TC-008 | Add a word with an empty meaning |  |  |

---

## TC-001: Register with valid data

**Steps**
1. Open http://localhost:3000
2. Enter a new username, for example `tester1`
3. Enter a password of 6 or more characters
4. Click Register

**Expected:** The message "Registered successfully" is shown

**Actual:*Pass*

**Result:**

**Bug:**

---

## TC-002: Register with a short password

**Steps**
1. Open http://localhost:3000
2. Enter a new username
3. Enter the password `123`
4. Click Register

**Expected:** An error says the password must be at least 6 characters

**Actual:*Warning*

**Result:*warning*

**Bug:**

---

## TC-003: Register with an empty username

**Steps**
1. Open http://localhost:3000
2. Leave the username empty
3. Enter a valid password
4. Click Register

**Expected:** An error says username and password are required

**Actual:**

**Result:**

**Bug:**

---

## TC-004: Register with a taken username

**Precondition:** `tester1` is already registered (TC-001)

**Steps**
1. Open http://localhost:3000
2. Enter the username `tester1`
3. Enter a valid password
4. Click Register

**Expected:** An error says the username is already taken

**Actual:**

**Result:**

**Bug:**

---

## TC-005: Login with valid data

**Precondition:** `tester1` is already registered (TC-001)

**Steps**
1. Open http://localhost:3000
2. Enter the username `tester1` and the correct password
3. Click Login

**Expected:** The login form disappears and the word list page opens

**Actual:**

**Result:**

**Bug:**

---

## TC-006: Login with a wrong password

**Precondition:** `tester1` is already registered (TC-001)

**Steps**
1. Open http://localhost:3000
2. Enter the username `tester1`
3. Enter a wrong password
4. Click Login

**Expected:** An error says invalid username or password, and the login form stays visible

**Actual:**

**Result:**

**Bug:**

---

## TC-007: Add a word

**Precondition:** You are logged in as `tester1`

**Steps**
1. In "Add a word", enter the word `brave`
2. Enter the meaning `ready to face danger`
3. Click Add word

**Expected:** The message "Word added" is shown and `brave` appears in "My words"

**Actual:**

**Result:**

**Bug:**

---

## TC-008: Add a word with an empty meaning

**Precondition:** You are logged in as `tester1`

**Steps**
1. In "Add a word", enter the word `calm`
2. Leave the meaning empty
3. Click Add word

**Expected:** An error says word and meaning are required, and `calm` is not added to the list

**Actual:**

**Result:**

**Bug:**