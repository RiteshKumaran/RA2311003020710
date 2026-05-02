# Priority Sorting System Design (Stage 1)

My approach prioritizes notifications effortlessly using weights and recency in memory. We expect to load unread messages into the browser memory and display the absolute best 10 items.

1. **Weights Assignment**:
   Based on requirements `Placement > Result > Event`. I assigned Placement = `3`, Result = `2`, Event = `1`. Higher score wins.

2. **Falling back to Time for Ties**:
   If two things have the exact same classification (Example: Both are `Result`, and therefore both score `2`), we fall back to a standard JavaScript `Date` comparison on the `TimeStamp` string. More recent timestamps are bumped to the top of the array.

3. **Array Splitting**:
   Once parsed and sorted, we `.slice(0, 10)` the final list of entries to cut it off strictly at 10 items for the UI.

Since React typically rerenders lists sequentially when state updates, sorting in memory (cost is basically O(N log N) during initialization/fetch cycles) is entirely sufficient and performant given typical user volumes. No databases or complicated min-Heaps were needed for this frontend sorting operation.
