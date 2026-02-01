import aikMod from "@inox-tools/aik-mod";
import { defineIntegration, withPlugins } from "astro-integration-kit";

export default defineIntegration({
    name: "greeting-integration",
    setup: ({ name }) =>
        withPlugins({
            name,
            plugins: [aikMod],
            hooks: {
                "astro:config:setup": ({ defineModule }) => {
                    defineModule("virtual:greeting", {
                        constExports: {
                            greet: (name: string) => `Hello, ${name}!`
                        }
                    });
                }
            }
        })
});
