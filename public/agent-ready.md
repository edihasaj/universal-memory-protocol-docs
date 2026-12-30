# Set up Universal Memory Protocol

You are helping a person set up Universal Memory Protocol (UMP), an open,
portable memory protocol. Keep the person in control of which memories are
saved, where they are stored, and whether existing files are imported. Do not
read or change files unless the person asks you to.

## 1. Choose a setup path

| Path | Choose it when | Start here |
| --- | --- | --- |
| Persistent UMP MCP server | The person wants UMP memory available to an MCP-compatible client. | Use the quick setup below. |
| TypeScript SDK | The person is building an application or runtime that should call UMP directly. | Install `@universalmemoryprotocol/core` and use `UmpServer` with a store. |
| HTTP binding | The client can send JSON over HTTP and should use a running UMP server. | Start `ump-memory` with `UMP_HTTP` set, then use the HTTP examples below. |
| Existing memory files | The person wants to turn Markdown files or folders into UMP records. | Use `ump import` to create a portable export, then review it before using it. |

If the intended path is unclear, ask which one they want. The quickest path is
the persistent MCP server.

For existing memory files, only inspect or import paths the person selects. The
`ump import` command can read generic Markdown files or folders and write
portable JSON records. Install the CLI with
`npm install -g @universalmemoryprotocol/core`, then replace the owner, project,
and source path with values the person provides:

```bash
ump import \
  --kind generic_markdown \
  --owner did:key:zYourOwner \
  --project github.com/example/repo \
  --out .ump/import.ump.json \
  <file-or-directory>
```

This creates an export for review; it does not change the source files or
automatically add those records to a running server. Review the output with the
person before choosing how to use it. UMP also supports portable `*.ump.md`
records through the Markdown directory store.

## 2. Quickest setup: persistent MCP server

Use Node.js 20 or newer. Add this standard `mcpServers` entry to the MCP client
configuration the person uses:

```json
{
  "mcpServers": {
    "ump": {
      "command": "npx",
      "args": ["-y", "@universalmemoryprotocol/core", "ump-memory"]
    }
  }
}
```

The server creates `~/.ump` and, by default, stores signed portable records in
`~/.ump/memory.ump.json`. It keeps its operator key in `~/.ump/key.json` so the
identity remains stable across restarts.

For human-editable `*.ump.md` records, set `UMP_STORE=markdown` in the
environment used to start the MCP server. The records then live in
`~/.ump/memory.d`. If the MCP client supports an `env` field in its server
configuration, the setting can be added there; otherwise use that client's
documented way to set the child process environment.

The MCP server provides `ump.capabilities`, `ump.recall`, `ump.remember`,
`ump.get`, `ump.revise`, `ump.forget`, and `ump.feedback`.

## 3. TypeScript SDK and HTTP binding

### TypeScript SDK

Install the verified package:

```bash
npm install @universalmemoryprotocol/core
```

The package exports `UmpServer`, `JsonFileStore`, and `generateKeyPair`:

```ts
import {
  JsonFileStore,
  UmpServer,
  generateKeyPair,
} from "@universalmemoryprotocol/core";

const key = generateKeyPair();
const store = await JsonFileStore.open(".ump/memory.ump.json");
const ump = new UmpServer({
  name: "my-agent",
  version: "1.0.0",
  conformance: "L2",
  store,
  key,
});

await ump.remember({
  kind: "procedural",
  body: { text: "Use pnpm for this repository." },
  scope: { owner: key.did, project: "github.com/acme/app", visibility: "private" },
  provenance: { actor: key.did, actor_kind: "user", method: "user_correction" },
});

const memories = await ump.recall({
  query: "package manager",
  scope: { owner: key.did, project: "github.com/acme/app" },
});
```

### HTTP binding

Start the persistent server with an HTTP port:

```bash
UMP_HTTP=4000 npx -y @universalmemoryprotocol/core ump-memory
```

The packaged server exposes JSON routes at `http://localhost:4000`:

- `GET /.well-known/ump.json` returns the discovery manifest, including the owner.
- `GET /ump/capabilities` returns server capabilities.
- `POST /ump/remember` accepts a memory record as JSON.
- `POST /ump/recall` accepts a query and scope as JSON.

For example, a client can discover the owner, write a record, and recall it:

```py
import requests

base = "http://localhost:4000"
owner = requests.get(f"{base}/.well-known/ump.json").json()["owner"]

requests.post(f"{base}/ump/remember", json={
    "kind": "semantic",
    "body": {"text": "User prefers concise release notes."},
    "scope": {"owner": owner, "project": "github.com/acme/app", "visibility": "private"},
    "provenance": {"actor": owner, "actor_kind": "user", "method": "user_correction"},
}).raise_for_status()

hits = requests.post(f"{base}/ump/recall", json={
    "query": "release note preference",
    "scope": {"owner": owner, "project": "github.com/acme/app"},
}).json()["results"]
```

The packaged HTTP binding does not enable authorization by default. Do not
expose this listener to an untrusted network; put it behind an appropriate
access-control boundary if remote clients need it.

## 4. Verify the setup

For MCP, check `ump.capabilities`, then ask the person before writing a harmless
test memory. Use `ump.remember` to save it and `ump.recall` to find it. Do not
save a test memory without the person's approval.

For HTTP, check `GET /.well-known/ump.json` and `GET /ump/capabilities`. After
the person approves a test record, verify it with `POST /ump/remember` followed
by `POST /ump/recall` using the same owner and project scope.

## 5. Read next

Continue with the [UMP documentation index](https://universalmemoryprotocol.io/llms.txt),
the [Quickstart](https://universalmemoryprotocol.io/quickstart/), and the
[specification](https://universalmemoryprotocol.io/specification/).
