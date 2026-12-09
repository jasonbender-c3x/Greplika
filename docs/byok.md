# Bring your own keys

Greplika assumes that users own the accounts and providers used by their workflows.

## Credential design

- use OAuth or workload identity when available;
- support short-lived tokens;
- store values in the OS keychain, environment, or secret manager;
- expose only references to the planner;
- redact request and response logs;
- record provider, scope, owner, and expiration metadata;
- support rotation and revocation;
- fail closed when a required credential is missing.

## Provider-neutral interface

```text
CredentialProvider
  resolve(reference) -> short-lived credential
  describe(reference) -> owner/scope/expiry metadata
  revoke(reference)
```

The interface does not make providers equivalent. Each adapter documents its actual permission model, billing behavior, and limitations.

## Consent

A user authorizing a connector is not automatically authorizing every action it exposes. Capability discovery, risk classification, and per-action approval remain required.
