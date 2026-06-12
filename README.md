# mimocode-enable-opencode

Unlock opencode built-in providers in MiMo Code.

By default, the `mimo-free` plugin disables `opencode` and `opencode-go` providers. This plugin re-enables them, allowing you to use opencode's free models.

## Install

```bash
mimo plugin mimocode-enable-opencode
```

## How it works

The plugin hooks into the config phase and removes `opencode` and `opencode-go` from the disabled providers list before they take effect.

## License

MIT
