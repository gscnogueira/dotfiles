# Dotfiles

This repository stores and manages my configuration files.
Each folder holds the configuration for a piece of software I use.
I manage them with [GNU Stow](https://www.gnu.org/software/stow/), which is basically a symlink manager.
Hence, paths inside each folder mirror `$HOME` (e.g. `bash/.bashrc` is linked to `~/.bashrc`), where they appear as symlinks to the files in this repository.

To install, first clone the repository:

```sh
git clone git@github.com:gscnogueira/dotfiles.git ~/.dotfiles
cd ~/.dotfiles
```

> [!WARNING]
> Stow does not overwrite existing files.
> In case of a conflict, it aborts the whole installation.
> Before removing or replacing a configuration file, make sure you won't lose anything important, or save a backup copy.

Install a single package:

```sh
stow --no-folding <package>
```

Install all packages:

```sh
stow --no-folding */
```

Remove symlinks:

```sh
stow -D <package>
```
