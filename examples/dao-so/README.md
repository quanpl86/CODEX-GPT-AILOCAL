# Đảo Số

Board game cộng số tiếng Việt, 12 bước, HTML/CSS/ES modules, không dependency hoặc tài khoản. `src/game.mjs` tách domain khỏi DOM. Không lưu thông tin học sinh, không gọi AI/API trong lúc chơi.

Từ HUB tạo project `dao-so` nhóm `games`, template `vanilla-web`, rồi resolve đúng ID. Copy các file trong mẫu vào root vừa tạo sau review; giữ nguyên project.json/AGENTS/registry riêng. Chạy `node --test tests/game.test.mjs`, mở preview bằng HUB. Không chạy trực tiếp file:// vì ES modules cần HTTP.

Asset SVG do Codex tạo trực tiếp, không phải export MCP. Source SVG nằm trong art/source; manifest ghi nguồn/license/checksum. Asset 3D và file nguồn Blender/Blockbench chỉ được ghi hoàn tất sau khi kết nối MCP thành công và user duyệt hình thức.

Đây là mẫu kỹ thuật/học tập, không phải công cụ chẩn đoán hay đánh giá năng lực trẻ em. Feedback và số lượt thử không thay đánh giá giáo viên. Không production hosting, auth hoặc sync cloud.
