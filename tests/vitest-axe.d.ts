// Types for the `toHaveNoViolations` matcher that the accessibility tests register with `expect.extend(axeMatchers)` (vitest-axe). The package ships the matcher types but does not
// merge them into vitest's `Assertion` itself, so the tests type-checked (FU-0200) need this declaration.
import type { AxeMatchers } from 'vitest-axe/matchers'

declare module 'vitest' {
  /** The matcher on `expect(...)`. */
  interface Assertion extends AxeMatchers {}
  /** The matcher inside asymmetric matchers such as `expect.objectContaining`. */
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
