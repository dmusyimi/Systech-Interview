function summarizeTests(lines) {
  const perTestMap = new Map();
  const errors = [];
  let passCount = 0;
  let failCount = 0;
  let invalidCount = 0;
  let totalValid = 0;

  for (const raw of lines) {
    if (raw == null) continue; // ignore null/undefined
    const line = String(raw).trim();
    if (!line) continue; // ignore blank/empty lines

    const parts = line.split(',');
    if (parts.length !== 2) {
      errors.push(raw);
      invalidCount += 1;
      continue;
    }

    const name = parts[0].trim();
    const status = parts[1].trim().toLowerCase();

    if (!name || (status !== 'pass' && status !== 'fail')) {
      errors.push(raw);
      invalidCount += 1;
      continue;
    }

    if (!perTestMap.has(name)) perTestMap.set(name, { pass: 0, fail: 0 });

    perTestMap.get(name)[status] += 1;
    totalValid += 1;
    if (status === 'pass') passCount += 1;
    else failCount += 1;
  }

  // Determine top failing test (alphabetical tiebreak), only if there are any fails
  let topFailingTest = null;
  if (failCount > 0) {
    let maxFail = 0;
    let candidates = [];
    for (const [name, counts] of perTestMap.entries()) {
      if (counts.fail > maxFail) {
        maxFail = counts.fail;
        candidates = [name];
      } else if (counts.fail === maxFail) {
        candidates.push(name);
      }
    }
    if (candidates.length > 0) {
      candidates.sort((a, b) => a.localeCompare(b));
      topFailingTest = candidates[0];
    }
  }

  // Convert map to plain object
  const perTest = {};
  for (const [name, counts] of perTestMap.entries()) {
    perTest[name] = { pass: counts.pass, fail: counts.fail };
  }

  return {
    totalValid,
    passCount,
    failCount,
    invalidCount,
    perTest,
    topFailingTest,
    errors, // original invalid lines
  };
}

// Demo with the provided sample input
const sampleLines = [
  "LognTest, Pass",
  "LognTest,Fail",
  "CheckoutTest,FAIL",
  "paymentTest , PASS",
  "BadLineNoComma",
  ", Fail",
  "SyncTest , SKIP",
];

const result = summarizeTests(sampleLines);
console.log(JSON.stringify(result, null, 2));
