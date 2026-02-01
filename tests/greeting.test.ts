import { loadFixture } from "@inox-tools/astro-tests/astroFixture";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import greeting from "../integration.ts";

const fixture = await loadFixture({
    root: "../fixture"
});

describe("dev", () => {
    let devServer: Awaited<ReturnType<typeof fixture.startDevServer>>;

    beforeAll(async () => {
        devServer = await fixture.startDevServer({
            integrations: [greeting()]
        });
    });

    afterAll(async () => {
        await devServer.stop();
    });

    test("renders greeting from virtual module", async () => {
        const response = await fixture.fetch("/");
        const html = await response.text();
        expect(html).toContain("Hello, world!");
    });
});

describe("build", () => {
    
    beforeAll(async () => {
        await fixture.build({
            integrations: [greeting()]
        });
    });

    test("renders greeting from virtual module", async () => {
        const html = await fixture.readFile("/index.html");
        expect(html).toContain("Hello, world!");
    });
});