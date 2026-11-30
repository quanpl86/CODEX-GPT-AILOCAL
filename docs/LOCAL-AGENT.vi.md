# AI Local Agent: MCP và Chrome

## Cài cho máy mới

1. Cài Node >=22, Ollama và model theo profiles.json; chạy kiểm tra tài nguyên như hướng dẫn HUB. Không tắt model của client khác để vượt guard.
2. Tại root HUB chạy `npm ci --prefix agent --ignore-scripts`. Lockfile pin MCP SDK và Playwright MCP; không commit node_modules.
3. Copy agent/config.example.json thành hub/agent-config.json (được Git bỏ qua). Điền đường dẫn tuyệt đối executable/server MCP đã kiểm chứng trên máy. Chỉ thêm ID có trong registry và được phép dùng Local. Không copy credentials hoặc binding từ dự án khác.
4. Blender: uvx chạy gói mcp-for-blender==2.4.0, addon phải bật TCP127.0.0.1:9876. Phiên bản addon và server khác nhau; không pin server bằng số phiên bản addon. Không mở Godot cùng binding cổng này.
5. Blockbench: dùng server stdio Node đã cài/kiểm chứng và bật plugin local. Cổng plugin8787 không phải endpoint MCP để đưa thẳng vào SDK.
6. Khởi động lại HUB từ source mới. Chọn project/yêu cầu, chọn capability trong **AI Local · Agent công cụ**, bấm chạy, xem Công việc & báo cáo. Để dùng browser, chạy preview đúng project trước.

## Phạm vi hiện có

Model local quyết định JSON từng bước → host kiểm tra allowlist/đối số → SDK gọi MCP → observation quay về model. Giới hạn 6 lượt model, tối đa300giây, prompt12000ký tự và kết quả tool6000ký tự. Tool lỗi dừng task, không retry ngầm. Tài nguyên inference vẫn qua Ask-Local, lock/guard và keep_alive0.

- Files: chỉ các file tương đối người vận hành chọn; tái dùng bộ lọc secret/path của bridge.
- Blender/Blockbench: status chỉ đọc. Chưa cho execute code, tạo/xóa scene, export hoặc dùng API trả phí. Status ứng dụng không chứng minh scene thuộc dự án.
- Browser: Playwright MCP mở Chrome phiên riêng, không cookie/tab cá nhân, không CDP/extension; chỉ preview loopback đã xác minh PID/root/nonce. Host cố định URL; network khác origin và WebSocket bị chặn; service worker bị tắt. Chỉ open/snapshot/console/click, chưa nhập credentials hay chạy JS tùy ý.
- Redirect bị chặn toàn bộ trước khi trả response cho Chrome (preview tĩnh không cần redirect); không chỉ dựa vào URL allowlist ban đầu. Không dùng chế độ này cho ứng dụng cần OAuth hoặc chuyển miền.
- Source code: dùng luồng Local → Codex review SHA → apply → tests hiện có. Không ghi source qua runtime Agent.

HUB lưu tool name/status/digest/byte count trong timeline; không lưu observation/file content/typed text trong trace. Câu trả lời model vẫn lưu như report, nên không giao secret cho task. Báo cáo model không thay nghiệm thu Chrome độc lập.

Kiểm thử offline: `./Test-ProjectAI.ps1`. Kiểm thử guard bằng Chrome thật sau npm ci: `node --test agent/browser.integration.test.mjs`. Test này mở/đóng Chrome riêng, dùng hai server loopback fixture để chứng minh origin khác và redirect không nhận được request. Không cần model hay credentials.

## Hai đường MCP khác nhau

Local Agent gọi server stdio trên máy, không cần tunnel/cloud gateway. ChatGPT cloud cần connector/tunnel có authentication riêng. Lỗi429 cloud không có nghĩa addon local lỗi. Không mở public addon TCP hoặc bỏ xác thực làm workaround. Kiểm chứng từng client bằng tool thật; handshake/list-tools chưa chứng minh tạo asset thành công.
