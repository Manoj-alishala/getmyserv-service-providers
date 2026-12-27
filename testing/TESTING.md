# Manual test cases

Start the API and frontend. Open the page with All selected and the search field empty before each case.

| Case | Steps | Expected result |
| --- | --- | --- |
| 1. Initial list | Load the page and scroll to the bottom. | The count is 10 and each card shows a name, category, rating, service, city and starting price. |
| 2. Name search | Enter `rAvI`, then paste ` Ravi ` including both spaces. | Both searches show only Ravi Kumar. |
| 3. Category | Select Plumbing. | The only results are Ravi Kumar and Vijay Babu. |
| 4. Combined filters | Select Plumbing and enter Pune. | Only Vijay Babu appears. The count reads 1 provider. |
| 5. Empty results and reset | Select Plumbing and enter Warangal. Click Clear filters after the empty message appears. | No cards appear before reset. After reset All is selected, the input is empty and all 10 cards return. |

## Bug report 01 — Spaces around a name hide the correct result

**Environment** Chrome on Windows, initial build, All categories.

**Steps** Search for Ravi. Then add one space before and after the name.

**Expected** Ravi Kumar stays visible.

**Observed** The result count dropped from one to zero. Pasting a name with extra spaces could make a user think the provider was missing.

**Severity** Low. Removing the spaces restored the result.

**Cause and fix** The comparison included spaces at the edges of the input. The search now calls trim() before converting the text to lowercase.

**Retest** Fixed. The same spaced input returned one card after rebuilding.
