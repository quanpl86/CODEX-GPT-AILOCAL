# A1 — quân thám hiểm 3D

Owner: ChatGPT qua MCP Blender hoặc Blockbench đã xác minh; Codex lifecycle/technical QA; user duyệt hình thức. Trạng thái: chưa tạo, remote status trả 429 ở lượt 2026-11-30.

Project ID dao-so, resolve root thật trước mọi thao tác. Không đóng/ghi đè scene đang mở của người dùng. Tạo file mới có tên riêng. Phong cách thân thiện, mũ tím, áo tím, nét mặt đơn giản, đồng bộ `explorer.svg`; không gọi dịch vụ tạo sinh trả phí.

Source: `<project>/art/source/blender/explorer-3d/explorer-v1.blend` hoặc `<project>/art/source/blockbench/explorer-3d/explorer-v1.bbmodel`. Runtime export: `<project>/public/assets/3d/explorer-3d/explorer-v1.glb`. Render preview: `<project>/art/previews/explorer-3d/`.

Units meters, height 0.1 m, Z-up source/GLTF Y-up export, origin center bottom, scale applied. <1500 triangles, <250 KiB GLB, no external textures/dependencies, no animations required. Materials approximate SVG palette. Export selection only, unique collection/object prefix DAO_SO_. License CC0 original authored geometry.

Acceptance: read-only MCP status confirms correct app, authoring paths verified, no unrelated object altered, GLB/source exists and hashes recorded, import/render preview checked, user visual approval. Until then do not mark generated/exported/integrated and do not replace the working SVG avatar with a broken loader.
