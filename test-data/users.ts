// Data user sintetis/publik SauceDemo. Jangan hardcode di test/step.
const password = process.env.SAUCE_PASSWORD || 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password },
  lockedOut: { username: 'locked_out_user', password },
  problem: { username: 'problem_user', password },
  wrongPassword: { username: 'standard_user', password: 'wrong_password' },
} as const;

export type UserKey = keyof typeof users;
