# Test Summarizer

A utility function that parses and summarizes test results from a list of test entries.

## Overview

The `summarizeTests` function processes an array of test result strings and generates a comprehensive summary including:
- **Total valid test entries** processed
- **Pass/Fail counts** across all tests
- **Per-test breakdown** showing pass and fail counts for each test
- **Top failing test** (the test with the most failures, with alphabetical ordering for ties)
- **Invalid entries** that couldn't be parsed

## How the Program Works

### Input Format
The function expects an array of strings, where each valid entry contains:
```
TestName, Status
```

- **TestName**: The name of the test (whitespace is trimmed)
- **Status**: Either `pass` or `fail` (case-insensitive)

### Processing Logic

1. **Parsing**: Each line is split by a comma into name and status
2. **Validation**: 
   - Entries must have exactly 2 parts (name and status)
   - The name cannot be empty
   - The status must be either "pass" or "fail"
3. **Aggregation**: Valid entries are counted per test and added to a map
4. **Summary**: Results are compiled into a return object

### Output Format

The function returns an object with:
```javascript
{
  totalValid: number,        // Count of valid test entries
  passCount: number,         // Total number of passes
  failCount: number,         // Total number of failures
  invalidCount: number,      // Count of invalid entries
  perTest: {                 // Object mapping test names to results
    testName: { pass: number, fail: number },
    ...
  },
  topFailingTest: string,    // Name of test with most failures (or null if no failures)
  errors: array              // Array of original invalid lines
}
```

## Running the Program

### Prerequisites
- Node.js (any recent version)

### Basic Usage

Run the script directly:
```bash
node summarizeTests.js
```

This will execute the demo with sample test data and output the results to the console.

### Running Tests

To create and run unit tests for this function:

```bash
# Using Jest (recommended)
npm install --save-dev jest
npm test

# Or using another test runner like Mocha
npm install --save-dev mocha chai
npx mocha
```

### Example Usage in Your Code

```javascript
const lines = [
  "LoginTest, pass",
  "LoginTest, fail",
  "CheckoutTest, fail",
  "PaymentTest, pass"
];

const result = summarizeTests(lines);
console.log(result);
```

### Sample Output

```json
{
  "totalValid": 4,
  "passCount": 2,
  "failCount": 2,
  "invalidCount": 0,
  "perTest": {
    "LoginTest": {
      "pass": 1,
      "fail": 1
    },
    "CheckoutTest": {
      "pass": 0,
      "fail": 1
    },
    "PaymentTest": {
      "pass": 1,
      "fail": 0
    }
  },
  "topFailingTest": "CheckoutTest",
  "errors": []
}
```

## Error Handling

Invalid lines are collected in the `errors` array and include:
- Lines without a comma separator
- Lines with empty test names
- Lines with invalid status values (not "pass" or "fail")
- Null or undefined entries are silently skipped

## Features

✅ Case-insensitive status matching  
✅ Whitespace trimming on names and statuses  
✅ Alphabetical sorting for top failing test ties  
✅ Comprehensive error tracking  
✅ Null/undefined safety  
# Systech-Interview
