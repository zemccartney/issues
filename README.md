Triggering [this "Module X already defined" error](https://github.com/Fryuni/inox-tools/blob/main/packages/inline-mod/src/vite.ts#L15-L17) in inline-mod, by way of the `defineModule` utility exposed by the [AIK plugin](https://inox-tools.fryuni.dev/inline-mod/aik-plugin), during integration testing

### Minimum case

`minimal-repro.ts`

To run (assuming node v24 (native typestripping), or could do `npx tsx`): `node minimal-repro.ts`

Contrived, but my hope was to capture the issue as simply as possible

### Test setup

See the `tests/greeting.test.ts` directory

To run: `pnpm test`

Essentially the same setup in which I first ran into this error.

Key points:

- error occurs b/c `fixture.build` sets `NODE_ENV = 'production'`, then triggers registering the virtual module again
- the tests pass if you move the build test ahead of the dev test, as vitest runs tests within a file sequentially
- the tests also pass if you comment out the dev test. saying this to explain why I'm passing the integration as config inline, not in the fixture's `astro.config.ts`. Otherwise, calling `loadFixture` would trigger registering the virtual module once, such that `fixture.build` would then error