See [README.md](README.md) for what this repository is and how to install it.

## Commits

- Format: `[PACKAGE] Descrição`, e.g. `[LLAMA-CPP] Adiciona Gemma 4`.
- `PACKAGE` is the folder name in uppercase, with `.` replaced by `-`.
- Keep the summary line within 68 characters, prefix included.
- Start the description with a verb in the third person ("Adiciona", "Remove").
- Omit the body when the summary already makes the change obvious; otherwise, use a bullet list with one sentence per change.

## Files

- After adding or renaming a file, restow the package: `stow -R --no-folding <package>`.
