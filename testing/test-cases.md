\# Test Cases: Word List App



\*\*Tester:\*\* Mark Lourence Panaligan

\*\*App version:\*\* 1.0

\*\*Browser:\*\* \[Chrome / Edge, version]

\*\*Test date:\*\* December 13, 2026



\## Results summary

\- Total: 8

\- Passed: 0

\- Failed: 0



\## Register



| ID | Test | Steps | Expected | Actual | Result | Bug |

|----|------|-------|----------|--------|--------|-----|

| TC-001 | Register with valid data | 1. Open the app 2. Enter a new username and a 6+ character password 3. Click Register | "Registered successfully" is shown | | | |

| TC-002 | Register with a short password | Enter password "123" and click Register | Error: password must be at least 6 characters | | | |

| TC-003 | Register with an empty username | Leave the username empty and click Register | Error: username and password are required | | | |

| TC-004 | Register with a taken username | Register the same username twice | Error: username already taken | | | |



\## Login



| ID | Test | Steps | Expected | Actual | Result | Bug |

|----|------|-------|----------|--------|--------|-----|

| TC-005 | Login with valid data | Enter the registered username and password and click Login | The word list page opens | | | |

| TC-006 | Login with a wrong password | Enter a valid username and a wrong password | Error: invalid username or password | | | |



\## Words



| ID | Test | Steps | Expected | Actual | Result | Bug |

|----|------|-------|----------|--------|--------|-----|

| TC-007 | Add a word | Log in, enter word and meaning, click Add word | "Word added" is shown and the word appears in the list | | | |

| TC-008 | Add a word with an empty meaning | Enter a word only and click Add word | Error: word and meaning are required | | | |

