# Review or clean up a whole repository

A review reports findings. Fix them only when the user asked for a cleanup.

1. Write down the goal and its direction, such as less production code.
2. Map the maintained parts from entry points, routes, jobs, packages and public exports. Mark each as examined, sampled or not examined. A scan is not an examination.
3. Follow one real task and one likely change from end to end. Look outside the analyzer's top findings before spending most of the effort.
4. Look for rules decided in several places, stale copies of state, layers that only forward calls, and exports used only by tests.
5. Fix causes, keep the original failure as a regression test, and keep only the chosen solution.
6. After each round, compare the whole diff with the goal, including untracked files. If it moves the wrong way, stop and say so.

Report what was fixed, what was left alone and why, and what was not examined. Give net lines separately for production code, tests and documentation.
