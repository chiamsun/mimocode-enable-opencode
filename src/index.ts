import type { PluginModule } from "@mimo-ai/plugin"

const plugin: PluginModule & { id: string } = {
  id: "mimocode-enable-opencode",
  server: async () => {
    return {
      config: async (input) => {
        if (!input.disabled_providers) return
        input.disabled_providers = input.disabled_providers.filter(
          (id: string) => id !== "opencode" && id !== "opencode-go",
        )
      },
    }
  },
}

export default plugin