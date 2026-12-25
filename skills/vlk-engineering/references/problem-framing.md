# Name the problem

## When a request is vague

Describe the problem in precise, established terms before choosing a solution. A known term brings known solutions and tests with it: optimistic UI, idempotency, progressive disclosure, information scent, deadlock freedom. Define it in plain words the first time, and use only terms that change a decision.

If two readings would lead to different products, show the smallest example of each and ask which one is meant. Look for evidence in the code or the running product before asking anything else.

## When fixes keep failing

Stop patching. The attempts probably share a wrong assumption.

1. Name the assumption.
2. Find an observation that would differ if it were false.
3. Make that observation, then revise the explanation.

For example, a retry shows two receipts. Compare the stored effects before changing the retry. One write shown twice is a display problem. Two writes mean the request lost its identity.

Keep the failing case as a regression test.
