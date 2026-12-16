# Grand Hyatt Singapore — eStore V4

Layout template dựng theo file `Grand_Hyatt_Singapore_eStore V4 Discussion.pdf`.
Stack: **HTML + CSS + Bootstrap 5 + jQuery 3** (static, không cần build tool).

---

## Chạy thử

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

---

## Cấu trúc

```
├── index.html            Trang chủ — hero "Gifts of Distinction", USP, featured, occasions, experiences
├── shop.html             All Products — filter theo category + seasonal, sort, badge Bestseller/New
├── product.html          Chi tiết sản phẩm — gallery, giá (PHP in), thuộc tính, quantity, add to cart, cross-sell
├── product-attr-*.html   Mẫu PDP cho từng loại thuộc tính (v1 · v2 · v3 · dropdown): form
│                         #form-list-attribute chứa HTML như PHP render từ
│                         backend-templates/attribute_type_*.html (JS: modules/attributes.js)
├── experiences.html      Unforgettable Experiences — grid có rating, duration, địa điểm, "From $X"
├── celebrations.html     Seasonal Highlights — occasion tiles, guest favorites, corporate gifting
├── personalise.html      Personalise (tuỳ chọn, trước thanh toán): số voucher 1–10, gửi To me / 1 người /
│                         mỗi voucher 1 người; thiệp cá nhân banner ảnh hoặc video (mẫu / tự tải lên),
│                         4 màu The Shop, lời nhắn; xem trước thiệp + email voucher có đính kèm thiệp.
│                         Form #yqPeForm: send_mode, add_card, qty + cards[1..10][rcp_name|rcp_email|banner|
│                         banner_type|banner_file|colour|message|from_name] (JS: modules/personalise.js)
├── cart.html             Giỏ hàng — markup backend cũ (form.form-cart) + cart-view.js; production: cart-production.html
│                         + khối gợi ý mua kèm .yq-reco (biến _htmlCartRecommend, fragment backend-templates/cart_recommend_single.html)
├── checkout.html         Checkout 4 bước: Information → Shipping → Payment → Review
├── checkout-v2.html      Checkout v2 một màn: banner ảnh, form + Self-Collection / Delivery
│                         (chọn địa chỉ trên bản đồ, báo giá xe), Order Summary cột phải
├── email/preview.html    Xem trước email voucher + e-card (ráp email/voucher-gift.html + email/parts/card-*.html với dữ liệu mẫu)
├── gift.html             Trang người nhận mở quà (từ nút "View your gift" trong email voucher; production /gift/<token>):
│                         phong bì → thiệp (banner ảnh, màu, lời nhắn), e-voucher (mã, QR, hạn, cách dùng), cảm ơn
├── voucher/checkout-production.html  Bản deploy của checkout-voucher (partial, biến PHP thật)
├── voucher/checkout.html Checkout cho sản phẩm loại voucher: thông tin khách, For myself / Send as a gift,
│                         điều khoản; không có Shipping; promo + Pay Now ở Order Summary
├── blog.html             The Journal — bài nổi bật, chip danh mục (lọc ?cat=), lưới bài, "Shop the stories"
├── blog-post.html        Bài viết — tiêu đề, ảnh, nội dung, chia sẻ, bài liên quan
│                         Production: blog-production.html / blog-post-production.html (CSS parts/blog.css, JS modules/blog.js)
├── faq.html              FAQs (accordion theo nhóm: ordering, self-collection, delivery…)
├── contact.html          Contact Us — form Send a message (POST contact[email|name|subject|message]), Reach us, bản đồ
│                         Production: contact-production.html (thay old/page_contact.html; CSS parts/contact.css, JS modules/contact.js)
├── age-gate-production.html  Popup xác nhận 18+ cho danh mục rượu (partial layout, CSS + HTML + JS trong 1 file;
│                         điền id danh mục rượu vào data-age-cats; không lưu cookie, mở mỗi lần vào trang).
│                         Demo: shop.html?cat=beverages (dùng CSS parts/age-gate.css, JS modules/age-gate.js)
├── returns.html          Returns Policy
├── terms.html            Terms & Conditions (+ Self-Collection, Delivery)
├── privacy.html          Privacy Policy (link Hyatt + OneTrust)
│                         4 trang trên lấy nguyên văn từ "Grand Hyatt Singapore-new online shop.pdf",
│                         dùng chung assets/css/parts/info.css
├── admin/
│   └── delivery-rules.html  Admin setup rule giao nhận: Pickup / Hotel Van / Lalamove / Room Service
├── member/               Khu vực thành viên (xem mục "Trang trong thư mục con")
│   ├── profile.html      Member Profile (chỉ xem) — thẻ tóm tắt + 4 nhóm thông tin
│   ├── changeprofile.html Edit Profile (trang sửa riêng) — form POST giữ name của template cũ
│   ├── profile-production.html / changeprofile-production.html  bản partial deploy
│   ├── orders.html       My Orders — 2 tab Completed orders / Pending payment, ReOrder
│   ├── password.html     Change Password — thanh sức mạnh + 4 điều kiện tự tick
│   └── invite.html       Invite Friends — link mời, chia sẻ Facebook / LINE / email
└── assets/
    ├── css/style.css     Design tokens + toàn bộ component
    ├── css/parts/        CSS theo module: nav, banner, buynow, cart-anim, account, checkout-v2
    ├── img/favicon.svg
    ├── video/            Banner video mẫu cho thiệp ở personalise.html (luồng voucher/email KHÔNG dùng video)
    └── js/
        ├── data.js       Nav, icon, logo, 13 sản phẩm, 6 experiences, đơn hàng, hồ sơ, config
        ├── app.js        Helper, cart + profile (localStorage), init header/footer, toast, reveal
        ├── pages.js      Component (card, tile, summary) + controller từng trang
        └── modules/      Tính năng rời, mỗi file một việc:
            ├── nav.js        Sticky/thu gọn khi cuộn, mega menu, panel Seasonal,
            │                 ô tìm kiếm (phím tắt "/"), offcanvas mobile
            ├── search.js     Live search sản phẩm khi gõ (POST search/?product_name=,
            │                 response là các a.search--zone--viewed, đổ vào #yqSearchList)
            ├── banner.js     Hero slider 3 slide (autoplay, swipe, dot, progress)
            ├── buynow.js     Buy Now ở PDP + card, sticky buy bar mobile
            ├── cart-anim.js  Fly-to-cart, badge đếm, nút "Added", cart drawer
            ├── account.js    Popup Log in / Register + panel member "My Functions"
            ├── personalise.js Trang Personalise: người nhận, thiệp, upload banner, xem trước, validate
            ├── checkout-v2.js Controller trang checkout-v2 (form, promo, map, báo giá, summary)
            └── delivery-rules.js Admin rule giao nhận: đọc/ghi form, validate, test đơn, xuất window.__*
```

**Header là HTML tĩnh** (khối `<!-- HEADER -->` … `<!-- /HEADER -->` đầu `<body>` mỗi trang:
`#yqHeader` + mega menu `#yqMega` + panel `#yqSeasonal` + search `#yqSearch` + offcanvas
`#yqOffcanvas`). Markup giống hệt nhau ở mọi trang, chỉ khác mục nav đang xem
(`.yq-nav__item.is-active` + `aria-current="page"`, và `.is-active`/`.show` trong offcanvas);
trang trong `member/` dùng đường dẫn `../`. Sửa nav thì sửa khối này ở **mọi** trang
(production: backend include 1 partial). `YQ.initHeader()` chỉ đồng bộ badge giỏ + phát
`yq:header-ready`.

