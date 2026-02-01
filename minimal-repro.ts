import { dev, build } from "astro";
import greeting from "./integration.ts"

const inlineConfig = {
    root: new URL("./fixture/", import.meta.url).pathname,
    logLevel: "silent" as const,
    integrations: [greeting()]
};

// First server: registers virtual module in inline-mod's global registry → OK
console.log("Starting dev server first...");
const devServer = await dev(inlineConfig);
console.log("dev server started (virtual module registered).");
await devServer.stop();
console.log("dev server stopped.\n");

// Second server: tries to register same module ID again, now in production mode → THROWS
console.log("Starting build");
// Mimics calling build CLI (or loadFixture: https://github.com/Fryuni/inox-tools/blob/be0e0dac0d81791504775c6d7713cf818b249d0c/packages/astro-tests/src/astroFixture.ts#L289)
process.env.NODE_ENV = "production";
await build(inlineConfig);
// Should see: "InlineModulePluginError: Module "virtual:greeting" already defined."