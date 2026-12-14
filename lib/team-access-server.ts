import { cookies } from "next/headers";
import { ACCESS_COOKIE, hashAccessCode } from "@/lib/access";

export async function hasTeamAccess() {
  const configuredCode = process.env.TEAM_ACCESS_CODE;

  // Keep API behavior consistent with proxy.ts.
  //
  // If no shared access code is configured, this workspace intentionally
  // operates in open/trust-based mode and the APIs should remain available.
  // Previously proxy.ts allowed the page to load while this function denied
  // every API request, producing "Roster unavailable", "Date not set", and
  // an empty Team Board.
  if (!configuredCode) {
    return true;
  }

  const cookieStore = await cookies();
  const actual = cookieStore.get(ACCESS_COOKIE)?.value;
  const expected = await hashAccessCode(configuredCode);

  return actual === expected;
}