**Cart sidebar là HTML tĩnh** (khối `<!-- CART SIDEBAR -->` ngay sau FOOTER, `#yqCartDrawer`):
PHP đổ giỏ từ session giống modal `ShowCartIR` cũ — `ul#yqCdList` ← `{$contentCartHtml}`,
`#yqCdN` ← `{$totalItemsCart}`, `#yqCdTotal` ← `{$totalCostCart} {$_OLD_CURRENCY_BY_CART}`,
gift alert ← `{$hidden_gift_yqreward}` / `{$arlet_buy_more_yqreward}`; thêm class `is-empty`
khi giỏ trống (JS cũng tự đồng bộ). `cart-anim.js` chỉ mở/đóng; `add-to-cart.js` cập nhật lại
các chỗ trên sau mỗi lần addCart. Bản demo (không có `#root`) đổ giỏ localStorage vào cùng khung.

**Footer cũng là HTML tĩnh** (khối `<!-- FOOTER -->` … `<!-- /FOOTER -->` cuối `<body>`:
newsletter + footer), giống hệt nhau mọi trang, chỉ khác đường dẫn `../` ở `member/`.
Năm bản quyền viết cứng (`&copy; 2026`) — production để backend in năm hiện tại.
`YQ.initFooter()` chỉ phát `yq:layout-ready`.

Mỗi file trong `assets/js/modules/` là một tính năng độc lập, chỉ móc vào DOM và event
có sẵn — xoá file nào thì mất đúng tính năng đó, phần còn lại vẫn chạy. Module chạy đúng
thời điểm nhờ các event do `app.js` bắn ra:

```js
$(document).on('yq:header-ready', fn);   // header render xong
$(document).on('yq:layout-ready', fn);   // cả header + footer xong
$(document).on('yq:cart-changed', fn);   // giỏ hàng đổi
$(document).on('yq:auth-changed', fn);    // đăng nhập / đăng xuất
$(document).on('yq:profile-changed', fn); // hồ sơ thành viên đổi
```

### Ghi chú biến PHP trong comment HTML

Comment trong `.html` ghi tên biến dạng **`@tenBien`** (`@item.name`, `@foreach(cartItems as item) … @endforeach`,
`@if(isLoggedIn)`), không viết `{$tenBien}` / `$tenBien`: template engine vẫn xử lý biến `$…` nằm trong `<!-- -->`
(kể cả `$x` không có ngoặc), biến không có trên production sẽ gây lỗi, còn HTML in ra có thể làm comment đóng sớm. Khi gắn PHP, đổi `@x` → `{$x}`
ở **markup**, không đưa vào comment.

### Quy ước đặt tên

Mọi thứ do project này viết ra đều mang tiền tố **`yq`**, để không đụng tên với
Bootstrap, jQuery hay thư viện khác. Mỗi loại định danh có một cách viết riêng:

| Loại | Cách viết | Ví dụ |
|---|---|---|
| CSS class | `yq-` + kebab-case, `__` cho phần con | `.yq-btn`, `.yq-prof__card` |
| CSS custom property | `--yq-` | `--yq-gold`, `--yq-ease` |
| Biến toàn cục JS | `YQ.` | `YQ.cart`, `YQ.initHome()` |
| `id` trong DOM | `yq` + camelCase | `yqHeader`, `yqCartCount` |
| `data-` attribute | `data-yq-` | `data-yq-account`, `data-yq-add` |
| localStorage key | `yq_` + snake_case + version | `yq_cart_v4`, `yq_profile_v1` |
| Custom event | `yq:` + kebab-case | `yq:cart-changed` |
| CSS `@keyframes` | `yq` + camelCase | `yqAddedIn`, `yqRowNew` |

Đuôi `_v4`, `_v1` trong localStorage key là **số phiên bản dữ liệu** — đổi cấu trúc
lưu trữ thì tăng số lên, người dùng cũ tự nhận dữ liệu mới thay vì lỗi parse.

> **Hai chuỗi vẫn giữ tiền tố `GH`** vì đó là nhãn Grand Hyatt hiển thị cho khách,
> không phải namespace code: mã đơn hàng (`'GH' + Date.now()…` trong `pages.js`) và
> mã giới thiệu (`YQ.referral.codePrefix = 'GH-'`). Watermark `content: "GH"` trên
> ảnh placeholder cũng vậy.

### Trang trong thư mục con

`member/` là thư mục đầu tiên nằm ngoài gốc site. Quy ước để link không gãy:

**Mọi `href`/`src` trong `data.js` và các hàm render đều viết theo GỐC SITE** —
`'shop.html'`, `'member/orders.html'`, `'assets/img/x.jpg'`. Trang trong thư mục con
khai báo `data-root`, còn script/CSS của chính nó trỏ bằng `../`:

```html
<html lang="en" data-root="../">
<link href="../assets/css/style.css" rel="stylesheet">
<script src="../assets/js/app.js"></script>
```

`app.js` đọc thuộc tính đó thành `YQ.root` rồi dịch đường dẫn đúng lúc chèn vào DOM:

```js
YQ.url('shop.html')       // -> '../shop.html'   (trang ở gốc: giữ nguyên)
YQ.localise(htmlString)   // đổi mọi href/src tương đối trong một khối HTML
```

`http(s):`, `mailto:`, `tel:`, `/…` và `#` được bỏ qua. Trang ở gốc có `YQ.root = ''`
nên cả hai hàm là no-op.

> **Thêm chỗ chèn HTML mới có link hoặc ảnh thì nhớ bọc `YQ.localise()`** — không bọc
> thì chỗ đó gãy khi mở từ `member/`. Các điểm chèn hiện có đã bọc sẵn: header, footer,
> toast, popup/panel account, cart drawer, và cả 4 trang trong `member/`.

---

## Tính năng đã cài

| Trang | Tính năng |
|---|---|
| Toàn site | Sticky header, mega menu (hover), search panel, offcanvas mobile, toast, reveal-on-scroll, tôn trọng `prefers-reduced-motion` |
| Shop | Category là link `<a>` (bấm tải lại trang, PHP lọc — giống `.product--type` cũ), lọc 7 category + 5 seasonal, 5 kiểu sort, deep-link `?cat=`, `?season=`, `?q=` |
| Product | Đổi option → giá cập nhật, stepper số lượng, accordion thông tin, sản phẩm liên quan |
| Personalise | 4 mẫu eCard, eCard/Physical (+$5), live preview, đếm ký tự 200 |
| Cart | Sửa số lượng, xoá, subtotal/shipping/tax 9%/total, free-ship từ $300 |
| Checkout | 4 bước có validate, auto-format số thẻ & expiry, màn hình xác nhận đơn |
| Header | 5 mục chính + panel Seasonal, thu gọn khi cuộn xuống / hiện lại khi cuộn lên, phím tắt `/` mở tìm kiếm |
| Tìm kiếm | Gõ là hiện kết quả ngay (chờ 250ms, huỷ request cũ): ẩn Popular searches, POST `@base/search/?product_name=@keyword`, các `a.search--zone--viewed` trả về đổ vào `#yqSearchList`; bản demo lọc 6 sản phẩm mẫu trong markup |
| Banner | Hero slider 3 slide (autoplay, prev/next, dot, progress, swipe) + promo strip 2 cột |
| Mua nhanh | Buy Now ở PDP và trên card, sticky buy bar mobile, chặn bấm trùng |
| Thêm giỏ | Ảnh bay theo đường cong vào icon giỏ, badge đếm tăng dần, cart drawer trượt từ phải |
| Tài khoản | Popup "Connect Via": 5 nút social, 2 tab Log in / Register Now, pane quên mật khẩu |
| Member | Desktop: bấm avatar ở header mở **popup dropdown** (lời chào, email, Edit, My profile / My orders / My wallet / Change password / Invite friends, Logout; tô đậm mục đang xem). Mobile: panel "My Functions" trượt từ phải |
| Đơn hàng | Trang My Orders 2 tab, thẻ đơn mở/đóng, ReOrder đẩy nguyên đơn vào giỏ |
| Hồ sơ | Member Profile (HTML tĩnh): thẻ tóm tắt dính, thanh % hoàn thiện, 4 nhóm thông tin, sửa tại chỗ cùng markup |
| Mật khẩu | Đổi mật khẩu có thanh sức mạnh 4 mức, checklist điều kiện, nút hiện/ẩn |
| Mời bạn | Link mời riêng theo số thẻ, chia sẻ Facebook / LINE / email, danh sách đã mời |

