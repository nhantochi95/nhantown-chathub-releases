# Security policy / Chính sách bảo mật

## Supported versions / Phiên bản được hỗ trợ

Only the [latest release](https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest) receives security fixes. ChatHub updates itself, so keep automatic update checks on.

Chỉ [bản phát hành mới nhất](https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest) được vá lỗi bảo mật. ChatHub tự cập nhật, nên hãy để bật tự động kiểm tra cập nhật.

## Reporting a vulnerability / Báo lỗ hổng

Please **do not** open a public issue. Report it privately here: [Report a vulnerability](https://github.com/nhantochi95/nhantown-chathub-releases/security/advisories/new).

Vui lòng **không** tạo issue công khai. Báo riêng tư tại: [Report a vulnerability](https://github.com/nhantochi95/nhantown-chathub-releases/security/advisories/new).

Include the ChatHub version, your operating system and the steps to reproduce. You will get a reply within 7 days, and a fix will ship as a signed update.

Ghi kèm phiên bản ChatHub, hệ điều hành và các bước tái hiện. Anh chị sẽ nhận phản hồi trong vòng 7 ngày, bản vá sẽ được phát hành dưới dạng cập nhật có chữ ký.

## Verifying downloads / Kiểm tra tệp tải về

Each release lists the SHA-256 checksum of every file. On Windows run `Get-FileHash <file>`; on macOS run `shasum -a 256 <file>`, and compare the result with the release notes. Updates installed from inside the app are additionally checked against a signing key built into ChatHub.

Mỗi bản phát hành có mã SHA-256 của từng tệp. Trên Windows chạy `Get-FileHash <tệp>`, trên macOS chạy `shasum -a 256 <tệp>`, rồi so với ghi chú phát hành. Bản cập nhật cài từ trong app còn được kiểm tra thêm bằng khóa ký có sẵn trong ChatHub.
