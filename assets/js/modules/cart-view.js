/* ==========================================================================
   View cart (/cart/?action=view) — DÙNG LẠI LUỒNG CŨ của template cart
   An toàn cho template engine production: KHÔNG dùng ký tự đô-la, KHÔNG để cặp ngoặc nhọn
   mở/đóng trên cùng 1 dòng (engine xử lý cả 2 thứ này, kể cả trong comment / script inline).

   Luồng cũ (script cuối template cart, giữ nguyên):
     - form.form-cart POST về /cart/?action=view, nút ẩn button.btn-update name="action" value="update".
     - .btn--group--count .plus / .minus: đổi input.cart_quantity (name="cart[ID]") rồi bấm .btn-update
       -> server cập nhật giỏ và in lại trang. Minus dừng ở 1.
     - .cart_quantity đổi (gõ số) -> bấm .btn-update.
     - Xoá: link GET .action a[href="…/cart/?action=delete&id=ID"] (không cần JS).
     - Submit kiểm tra .email-receive-input (nếu có), .action-tog-receive bật / tắt .div-form-receive.
   Thêm so với bản cũ:
     - Gom các lần bấm +/- liên tiếp (chờ 450ms) rồi mới gửi 1 lần; khoá form khi đang gửi.
     - Mỗi món in 2 input cùng name cart[ID] (1 cái d-none) -> đổi cả 2 cho chắc.
     - Gắn data-product-id cho dòng (lấy từ link xoá).
   Demo HTML (không có #root): không có server -> chặn submit / link xoá, tính lại thành tiền trên trang.
   ========================================================================== */
jQuery(function () {
    var _form = jQuery('.form-cart');
    if (!_form.length) {
        return;
    }
    var isDemo = jQuery('#root').length == 0;
    var timer = null;
    var sending = false;

    /* ---------- Gửi cập nhật: y như bản cũ, bấm nút ẩn .btn-update ---------- */
    function submitUpdate() {
        if (sending) {
            return;
        }
        sending = true;
        _form.addClass('is-busy');
        _form.find('.btn-update').first().click();
    }

    function queueUpdate() {
        clearTimeout(timer);
        timer = setTimeout(submitUpdate, 450);
    }

    /* Đặt số lượng cho cả 2 input cùng name của 1 món */
    function setQty(_input, n) {
        var name = _input.attr('name');
        var _item = _input.closest('.viewcart--item');
        _item.find('input.cart_quantity').filter(function () {
            return jQuery(this).attr('name') === name;
        }).val(n);
        _item.find('.btn--group--count .minus').toggleClass('is-min', n <= 1);
    }

    function readQty(_input) {
        var n = parseInt(_input.val(), 10);
        return isNaN(n) ? 1 : n;
    }

    _form.on('click', '.btn--group--count .plus', function () {
        var _input = jQuery(this).closest('.btn--group--count').find('.cart_quantity');
        setQty(_input, readQty(_input) + 1);
        queueUpdate();
    });

    _form.on('click', '.btn--group--count .minus', function () {
        var _input = jQuery(this).closest('.btn--group--count').find('.cart_quantity');
        var n = readQty(_input) - 1;
        if (n > 0) {
            setQty(_input, n);
            queueUpdate();
        }
    });

    _form.on('change', '.cart_quantity', function () {
        var _input = jQuery(this);
        var n = readQty(_input);
        if (n < 1) {
            n = 1;
        }
        setQty(_input, n);
        queueUpdate();
    });

    /* Enter trong ô số lượng: gửi luôn bằng action=update (không để trình duyệt chọn nút khác) */
    _form.on('keydown', '.cart_quantity', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            jQuery(this).trigger('change');
        }
    });

    /* Xoá món: link GET cũ — chỉ làm mờ dòng cho biết đang xử lý */
    _form.on('click', '.viewcart--item .action a', function (e) {
        var _item = jQuery(this).closest('.viewcart--item');
        if (isDemo) {
            e.preventDefault();
            demoRemove(_item);
            return;
        }
        _item.addClass('is-removing');
    });

    /* Giữ 2 handler phụ của template cũ */
    jQuery(document).on('click', '.action-tog-receive', function () {
        jQuery('.div-form-receive').toggle('slow');
    });

    _form.on('submit', function (e) {
        var mail = jQuery('.email-receive-input').val();
        var filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+[a-zA-Z0-9][a-zA-Z0-9]+(?![\s\S])/;
        if (mail && !filter.test(mail)) {
            alert('Please enter a valid email Recipient');
            e.preventDefault();
            sending = false;
            _form.removeClass('is-busy');
            return;
        }
        if (isDemo) {
            e.preventDefault();
            demoRecalc();
            sending = false;
            _form.removeClass('is-busy');
        }
    });

    /* Người dùng quay lại trang bằng nút Back (bfcache) -> mở khoá form */
    jQuery(window).on('pageshow', function () {
        sending = false;
        _form.removeClass('is-busy');
        _form.find('.is-removing').removeClass('is-removing');
    });

    /* ---------- Chuẩn bị từng dòng ---------- */
    function productIdOf(_item) {
        var href = _item.find('.action a').first().attr('href') || '';
        var m = href.match(/[?&]id=([^&]+)/);
        if (m) {
            return m[1];
        }
        var name = _item.find('input.cart_quantity').first().attr('name') || '';
        m = name.match(/cart\[([^\]]+)\]/);
        return m ? m[1] : '';
    }

    function prepare() {
        _form.find('.viewcart--item').not('.item--attri').each(function () {
            var _item = jQuery(this);
            var pid = productIdOf(_item);
            _item.attr('data-product-id', pid);
            _item.find('.btn--group--count .minus').toggleClass('is-min', readQty(_item.find('.btn--group--count .cart_quantity')) <= 1);
        });
    }

    /* ---------- Demo: tính lại thành tiền + tổng nhóm ---------- */
    function money(n) {
        var parts = n.toFixed(2).split('.');
        var int = parts[0];
        var out = '';
        while (int.length > 3) {
            out = ',' + int.slice(-3) + out;
            int = int.slice(0, -3);
        }
        return int + out + '.' + parts[1] + ' SGD';
    }

    function num(text) {
        return parseFloat(String(text || '').replace(/[^0-9.]/g, '')) || 0;
    }

    function demoRecalc() {
        _form.find('.check--cart').each(function () {
            var _group = jQuery(this);
            var sum = 0;
            _group.find('.viewcart--item').not('.item--attri').each(function () {
                var _item = jQuery(this);
                var line = num(_item.find('.price').first().text()) * readQty(_item.find('.btn--group--count .cart_quantity'));
                _item.find('.amount').first().text(money(line));
                sum += line;
            });
            _group.find('.check--cart--total strong').text(money(sum));
            if (!_group.find('.viewcart--item').not('.item--attri').length) {
                _group.closest('.container').remove();
            }
        });
        if (window.YQ && YQ.toast) {
            YQ.toast('Cart updated');
        }
    }

    function demoRemove(_item) {
        /* Dòng option (item--attri) đi theo món phía trên */
        if (!_item.hasClass('item--attri')) {
            _item.nextUntil('.viewcart--item:not(.item--attri)').filter('.item--attri').remove();
        }
        _item.remove();
        demoRecalc();
    }

    prepare();
});