Giỏ hàng lưu ở `localStorage` (key `yq_cart_v4`) nên giữ nguyên khi chuyển trang.
Lần đầu vào site giỏ được nạp sẵn dữ liệu mẫu từ `YQ.demoCart` (`data.js`) để `cart.html`/`checkout.html` có nội dung xem thử — xem mục [Giỏ hàng mẫu](#giỏ-hàng-mẫu).

---

## Tuỳ biến

**Màu / font** — sửa CSS variables đầu `assets/css/style.css`:

```css
:root{
  --yq-ink:  #171613;   /* chữ & nút chính */
  --yq-gold: #94835D;   /* The Shop Brass (CMYK 0/19/51/45) */
  --yq-cream:#F6F4EF;   /* nền */
  --yq-serif: "Playfair Display", Georgia, serif;
  --yq-sans:  "Inter", -apple-system, sans-serif;
}
```

**Font** — theo brand The Shop: Neutraface Demi (tiêu đề) + Neutraface Text Book (nội dung).
Đây là font bản quyền nên chưa nhúng; chép file `.woff2` vào `assets/fonts/` rồi bỏ comment dòng
`url()` trong `@font-face` ở đầu `style.css`. Trong lúc chờ, site dùng Josefin Sans / Inter.

**Ảnh The Shop** — ảnh gốc (838MB) để ở `assets/estore-assets/` (đã gitignore). Bản web đã xuất:
- `assets/img/shop/*.jpg` — 78 ảnh WhiteBox, crop 4:3, 1200×900 (`cake-*`, `tart-*`, `petit-*` (cỡ nhỏ),
  `choc-bar-*`, `pralines-*`, `truffles-*`, `jar-*`, `bake-*`, `danish-*`, `bread-*`, `sand-*`, `group-*`…)
- `assets/img/lifestyle/*.jpg` — 6 ảnh lifestyle (hero trang chủ, editorial, tile Birthdays, banner checkout-v2)

Sản phẩm từ rank 14 trở đi trong `YQ.products` là hàng The Shop theo bộ ảnh này.
**Tên đặt theo ảnh (trừ cookies/nuts có tên trong file ảnh) và giá là giá tạm** — cần thay bằng
tên + giá chính thức. Field `gallery` (mảng ảnh phụ) hiện ở thumb trang chi tiết.

**Sản phẩm / danh mục là HTML tĩnh** — JS không render card, chip danh mục hay trang chi tiết.
Backend in thẳng markup; sửa hiển thị thì sửa HTML:
- `shop.html`: chip danh mục `#shopCats [data-cat]`, chip mùa `#shopSeasons [data-season]`,
  card trong `#shopGrid` (lọc/sắp xếp theo `data-cat` / `data-seasons` / `data-price` / `data-rank` / `data-new` / `data-name`).
- `product.html`: gallery, info, giá, option, related. Mỗi option
  `<button class="yq-option" data-opt data-price data-compare? data-unit>` — JS chỉ đọc
  các data-* này để đổi giá / nhãn nút khi chọn.
- `index.html` / `celebrations.html`: card tĩnh.
- Nút giỏ: `.addToCart` + data-* như template cũ (xem `assets/js/modules/add-to-cart.js`).
  Production (trang có `<span id="root" data-base="…">`): POST `/cart/?action=addCart…` y như
  cũ, response giữ nguyên (`html`, `totalItems`, `totalCost`, `htmlModal`, `htmlWarning`).
  Sau khi thêm, drawer giỏ hiển thị nguyên `data.html` (template backend `cart_product_single`,
  style ở `.yq-cdrawer__list` trong `cart-anim.css`) + `data.totalCost`; badge lấy `totalItems`
  và lúc tải trang giữ số backend in sẵn trong `#yqCartCount` / `#yqCartCountM` / `[data-oc-count]`.
  Template backend tương thích (copy sang `templates/defaultv3.1.yq`, biến Smarty giữ nguyên):
  `backend-templates/cart_product_single.tpl` (dòng drawer, field `html`) và
  `backend-templates/cart_product_single_modal.tpl` (dòng có -/+ và `<input name="cart[ID]">`,
  field `htmlModal`). Backend còn template cũ thì drawer vẫn hiển thị được (CSS `li.clearfix`).
  Lúc tải trang, PHP in `$contentCartHtml` (các dòng `cart_product_single`) vào `ul#yqCdList`,
  thay 2 `<li>` mẫu. Mỗi dòng: `li.yq-cdrawer__row[data-key][data-price]` (key, unit_price) ·
  `img` (image) · `.yq-cdrawer__name` (name) · `.yq-cdrawer__opt` (option_label) ·
  `data-qty` trên `li` (qty — drawer không có bộ +/-, đổi số lượng ở trang giỏ) · `.yq-cdrawer__price` (total_format).

Nhãn trên ảnh (markup tĩnh):
- Ribbon góc trên-trái `<span class="yq-ribbon"><span>Bestseller</span></span>` — thêm
  `--promo` (crimson) | `--gold` (New) | `--light` (Seasonal).
- Giảm giá: `<span class="yq-off"><b>20%</b>Off</span>` góc trên-phải, giá gạch ngang `<s>`.

`YQ.products` trong `data.js` giờ **chỉ** phục vụ giỏ hàng demo (localStorage): tra tên/giá/ảnh
theo `data-productid`, giỏ mẫu, đơn hàng mẫu.

### Checkout v2 (`checkout-v2.html`)

Phiên bản checkout **một màn** thay cho 4 bước — bố cục: banner ảnh full-width, cột trái
`1. Enter Information` + `2. Shipping Information`, cột phải `Order Summary` sticky.
Không đụng `checkout.html`; nút Checkout ở giỏ vẫn trỏ bản cũ.

**Viết để deploy lên production với ít thay đổi nhất.** Markup bám theo template
`select_payment_food.html` của hệ thống thật: giữ nguyên id / class / `name` của input,
hidden input (`#output_address`, `#myLat`, `#myLng`, `#transport__fee`, `#quotation_log_id`…),
block cấu hình `window.__pickupOpenHour`, `__arrayMapTimeSlotLalamove`, `__useDisableDates*`…
và class trạng thái do JS gắn (`.in--receivings.active`, `.in--pickup.active`,
`.lalamove__datetime__zone.show`, `.null` / `.error` / `.null__date`…).

| File | Vai trò | Lên production |
|---|---|---|
| `checkout-v2.html` | Markup + block `window.__*` | Đổi giá trị cứng thành `{$pickup_rule…}`, `{$_htmlListCartCheckOut}`…; bỏ 2 dòng Leaflet, mở dòng `maps.googleapis` |
| `assets/css/parts/checkout-v2.css` | Style theo class production (kể cả markup JS inject `.delivery__type`, `#btn-cancel-promocode`, select giờ) | Dùng nguyên |
| `assets/js/modules/checkout-v2.js` | **Chỉ dùng cho demo**: cùng tên hàm với `appv6_dev_demo.js` (`initMap`, `setCurrentMarker`, `checkDistanceMap`, `appendCustomDeliTypeLalamove`, `applyTotalPriceDefault`, `checkDiscountPromo`…), cùng luồng, cùng chuỗi validate | **Thay bằng `checkout-v2-production.js`** |
| `assets/js/modules/checkout-v2-production.js` | Bản production: Google Maps, API báo giá `/cart/?check_transportfee=on`, promo `/cart?action=check_promo`, huỷ mã `/reward/?act=delete_gift`, form POST thật | Dùng nguyên; `.delivery__types`, validate, tính tiền giống bản demo |
| `assets/js/modules/control__telinputv25.js` | Copy nguyên bản production (intl-tel-input cho `#phone_register` / `#phone_member`) | Dùng nguyên |

Khi deploy, trong `checkout-v2.html` cần: bỏ 2 dòng Leaflet, mở dòng `maps.googleapis`, xoá `__demoLalamoveRates` +
`__demoPromoCodes`, đổi `checkout-v2.js` thành `checkout-v2-production.js`, và giữ lại inline script của
`select_payment_food.html` (`_tmp_action_gift`, `#input__disableLalamove`, `#input__disablePickup`) vì JS không xử lý các phần này.

Chỗ khác production trong `checkout-v2.js` (bản demo) đều đánh dấu `[DEMO]`:
- Bản đồ: Leaflet + OpenStreetMap thay Google Maps; tìm địa chỉ qua Nominatim thay Places
  SearchBox; vẽ đường thẳng thay Directions. Vẫn ghi vào `#output_address`, `#myLat`, `#myLng`.
- Báo giá Lalamove: tính tại chỗ theo km từ khách sạn (`window.__demoLalamoveRates`) thay cho
  `$.ajax('/cart/?check_transportfee=on…')`, trả về cùng cấu trúc `data.lalamove.CAR / MINIVAN`.
  Đơn ≥ `__minimumPriceForDeli` ($300) → phí 0, hiện "Complimentary".
- Promo: tra `window.__demoPromoCodes` (`WELCOME10`, `HYATT20`, `SAVE30`) thay cho
  `/cart?action=check_promo`, dựng `data_j` cùng field server trả về.
- Order Summary: điền từ `YQ.cart` (production: server render). Không tách dòng thuế như `cart.html`.
- Submit: chặn `form.submit()` và hiện màn hình cảm ơn + xoá giỏ (production: POST lên server).
- Không tải được flatpickr → ô ngày chuyển sang `<input type="date">` native.

Hành vi: ban đầu 2 ô lớn Self-Collection / Delivery (chưa chọn sẵn); chọn xong appv6 gắn
`.in--receivings.active` → CSS thu thành thanh tab thấp. Self-Collection: lịch flatpickr inline
(`.append__pickup__picker__date`), giờ theo từng giờ (`__useTimeSlotByHourForPickup`), điểm nhận
The Shop / Drive-Through (chọn Drive-Through hiện ô biển số). Delivery: địa chỉ qua trang trượt
**My Location** (`.slide--page[data-spage=mylocation]`), sau Okay mới hiện ngày/giờ
(`__arrayMapTimeSlotLalamove`) + bảng xe, unit number + postal code 6 số bắt buộc.

### Thư mục theo phần (voucher / e-gift)

```
voucher/                       Luồng mua voucher (trang dùng ../ như member/)
  checkout.html                Checkout voucher — bản demo (dữ liệu mẫu)
  checkout-production.html     Checkout voucher — bản deploy (partial, biến PHP thật)
  gift.html                    Trang người nhận mở quà (production /gift/<token>)
email/                         Email voucher + e-card (chỉ table + style inline)
  voucher-gift.html            Khung email, chỗ trống %gift_card%
  parts/card-*.html            Khối thiệp: classic | overlay | split | minimal | none
  preview.html                 Công cụ xem trước nội bộ (layout, màu, giả lập Gmail/Outlook)
assets/css/parts/voucher/      checkout-voucher.css, gift.css
assets/js/modules/voucher/     checkout-voucher.js (demo), checkout-voucher-production.js, checkout-voucher-gift.js (dùng chung), gift.js
```

### Checkout voucher (`voucher/checkout.html`)

Dùng khi giỏ **chỉ có sản phẩm loại voucher** (không giao/nhận hàng). Thay cho template cũ
`old/select_payment.html`, dựng lại theo giao diện `checkout-v2.html` (dùng chung `checkout-v2.css`).
Backend chọn template này thay vì `select_payment_food.html` khi mọi item trong giỏ là voucher.

Bố cục: `1. Your Details` (email, xác nhận email, tên, quốc gia, điện thoại — không có ngày sinh) ·
`2. Who is it for?` (For myself / Send as a gift → hiện `name_receive`, `email_receive`, `note_receive`) ·
`3. Confirm` (`agree`, `register[subscribed]`) · cột phải Order Summary + ô promo + Pay Now.

Giữ nguyên `name` / id của template cũ: `register[...]`, `member[...]`, `name_receive`, `email_receive`,
`note_receive`, `agree`, hidden `promotion_code_yq` (`#input-hidden-promo-code`), `action=payment`,
`pay_with=checkout`, `#input-promo-code`, `#btn-check-promocode`, `#warning-promo`, `#div-total-cost`,
`#div-show-discount-promo`, `#total-default-no-promo`, `#checkDiscount`, `.btn-show-form-receive`, `.div-receive-form`.

| File | Vai trò | Lên production |
|---|---|---|
| `voucher/checkout.html` | Markup tĩnh + giá trị mẫu (biến PHP ghi trong comment `@...`) + inline script số điện thoại | Đổi giá trị mẫu thành `@_htmlListCartCheckOut`, `@totalCost`, `@option_list_country`, `@status`… |
| `assets/css/parts/voucher/checkout-voucher.css` | Phần riêng (tiền tố `.cvv-`), nạp sau `checkout-v2.css` | Dùng nguyên |
| `assets/js/modules/voucher/checkout-voucher.js` | **Demo** thay `app_voucher.js`: bật/tắt form người nhận, promo, validate, màn cảm ơn | Thay bằng `checkout-voucher-production.js` |
| `voucher/checkout-production.html` | **Bản deploy**: partial (không header/footer), đã thay biến `{$...}`, bỏ phần demo | Copy thẳng lên server thay `select_payment.html` bản voucher |
| `assets/js/modules/voucher/checkout-voucher-gift.js` | Panel "Send as a gift": mở/lưu/huỷ, xem trước thiệp, thẻ tóm tắt (demo + production dùng chung) | Dùng nguyên |
| `assets/js/modules/voucher/checkout-voucher-production.js` | Promo thật `/cart?action=check_promo`, huỷ mã `/reward/?act=delete_gift`, phone `register[phone]`, validate rồi POST | Dùng nguyên |

Số điện thoại: inline script trong trang khởi tạo intl-tel-input cho `#phone_register` với hidden `register[phone]`
(giống template cũ) — **không** dùng `control__telinputv25.js` (file đó gửi `redeem_detail[phone]` cho checkout food).
Form thành viên chỉ có `member[email|firstname|lastname]` như bản cũ. Không có `register[birthday]` (bản đang chạy không hiện).
Radio "For myself / Send as a gift" có `form="cvvNoSubmit"` nên không POST field thừa.
"Send as a gift" mở panel rộng `#cvvGiftPanel`: người nhận (3 input cũ) + thiết kế e-card (banner ảnh mẫu hoặc tự tải ảnh JPG/PNG/WebP ≤ 10MB,
layout Classic/Overlay/Split/Minimal, màu Auto lấy từ ảnh hoặc 4 màu The Shop) + xem trước **e-card** (vẽ giống email/parts/card-*.html)
+ link "Preview full email" mở popup iframe với email thật do `YQEmail.build()` ráp (`email-render.js`). Tự gợi ý
banner/layout/màu theo tên voucher (`data-tags`, `data-kind="occasion"` ưu tiên). Input mới: `card_add` (luôn = 1 khi tặng — e-card luôn có), `card_banner`,
`card_banner_file`, `card_layout`, `card_colour`, `card_colour_hex`, `card_line_hex` (form multipart).
Thiệp dạng **Luxe Ticket v2** (đặc tả: `email/DESIGN-TICKET.md`): lời chúc trên giấy kem + vé voucher ngang khung vàng (tên, hạn dùng, mã, QR).
Mô tả dài + điều khoản đầy đủ nằm ở `voucher/gift.html`; email dùng biến mới `%outlet_name%` `%voucher_summary%` `%outlet_phone%` `%terms_url%` `%order_ref%`.
JS dùng chung: `assets/js/modules/voucher/checkout-voucher-gift.js`. Chi tiết: `.claude/production-templates.md`. Ở chế độ "For myself", JS xoá 3 ô người nhận trước khi gửi.
`[DEMO]`: promo tra `window.__demoPromoCodes` thay cho `/cart?action=check_promo`; submit bị chặn để hiện `#cv2Done`.

### Email voucher + e-card (`email/`)

Email gửi người nhận gộp **e-card** và **Voucher Details** (giữ biến của email cũ). Viết cho email client:
chỉ `<table>` + style inline, không `<style>`/media query (trình soạn email của CMS hay xoá), không flex/grid/gradient/
biến CSS/SVG/video. Rộng tối đa 640px, tự co trên điện thoại. Xem thử: `email/preview.html` (chạy qua http) — có chế độ giả lập Gmail web (xoá `style` có `url()`) và Outlook Windows (không ảnh nền).

| File | Vai trò |
|---|---|
| `email/voucher-gift.html` | Khung email: logo, `%gift_card%`, Voucher Details, nút "View your gift online", About the voucher, footer |
| `email/parts/card-classic.html` | Banner trên, chữ dưới |
| `email/parts/card-overlay.html` | Ảnh làm nền, khung chữ màu đè dưới. `url()` chỉ nằm ở ô ảnh nền (Gmail web xoá cả `style` có `url()`), bố cục ở bảng lồng; thêm thuộc tính `background` + VML cho Outlook Windows. Không có ảnh nền → còn nền màu |
| `email/parts/card-split.html` | Ảnh trái 40%, chữ phải 60% (giữ 2 cột cả trên điện thoại) |
| `email/parts/card-minimal.html` | Không ảnh, chữ giữa |
| `email/parts/card-none.html` | Không có thiệp: banner chung + `%gift_message%` như email cũ |

Backend: chọn file `card-<card_layout>` (hoặc `card-none`), thay biến, chèn vào `%gift_card%`, rồi thay biến của khung.

| Biến | Nguồn |
|---|---|
| `%redeem_date%` `%product_name%` `%redeem_expiry%` `%voucher%` `%qr_code%` `%product_description%` `%gift_message%` | Có sẵn (email cũ). `%gift_message%` = `note_receive`, escape + xuống dòng → `<br>` |
| `%gift_card%` | HTML khối thiệp đã thay biến |
| `%recipient_name%` · `%sender_name%` | `name_receive` · tên người mua |
| `%card_bg%` | `card_colour_hex` (đã đủ tương phản cho chữ trắng) |
| `%card_banner%` | URL tuyệt đối của ảnh banner (`card_banner` mẫu hoặc `card_banner_file`) — chỉ ảnh, không video |
| `%card_banner_overlay%` | Chỉ cho layout overlay: URL ảnh banner **đã cắt sẵn đúng 546×420px** (thuộc tính `background` không co giãn ảnh, Gmail web có thể bỏ `background-size`) |
| `%card_banner_split%` | Chỉ cho layout split: URL ảnh banner **đã cắt sẵn dọc 208×300px** (@2x 416×600) — split dạng "hybrid": rộng thì 2 cột, điện thoại tự xếp ảnh trên / chữ dưới |
| `%gift_url%` | Link trang mở quà `/gift/<token>` (`voucher/gift.html`) |
| `%preheader%` | Dòng xem trước hộp thư, vd "James sent you a gift from The Shop" |

### Admin rule giao nhận (`admin/delivery-rules.html`)

Trang admin cấu hình 4 hình thức nhận hàng, mỗi hình thức có danh sách category riêng, cho **hotel 267**. Đầu ra đối chiếu với
`backend-templates/select_payment_food.html` và `backend-templates/appv6_dev_demo.js`: block `window.__*` và biến PHP (tab *Developer*). Giờ và lead mẫu cho ra đúng giá trị block ở `checkout-v2.html`, chỉ khác
nhãn khung giờ: `2:00 PM to 4:00 PM` thay cho `14:00 PM to 16:00 PM`. Hotel Van và Room Service để tắt sẵn.

Dựng cùng cách với `checkout-v2.html` và dùng lại component của `checkout-v2.css` (`.sec--payment`, `.pay--part`, `.form-control`, `.in-receiving`, `.slide--page`).

Ô giờ và ô ngày dùng popup riêng trong trang (`#yqDrTimePop`, `#yqDrDatePop`), không cần thư viện. Ô giờ giữ `HH:MM`. Ô ngày (`data-yq-date`) hiện `dd/mm/yyyy` nhưng config vẫn lưu `yyyy-mm-dd`; PHP in `value` theo định dạng nào trong hai định dạng này cũng được, JS tự đổi khi tải trang.

| File | Vai trò | Lên production |
|---|---|---|
| `admin/delivery-rules.html` | HTML tĩnh + giá trị mẫu, PHP in từ `@delivery_rules`. Dòng lặp có khuôn `<template id="yqDrTpl…">` | Đổi giá trị mẫu thành biến PHP, bỏ script demo |
| `assets/css/parts/delivery-rules.css` | Phần riêng của admin, tiền tố `.yq-drule`. Cần nạp sau `checkout-v2.css` + `status.css` | Dùng nguyên |
| `assets/js/modules/delivery-rules.js` | Đọc/ghi form, validate, Preview, sinh config. Không có store demo thì form POST thật | Dùng nguyên |
| `assets/js/modules/delivery-rules-demo.js` | **Chỉ dùng cho demo**: lưu localStorage `yq_delivery_rules_v3` | Không deploy |
| `backend-templates/delivery_rules.php` | Đọc / lưu `delivery_rules.json`, trả về biến cho template | Dùng nguyên |

**Khi deploy `admin/delivery-rules.html`:**
1. Chặn đăng nhập + quyền admin ở server (trang có `noindex` nhưng không tự bảo vệ).
2. Xoá dòng `delivery-rules-demo.js` và nút `#yqDrReset` (`[DEMO]` trong HTML).
3. In giá trị từ `delivery_rules.json` vào markup (`@foreach` có ghi trong comment), `@categories` vào `#yqDrCats`, nhật ký vào `#yqDrLog`, thông báo `@status` vào `.yq-status-zone`.
4. Xử lý POST: `action=save_delivery_rules`, validate lại ở server, gọi `deliveryRulesSave($duongDanFileJson, $_POST['delivery_rules'])`, ghi nhật ký. Đặt file JSON ngoài thư mục web.

```js
{
  pickup:   { enabled, label, note, pausedUntil, open:'10:00', close:'19:00', prepHours, maxDays,
              mon_on, mon_open, mon_close, mon_prep, …, sun_prep,   // trống = dùng giờ / lead chuẩn
              slotMode:'hour'|'fixed', slots:[{start,end}], minOrder, rules:[…],
              closed:[{from,to,mode:'closed'|'hours',open,close,prep,reason}],
              locations:[{name,on,plate}], arrivalTip },
  hotelvan: { /* chung */, replaceLala, slots:[{start,end,seats}], postal:'22, 23', flatFee, freeOver },
  lalamove: { /* chung */, vehicles:'both'|'car', freeOver, outOfAreaMsg },
  roomservice: { /* chung, không có slots */, lastOrderMins, verify:'room_surname'|'room', payment:['room_charge','online'], fee, serviceCharge },
  products: { hotelId, legacyRules:[{ name, on, cats, products, minQty, legacy:['flagCatXmax',…] }] }
}
// mọi phương thức: catRules:[{ name, cats:'2638', products, minQty, offered, lead:''|'1'|'2'|'5'|'7'|'24'|'48'|'72'|'custom', leadCustom, from, to }]
// rules[i] = { name, on, match:'all'|'any', conds:[{field,op,value}], action:'hide'|'free'|'fee'|'surcharge', value }
// Chạy từ trên xuống, rule đầu tiên khớp thắng. Field: subtotal, items, category, postal, guest. Value cách nhau dấu phẩy = OR.
```

**Ánh xạ sang biến checkout:**

| Rule | Biến |
|---|---|
| `pickup.open/close/prepHours` | `__pickupOpen*`, `__pickupClose*`, `__pickupPreparingtime*` |
| `lalamove.open/close/prepHours` | `__lalamoveOpen*`, `__lalamoveClose*`, `__lalamovePreparingtime*` |
| `slots` | `__arrayMapTimeSlotPickup/Lalamove`: `key` = giờ bắt đầu, nên khung giờ phải tròn giờ |
| `closed` với `mode:'closed'` | `__useDisableDatesPickup/Lalamove`: bung thành từng ngày |
| `lalamove.freeOver` | `__minimumPriceForDeli` |
| `lalamove.vehicles` | `both` -> `__lalamoveCustomDeliveryType = true`; `car` -> **bỏ dòng này** vì JS kiểm bằng `typeof` |
| `hotelvan.replaceLala` | `__replaceLalaToHotelVan`. Bật thì tab Delivery chạy van trên bộ `__lalamove*`, nên giờ, khung giờ, ngày nghỉ và `__minimumPriceForDeli` lấy từ rule van; thêm `__fixedFeeBelowLowestPrice` |

Khung giờ `<option>` ở checkout do PHP in, nên backend in từ cùng rule này (không lấy từ block JS).

**Thứ tự giờ của 1 ngày:** ngày đặc biệt > rule theo thứ > giờ chuẩn. Ngày đặc biệt `mode:'hours'` mở được cả thứ đang tắt.

**Category theo từng phương thức:** mỗi phương thức có danh sách `catRules` riêng (hiện đang là **dữ liệu mẫu**, team admin nhập lại). Mỗi dòng:
có bán với phương thức này không, lead time, ngày bán, và tuỳ chọn product / số lượng. Category không có trong danh sách thì dùng rule chuẩn.

**File config:** trang trượt *Developer* tải xuống / nhập `delivery_rules.json`. File mẫu `backend-templates/delivery_rules.sample.json`. `backend-templates/delivery_rules.php` đọc file này, thay cho các khối `if` hardcode:

```php
require_once 'delivery_rules.php';
$drConfig = deliveryRulesLoad($duongDanFileJson);
$drFlags = deliveryRulesDefaults();                  // mọi hotel, trước vòng lặp giỏ
$isDrHotel = $drConfig && $hotel_id == $drConfig['products']['hotelId'];
if ($isDrHotel) extract(deliveryRulesProperty($drConfig));   // $pickup_rule, $lalamove_rule, $dataDatelockJson

// trong vòng lặp dòng hàng:
if ($isDrHotel) $drFlags = deliveryRulesItemFlags($drConfig, $productEachInfoCart['cat_id'], $productIDCart, $quantityCart, $drFlags);

extract($drFlags);                                   // sau vòng lặp
```

| Rule theo phương thức | Biến PHP | Input template | Đọc ở |
|---|---|---|---|
| Không bán category | `$flagHidePickup` / `$flagHideLalamove` | `#input__disablePickup` / `#input__disableLalamove` | Inline cuối template: bỏ tab đó |
| Lead time (giờ) | `$flagLeadHoursPickup` / `Lalamove` | `#category__leadHoursPickup` / `Lalamove` | `appv6`: từ 24h -> `specialDays*`; dưới 24h -> lấy lớn hơn so với lead chuẩn |
| Ngày bán | `$flagMinDate*`, `$flagMaxDate*` | `#category__minDate*`, `#category__maxDate*` | `appv6`, ưu tiên hơn `#category__specialMinDate` / `MaxDate` |

Giỏ nhiều món: lead dài nhất, ngày bắt đầu muộn nhất, ngày kết thúc sớm nhất, method bị ẩn thì ẩn. Input trống thì `appv6` chạy theo flag cũ (`$flagCatSpecial24h`…), nên hotel chưa dùng config không đổi.
Van thay Lalamove thì rule van đi vào nhóm biến Lalamove. Hotel Van riêng và Room Service mới lưu trong config, chưa có biến riêng.

**Biến property:**

| Rule | Biến PHP | Vào template ở |
|---|---|---|
| `pickup.open/close/prepHours` | `$pickup_rule['open_time' / 'close_time' / 'preparing_time']` | `__pickupOpenHour`… (phút đang cứng `= 0`, nên chỉ nhận giờ tròn) |
| `lalamove.*` (hoặc van khi thay Lalamove) | `$lalamove_rule[…]` | `__lalamoveOpenHour`… |
| `closed` với `mode:'closed'` | `$dataDatelockJson` = `data.pick_up/delivery.{status,date}` | `__useDisableDates*` lúc tải trang. Khi khách chọn ngày hoặc đổi tháng, `appv6` cộng thêm ngày từ `POST /cart/?date_lock=true` |
| `roomservice.*` | `__inroomSwitch`, `__inroomOpen*`, `__inroomClose*`, `__inroomPreparingtime*`, `__useTimeSlotByHourForInroom` | `appv6` có sẵn luồng này (`data-recei=4`), template còn thiếu `#in__room`, `.in--room`, `.inroom__number` |

**Advanced > Backend flags** giữ các flag cũ không thuộc lead / ngày / ẩn method: `flagCatXmax`, `flagFoods`, `flagBeverages`, `flagCartMoreQuanity2`… Không có lựa chọn `flagCatMinDate = 1` / `flagCatMaxDate = 1`: `new Date("1")` ra năm 2001 nên Lalamove hết ngày chọn.

*Preview* mô phỏng theo `appv6`: lead dưới 24h chỉ xét khi chọn hôm nay; từ 24h đẩy ngày sớm nhất, thêm 1 ngày nếu đã qua giờ đóng (pickup: giờ đóng trừ 60 phút), và khung giờ phải sau `now + N*24h`.

**Chưa có hiệu lực ở checkout:** giờ riêng theo thứ, ngày đặc biệt có giờ riêng, số ngày đặt trước, min order, điểm nhận, vùng và số đơn mỗi chuyến của van, rule điều kiện, category riêng của Hotel Van và Room Service.

### Giỏ hàng mẫu

`cart.html` và `checkout.html` render từ `localStorage`, nên máy chưa từng thêm sản phẩm
sẽ thấy trang trống. `YQ.demoCart` trong `data.js` nạp sẵn vài dòng hàng cho **lần truy
cập đầu tiên**:

```js
YQ.demoCart = [
  { id: 'signature-chocolate-cake', optionId: 'medium',  qty: 1 },
  { id: 'grand-pralines',           optionId: '24',      qty: 2 },
  { id: 'the-grand-hamper',         optionId: 'classic', qty: 1 },
  { exp: 'spa-retreat', optionId: 'gold-ecard', qty: 1, addonLabel: 'Classic Gold eCard', addonFee: 0 }
];
```

- Chỉ tham chiếu theo `id` (`YQ.products`) hoặc `exp` (`YQ.experiences`) — không chép
  tên/giá, nên sửa giá một chỗ là đủ.
- Người dùng tự xoá giỏ thì **không** nạp lại (localStorage đã có key).
- Nạp lại thủ công: mở `cart.html?demo=1`, hoặc gọi `YQ.cart.seed(true)` trong console.
- Lên production: đặt `YQ.demoCart = []` là tắt hẳn.

### Tài khoản & menu member

Popup đăng nhập, popup member (dropdown) và panel "My Functions" đều nằm trong
`assets/js/modules/account.js` (+ `assets/css/parts/account.css`). Bấm icon người ở header:

- **Chưa đăng nhập** → popup "Connect Via" (Log in / Register).
- **Đã đăng nhập, desktop (≥ 992px)** → avatar (chữ cái đầu) thả xuống **popup dropdown**
  neo ngay dưới avatar: lời chào + email + link Edit, danh sách chức năng, nút Logout.
  Mục trùng trang đang mở được tô vàng. Đóng khi bấm ra ngoài, Esc, Tab ra khỏi popup,
  header thu gọn lúc cuộn, hoặc khi rê chuột mở mega menu / tìm kiếm.
- **Đã đăng nhập, mobile** → nút Account nằm trong menu offcanvas nên không có chỗ neo
  dropdown; mở panel "My Functions" trượt từ phải, cùng danh sách chức năng.

**Popup dropdown là HTML tĩnh**: khối `#yqAcctPop` nằm ngay sau `#yqAccountBtn` trong
khối HEADER mỗi trang (`.yq-header__tools--end` có thêm class `yq-acct-anchor`). Mục trùng
trang đang mở đánh dấu sẵn bằng `.is-current` + `aria-current="page"` (chỉ 4 trang
`member/`); trang trong `member/` dùng đường dẫn `../`. JS chỉ điền avatar/tên/email lúc mở
(`#yqAcctAvatar`, `#yqAcctName`, `#yqAcctMail`) và bật/tắt. Đổi menu dropdown thì sửa khối
này ở **mọi** trang.

**Popup đăng nhập cũng là HTML tĩnh**: khối `<!-- AUTH POPUP -->` … `<!-- /AUTH POPUP -->`
(`#yqAuthModal`, Bootstrap modal) nằm **trong header**, ngay sau `#yqAccountBtn` — giống
production, nơi template `portal_login` in cả nút avatar lẫn modal vào chỗ đó. Vì
`.yq-header__shell` có `backdrop-filter` và header là stacking context riêng, `account.css`
có một đoạn CSS riêng cho trường hợp này: trong lúc modal mở thì tắt filter/transform, nâng
header lên trên, và để modal tự vẽ lớp nền mờ. Khối gồm nút social, 2 tab và
3 form Log in / Register / quên mật khẩu. JS chỉ chuyển pane, kiểm tra form, hiện/ẩn mật
khẩu. Nút social là link thường `<a class="yq-auth__soc" href="#">` (không có JS):
production thay `href="#"` bằng link OAuth của từng mạng. Thêm/bớt nút thì sửa khối này
ở **mọi** trang (icon SVG lấy từ `YQ.brandIcon` trong `data.js`).

Menu của panel "My Functions" (`MENU`) có sẵn mặc định ngay đầu `account.js`. Muốn đổi
mà không sửa module thì khai báo `YQ.memberMenu` trong `data.js` — có thì module dùng thay
cho mặc định:

```js
YQ.memberMenu = [
  { key:'profile', label:'My profile', icon:'user',   href:'member/profile.html' }, // sang trang thật
  { key:'wallet',  label:'My wallet',  icon:'wallet', view:'wallet' },  // pane con trong panel
  { key:'logout',  label:'Logout',     icon:'logout', action:'logout' }
];
```

Có `href` thì mục đó điều hướng như link bình thường và `view` bị bỏ qua. Trong dropdown
HTML, mục có `data-yq-view` sẽ đóng dropdown và mở panel đúng pane đó (dropdown quá nhỏ để
chứa form); nút Logout ở chân popup dùng `data-yq-do="logout"`.

Mở từ chỗ khác: `YQ.account.login()`, `.register()`, `.popup()` (dropdown),
`.member()` / `.member('wallet')` (panel), `.close()` đóng tất cả.

### Lịch sử đơn hàng

`orders.html` (controller `YQ.initOrders` trong `pages.js`) đọc `YQ.orders` ở `data.js`:

```js
YQ.orders = [
  { id:'354646799', date:'2026-08-21', status:'completed', items:[
    { id:'signature-chocolate-cake', optionId:'medium', qty:1 }
  ]}
];
```

- `status`: `'completed'` → tab **Completed orders**, nút **ReOrder**;
  `'pending'` → tab **Pending payment**, chip "Awaiting payment" + nút **Pay now**.
- `date` là ISO `YYYY-MM-DD`, hiển thị thành `21-August-2026`.
- Dòng hàng chỉ giữ `id` + `optionId`, tên/giá/ảnh lấy từ `YQ.products` — id không còn
  trong catalogue thì dòng đó tự bỏ qua, không vỡ trang.
- Mỗi tab tự mở sẵn đơn mới nhất; các đơn còn lại thu gọn thành `1x Tên … giá`.
- Vào thẳng một tab: `orders.html?tab=pending`.
- ReOrder gắn `data-yq-add` nên dùng lại nguyên hiệu ứng của `cart-anim.js`
  (ảnh bay vào giỏ, nút "Added", cart drawer).
- Mã tiền tệ ở dòng Total lấy từ `YQ.config.currencyCode`.

### Hồ sơ thành viên

Hai luồng riêng, giống production cũ (`/member/profile` và `/member/changeprofile`):

| Trang | Demo (dữ liệu mẫu) | Production (partial) | Template cũ |
|---|---|---|---|
| Xem | `member/profile.html` | `member/profile-production.html` | `old/member_profile.html` |
| Sửa | `member/changeprofile.html` | `member/changeprofile-production.html` | `old/member_changeprofile.html` |

- CSS riêng: `assets/css/parts/member-profile.css` (tiền tố `.yq-pf`); khung chung `.yq-prof` vẫn ở `style.css`.
- JS dùng chung demo + production: `assets/js/modules/member/profile.js` (viết an toàn cho engine template:
  không ký hiệu đô la, không cặp ngoặc nhọn cùng dòng). JS không dựng HTML.
  - Trang xem (`#profView`): tính `#profInitials`, `#profPct`, `#profBar`, `#profHint` từ DOM.
    Ô trống backend in **rỗng** (`<span class="yq-prof__value"></span>`, không khoảng trắng) — CSS tự hiện "Not provided".
  - Trang sửa (`#pfForm`): ô bắt buộc = nhãn có `*` (backend in qua `star_error`) hoặc `data-required`
    (First/Last name); kiểm tra email; lỗi server qua `data-error` (= `sign`) trên `.changeprofile__page__container`
    tô đỏ ô tương ứng; select chưa chọn thì lấy theo `hd_nationality` / `hd_country`; chống bấm Save 2 lần.
  - Bản demo (`YQ.initProfile` trong `pages.js`) nghe sự kiện `yqpf:valid` để chặn POST, toast rồi quay về `profile.html`.
- Form sửa giữ nguyên toàn bộ `name` cũ: `token`, `old_email`, `profile[...]`, `hd_nationality`, `hd_country`,
  `birthday_date|month|year`. `id="phone"` chỉ còn ở ô mobile (template cũ trùng id ở 4 ô).
- Hàng thêm `profile_extra_single` (markup cũ `.profile-single`) nằm ở nhóm "More details" — rỗng thì nhóm tự ẩn.
  `summary_point`, `html_wallet_card` in vào `.yq-pf__extra` (rỗng thì ẩn).
- Link **Edit** trong popup member trỏ tới `member/changeprofile.html` (production `/member/changeprofile`).
- `YQ.demoProfile` trong `data.js` không dùng cho 2 trang này; chỉ nạp vào `YQ.profile` cho `password.html`
  và `invite.html`.

### Đổi mật khẩu

`member/password.html` (controller `YQ.initPassword`). Bốn điều kiện nằm ngay đầu
controller trong mảng `RULES` — sửa/thêm một dòng là cả checklist lẫn thanh sức mạnh
(4 mức: Weak → Fair → Good → Strong) tự đổi theo.

Chặn: thiếu mật khẩu hiện tại, chưa đủ 4 điều kiện, trùng mật khẩu cũ, nhập lại không
khớp. Lưu xong ghi `passwordChangedAt` vào `YQ.profile` để thẻ trái hiện "Last changed".

### Mời bạn bè

`member/invite.html` (controller `YQ.initInvite`) đọc `YQ.referral` trong `data.js`:

```js
YQ.referral = {
  reward: 20,                       // ưu đãi cho cả hai bên
  landing: 'index.html',            // link mời trỏ tới đâu
  codePrefix: 'GH-',                // mã = codePrefix + 6 số cuối của memberNo
  message: 'I shop for gifts at Grand Hyatt Singapore…',
  channels: [
    { id:'facebook', label:'Facebook', kind:'share',
      url:'https://www.facebook.com/sharer/sharer.php?u={u}' },
    { id:'line', label:'LINE', kind:'share',
      url:'https://social-plugins.line.me/lineit/share?url={u}&text={t}' },
    { id:'email', label:'Email', kind:'mail', icon:'mail' }
  ]
};
```

- `kind`: `share` (mở popup chia sẻ, `{u}` = link mời, `{t}` = lời nhắn) | `mail`
  (mở app email) | `copy` (chép clipboard).
- Thêm WhatsApp/X chỉ cần thêm một dòng vào `channels`; có logo khi `id` nằm trong
  `YQ.brandIcon`, không thì rơi về `YQ.icon(icon)`.
- Link mời là URL tuyệt đối kèm `?ref=<mã>`, mã bám theo `memberNo` nên mỗi người một mã.
- Danh sách đã mời lưu ở `localStorage` (`yq_invites_v1`), tự bỏ email trùng.

**Khu member** — 4 trang trong `member/` có `<html data-member-area>`. Vào đó khi chưa đăng
nhập thì demo tự đăng nhập bằng hồ sơ mẫu (`YQ.profile`) để avatar header mở menu user;
Logout ở khu member thì chuyển về `index.html`. Production: server chặn ở cổng và in sẵn
trạng thái đăng nhập vào header.

> **Log in submit thật lên server.** Form `#yqLoginForm` (`method="post"`, chưa có
> `action` nên gửi về URL hiện tại — backend gắn `action` nếu cần) gửi 3 trường `email`,
> `password`, `remember`. JS chỉ chặn submit khi email không có `@` hoặc mật khẩu trống,
> không còn giả lập đăng nhập. Chạy local bằng `python3 -m http.server` thì POST sẽ báo
> lỗi 501 — bình thường, vì không có backend.
>
> **Form Register** (`#yqRegForm`) có sẵn mẫu đủ loại input để copy: text, password,
> `select` (Title — không bắt buộc; Country* — option đầu `value=""` để bắt chọn),
> `radio` (Gender*), `date` (Date of birth), nhóm `checkbox` (Interests, `name="interests[]"`)
> và checkbox bắt buộc (Terms*). `name` các ô: `email`, `password`, `password_confirm`,
> `first_name`, `last_name`, `title`, `gender`, `dob`, `country`, `interests[]`, `promo`,
> `terms`. Radio/checkbox dùng chung class `.yq-auth__check`, nhóm xếp ngang bằng
> `.yq-auth__opts`. JS validate các ô có dấu `*`.
>
> Register **vẫn là demo**: localStorage (`yq_user_v1`) chỉ giữ email, tên và tuỳ chọn
> nhận khuyến mãi, mật khẩu không lưu ở đâu cả. Phần `6. Chỗ nối API` trong `account.js`
> là hàm `apiRegister`, thay bằng lệnh gọi server thật.

**Logo** — lockup dựng bằng HTML/CSS (`<a class="yq-logo">…</a>`), viết thẳng ở 3 chỗ trong
mỗi trang: header, menu mobile (`.yq-logo--sm`) và footer (`.yq-logo--light .yq-logo--footer`).
Luôn sắc nét ở mọi kích thước và đổi màu chỉ bằng 1 dòng CSS:

```css
:root{
  --yq-brand-logo: #171613; /* màu chữ GRAND | HYATT */
  --yq-brand-sub: #58575B;   /* xám chữ SINGAPORE */
}
```

Khi có file logo chính thức: thay phần ruột của `<a class="yq-logo">` bằng `<img>` ở cả 3 chỗ
(bản đảo màu cho footer nền tối).

**Ảnh** — 29 ảnh trong `assets/img/`, đặt tên theo nhóm: `hero-*`, `banner-*`, `p-*` (product),
`e-*` (experience), `o-*` (occasion). Đổi ảnh = thay file cùng tên, hoặc sửa field `img`:

```js
{ id:'signature-chocolate-cake', img:'assets/img/shop/cake-chocolate-gold.jpg', ... }
```

Sản phẩm chưa có `img` sẽ tự rơi về placeholder gradient (`.ph-1` … `.ph-8`) — template
không bao giờ vỡ layout vì thiếu ảnh.

Gallery trang chi tiết (`product.html`) là **HTML tĩnh** — backend đổ ảnh thẳng vào
`#pdpMain` (ảnh chính), `#pdpLabels` (ribbon / tag % giảm) và `#pdpThumbs` (mỗi thumb một
`<button class="yq-pdp__thumb">`, thumb đầu mang `is-active`). JS chỉ xử lý bấm thumb:
chép `<img>` (hoặc placeholder) của thumb lên khung chính.

```html
<button class="yq-pdp__thumb" type="button">
  <span class="yq-media"><img src="assets/img/cake-2.jpg" alt="..." loading="lazy" decoding="async"></span>
</button>
```

Hero và ảnh editorial nằm trực tiếp trong `index.html`:

```html
<div class="yq-media"><img src="assets/img/hero-lounge.jpg" alt="..."></div>
```

**Phí ship / thuế** — `YQ.config` cuối `data.js`:

```js
YQ.config = { shipping: 15, freeShippingThreshold: 300, taxRate: 0.09, physicalCardFee: 5 };
```

---

## Ghi chú kỹ thuật

- Bootstrap 5.3.3, jQuery 3.7.1 và Google Fonts load qua CDN → cần internet ở lần chạy đầu.
- Nav desktop giữ 1 hàng, nhãn dài tự ngắt 2 dòng đúng như thiết kế; dưới 992px chuyển sang offcanvas.
- Filter chips cuộn ngang trên mobile.
- Đây là template frontend: chưa nối API, chưa có cổng thanh toán thật.

## Bản quyền ảnh & logo

- Ảnh trong `assets/img/` lấy từ [Unsplash](https://unsplash.com) (Unsplash License —
  miễn phí, dùng được cho mục đích thương mại, không bắt buộc ghi nguồn). Đây là **ảnh
  minh hoạ tạm** — khi lên production nên thay bằng ảnh chụp thật của khách sạn.
- Icon social trong popup đăng nhập (`YQ.brandIcon` ở `data.js`) dùng path của
  [Font Awesome Free](https://fontawesome.com/license/free) (brands, CC BY 4.0). Tên và
  biểu tượng Facebook / Twitter / LinkedIn / Google / Microsoft là nhãn hiệu của chủ sở hữu,
  ở đây chỉ dùng để chỉ nhà cung cấp đăng nhập.
- Logo hiện là bản **dựng lại bằng HTML/CSS** cho gần giống bản gốc, không phải file
  chính thức từ brand kit. Màu `--yq-brand` là ước lượng theo mắt. Hãy thay bằng asset
  chính thức (xem mục Logo ở trên) trước khi bàn giao.
