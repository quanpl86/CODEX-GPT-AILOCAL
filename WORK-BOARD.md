# WORK BOARD — HUB AI 0.6.0 candidate

Mục tiêu: vận hành HUB single-user Windows, local-first, đúng project, kiểm thử thật; không tuyên bố 100% mọi công việc hoặc production khi asset/provider chưa nghiệm thu.

| Task / phase | Owner | Trạng thái | Evidence / next action |
|---|---|---|---|
| L1 Local Agent / tool boundary | Codex security/integration | Implemented / tested | Direct MCP handshake: Blockbench86 tools, Blender12 tools. JSON allowlist, guarded inference, isolated Chrome; real cross-origin/redirect denial passed, no scene mutation/source writes |
| L2 Local Agent actual operation | Local model / Codex QA | Live runs / Chrome / source review passed | Local called Blockbench, Blender, Chrome snapshot; 2 turns each. Chrome HUB job1c87fbfd completed, trace/reload/keyboard inspected. Native DevTools400px scrollWidth400. ChatGPT local_agent_06 APPROVE restricted runtime |
| L3 Blender addon compatibility / cloud asset | Codex lifecycle / ChatGPT asset | Pending | Server2.4.0 reports addon1.8 protocol15 vs expected17, Blender5.2.1 LTS. Status works with fallback; do not mark mutation/export compatible. Unsaved scene preserved. Cloud429 remains separately unverified |
| H1 queue/review/apply/recovery/security | Codex integration | Regression passed | Test-ProjectAI.ps1, HTTP/path/hash/receipt/junction/concurrency tests |
| H2 Chrome desktop | Codex QA | Interaction passed | 2026-11-30 draft/flags/reload, required project, source scope, board save, preview lifecycle, keyboard, provider required validation |
| H3 native mobile/network | Codex QA | Rendering checked; final recheck in progress | Native Chrome DevTools 400px, scrollWidth400. Network found favicon404 fixed; CSP retained. Final source recheck before commit |
| I1 Codex | Codex adapter | Live reply verified | HUB_CODEX_OK with configured gpt-6-luna, no tools/provider change |
| I2 Local implementer | MiMo → Codex fallback | Two rejected rounds, fallback tested | G1 proposals failed seed/Node test contract; neither applied. Report sent, then Codex implemented bounded part. /api/ps loaded models0 after runs |
| I3 ChatGPT C2C | ChatGPT planner/reviewer | Workspace/source read verified | New read-only pairing by user approval, same AI-LOCAL/46b9932ae091. Existing Project/chat reused; hub_05 review returned BLOCKED only for remaining integration/evidence |
| I4 Antigravity | Existing plan adapter | Live reply verified; isolation scope limited | CLI1.5.3 returned HUB_ANTIGRAVITY_OK. Not certified OS/tool isolation, no project write authority added |
| I5 OpenAI API | User credentials | Optional / unconfigured | DPAPI form contract tested; no real key/model or paid call. Does not block Local/Codex/C2C |
| A1 Blender/Blockbench | ChatGPT operator / Codex lifecycle | BLOCKED remote429 | Both clients return MCP SSE probe429; local_ready is not remote verification. No scene/project verified, no 3D/source export claimed. Godot binding unchanged |
| G1 Đảo Số code | Codex after Local failures | Implemented / tests passed | examples/dao-so and registered F:/Projects/AI-PROJECTS/games/dao-so. Addition0–19,12 steps, immutable rules, no student data |
| G2 Đảo Số runtime | Codex QA | Chrome journey passed; final recheck in progress | Wrong stays current island; 12 correct through13 attempts; Enter/reset/locked repeat; 400px no overflow; source/asset200, favicon404 corrected |
| G3 appearance / 3D | User / ChatGPT MCP | Pending | SVG technically checked, user appearance approval outstanding. GLB explicitly pending in manifest/brief |
| R1 final kit/Git/CI | Codex release | Candidate published / CI passed | Codecdb0824 pushed, remote SHA matched. Full local regression and126 extracted kit hashes passed. Hosted run46381092295 success including offline checks, npm ci/SDK test, kit build/upload. This is candidate publication, not3D/production acceptance |

## Checkpoint and handoff

C2C task hub_05, existing AI-LOCAL Project/chat resumed; remote source reads confirmed. New connection uses same read-only scope and defaults to low-risk approval. Other project connectors untouched. Current remaining MCP task: verify read-only status after external429 resolves; then follow examples/dao-so/art/briefs/explorer-3d.md, never overwrite an unrelated scene. User handles credentials/appearance. No public unauthenticated app tunnel created as a workaround.

C2C local_agent_06 iteration1: ChatGPT source-review APPROVE, no blocking corrections for restricted read/status/preview runtime. This does not approve asset mutation or production. Final test/package evidence: docs/qa/LOCAL-AGENT-06.vi.md. C2C optional sandbox-allow was rejected by automatic approval review; existing doctor already green, no permission expansion performed or needed.

Test execution evidence and deployment instructions: docs/qa/HUB-05.vi.md and docs/HUB-OPERATIONS.vi.md. Source/app artifacts are distinct from global client permissions. Publication candidate does not mark 3D or all integrations accepted.
