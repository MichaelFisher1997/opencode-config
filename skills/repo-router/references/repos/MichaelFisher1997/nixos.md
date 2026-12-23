# MichaelFisher1997/nixos

Reviewed: 2026-12-23 · [main snapshot](https://github.com/MichaelFisher1997/nixos/tree/dda35e59fb7ad1cee6d10bd5f660bebf3ecaa23d)

## Owns

Personal NixOS hosts, hypr-nix, hyprtop, host modules and package selection.

## Start here

`flake.nix` wires inputs and host outputs; follow the selected host in `hosts/` to `modules/`. Follow `AGENTS.md` for vars.nix conventions. For deploy behavior inspect `.github/workflows/deploy.yml`.

## Boundaries

This selects software for personal machines. Managed server images belong in the relevant infrastructure repo.

## Verification

`nix flake check` and `nixos-rebuild build --flake .#hypr-nix` or `.#hyprtop`. Flakes only see Git-tracked files. Building is distinct from switching a host.
