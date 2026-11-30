# Local Agent 0.6.0 — evidence 2026-11-30

## Thực thi thật

- SDK stdio handshake: Blockbench server0.4.0 advertises86 tools; mcp-for-blender2.4.0 advertises12 tools. Chỉ status được expose cho model, không toàn bộ catalog.
- Local model qua Ask-Local chọn blockbench_status, thực thi một lần và kết thúc sau2turns: Blockbench5.2.2, has_project=false. Result107bytes SHA256 `8d9716f165d1add3aa3b01e0d77b973ab71d0127da02def15455ecd4249d3d5a`.
- Local chọn browser_open → MCP Chrome riêng mở preview dao-so → snapshot3090bytes, thấy tên Đảo Số,12bước,7+7,spinbutton/nút Kiểm tra → báo cáo phù hợp snapshot. Không click hay sửa game. Khi chỉ đưa title/navigation response, model từng suy đoán sai nội dung; đã sửa open/click để luôn đọc snapshot thật. Prose vẫn cần review.
- Local chọn blender_status →3313bytes, model2turns. Blender5.2.1 LTS giao thức15/addon1.8, server yêu cầu17. Status fallback có phản hồi; chưa kiểm chứng mutation/export. Không cập nhật/restart scene chưa lưu ở lượt này.
- Chrome ngoài HUB8765, giao diện mới: chọn dao-so, nhập task, cấp Blockbench, bấm Chạy Local Agent. Job `1c87fbfd-161c-4662-9a4f-380dcbdfe701` completed; reload mở báo cáo thấy timeline thinking/tool/success, digest và answer đúng. Console CUA captured error list rỗng tại lần kiểm tra.

## Boundary và regression

`Test-ProjectAI.ps1` passed sau khi được chạy với loopback networking. Lần sandbox bị socket denied không được tính pass. Agent unit tests: model chọn tool/observations, digest không chứa rawtext, unknown tool/đối số/decision lỗi không thực thi, budget/oversize, exact-origin/WebSocket/redirect guard.

`node --test agent/browser.integration.test.mjs` passed với Chrome thật phiên riêng: originfixture được mở; direct other-origin và redirect bị chặn, serverngoàiscope nhận0requests. Test đã phát hiện bản guard dùng route.continue vẫn cho redirect thoát; sửa bằng route.fetch(maxRedirects0) và chặn mọi redirect trước fulfill. Không dựa vào flag allowed-origins như security boundary.

## Chưa nghiệm thu

Publication candidate8baba5e pushed/main remote SHA matched. Hosted CI46380805384 failed preview fixture200 expectation (actual404) on Windows runner. Root check based on realpath string equality was too restrictive for alternate Windows path spellings; replaced with lstat link checks for every ancestor, preserving junction rejection. Repaircdb0824 passed full local regression and hosted run46381092295 (offline, npm ci/SDK, kit/upload). Kit126 hashes rechecked after extraction. Final preview restarted from repaired source: Chrome52822 opened,7+7=14 via Enter returned Chính xác, reset progress value0. Captured game console errors empty. Candidate is published, not a production/3D release.

Final Chrome QA: native DevTools Responsive400×793, cả report mở trace và Agent panel có innerWidth400/scrollWidth400; checkbox thao tác bằng Space, navigation bằng Enter. Viewport capability ban đầu không có hiệu lực nên không dùng kết quả override làm bằng chứng. Native Network thấy api/state200. CUA captured errors rỗng, nhưng native console có3CSP errors từ codex.js chèn data:image cursor; giữ CSP, không tuyên bố toàn bộ console sạch. Đã khôi phục desktop và đóng DevTools.

ChatGPT C2C local_agent_06 iteration1 xác nhận AI-LOCAL/46b9932ae091, đọc source qua connector và APPROVE restricted runtime, no blocking corrections. Đây là independent source review, không phải ChatGPT tự chạy lại tests. SDK stdio fixture integration passed; CI cài dependency pin bằng npm ci --ignore-scripts và chạy test này, không gọi model/app thật.

MCP mutation/tạo3D/export chưa expose/kiểm chứng; addon Blender lệch protocol; cloud connector429 không được xem là đã sửa nhờ stdio local. Không có key/model OpenAI mới hoặc gọi provider trả phí. Godot binding không đổi. Không xác nhận production/multi-user hoặc chất lượng nội dung model100%.
