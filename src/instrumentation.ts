export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { runSeedIfNeeded } = await import("@/lib/seed");
    runSeedIfNeeded();
  }
}
