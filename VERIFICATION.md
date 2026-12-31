# VerifyScript case study

```sh
npm run verify
```

The checks cover fourteen helpers extracted from command construction, CLI parsing, extension selection, watcher rules and process launch, and `typesMatch` of the settings merge. In compareRules, adding `@ensures implies(a === b && r === 0, result === 0)` produces a counterexample for two identical ignore rules.

Each proof assumes its declared input types and preconditions. The CLI checks these helpers independently of their callers.

## Checked functions

- `lib/cli/index.js#endsQuote`
- `lib/cli/index.js#leadingCharacter`
- `lib/cli/parse.js#secondsToMillis`
- `lib/config/command.js#scriptIndex`
- `lib/config/exec.js#coffeeExtensions`
- `lib/config/exec.js#defaultExtensions`
- `lib/config/exec.js#substitutedFilename`
- `lib/config/exec.js#useCoffee`
- `lib/monitor/match.js#compareRules`
- `lib/monitor/match.js#completeGlob`
- `lib/monitor/match.js#directoryGlob`
- `lib/monitor/match.js#extensionGlob`
- `lib/monitor/run.js#canFork`
- `lib/utils/index.js#plainArgument`
- `lib/utils/merge.js#typesMatch`
