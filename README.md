# AI Playground

A small Bun-based CLI playground with OpenRouter free models. I’ll add new scripts here as I learn.

## Prerequisites
- [Bun](https://bun.com/docs/installation)
- [An OpenRouter API key](https://openrouter.ai/settings/keys)

## Setup

Install dependencies:

```/dev/null/sh#L1-1
bun install
```

Add your API key (Bun auto-loads `.env`):

```/dev/null/.env#L1-1
OPENROUTER_API_KEY=your_key_here
```

If you want to use free models, ensure your OpenRouter privacy settings allow data collection:
- https://openrouter.ai/settings/privacy

## Scripts

### `first.ts`
A simple CLI that asks a question and prints the response text.

Run via the script:

```/dev/null/sh#L1-1
bun run ask "Hello there"
```

Or run directly:

```/dev/null/sh#L1-1
bun first.ts ask "Hello there"
```

## Notes
- `chat.send` expects `model`, `messages`, and `stream` inside `chatGenerationParams`.
- This repo is Bun-first: use `bun run`, `bun install`, etc.