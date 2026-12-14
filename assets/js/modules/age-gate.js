/* ==========================================================================
   Age gate — popup xác nhận tuổi cho danh mục rượu. Dùng chung demo + production.
   Mở khi CHƯA có cookie yq_age_ok và một trong hai điều kiện:
     1. trang có phần tử [data-age-restricted] (backend in trên trang chi tiết sản phẩm rượu), hoặc
     2. URL đang ở danh mục rượu: tham số cat / redeem_category nằm trong #yqAgeGate[data-age-cats] ("12,15").
   Yes  -> ghi cookie yq_age_ok=1 (data-remember-days, mặc định 30; 0 = hết khi đóng trình duyệt), đóng popup.
   No   -> chuyển sang bước "no" (giải thích + về shop), popup không đóng được.
   API: YQ.ageGate.open() / YQ.ageGate.isVerified().
   Viết an toàn với template engine: jQuery thay ký hiệu đô-la, ngoặc nhọn không cùng dòng.
   ========================================================================== */
jQuery(function () {
    var box = jQuery('#yqAgeGate');
    if (!box.length || !window.bootstrap) {
        return;
    }
    var COOKIE = 'yq_age_ok';
    var days = parseInt(box.attr('data-remember-days'), 10);
    if (isNaN(days)) {
        days = 30;
    }

    var isVerified = function () {
        return (' ' + document.cookie).indexOf(' ' + COOKIE + '=1') !== -1;
    };

    var remember = function () {
        var c = COOKIE + '=1; path=/; SameSite=Lax';
        if (days > 0) {
            c += '; max-age=' + (days * 86400);
        }
        document.cookie = c;
    };

    var isNeeded = function () {
        if (jQuery('[data-age-restricted]').length) {
            return true;
        }
        var cats = String(box.attr('data-age-cats') || '').split(',');
        var list = [];
        jQuery.each(cats, function (i, c) {
            c = jQuery.trim(c);
            if (c) {
                list.push(c);
            }
        });
        if (!list.length) {
            return false;
        }
        var params = new URLSearchParams(window.location.search);
        var cur = params.get('cat') || params.get('redeem_category') || '';
        return list.indexOf(cur) !== -1;
    };

    var modal = window.bootstrap.Modal.getOrCreateInstance(box.get(0), { backdrop: 'static', keyboard: false });

    var step = function (name) {
        box.find('[data-age-step]').each(function () {
            jQuery(this).prop('hidden', jQuery(this).attr('data-age-step') !== name);
        });
        var first = box.find('[data-age-step="' + name + '"]').find('[data-age-focus]').first();
        setTimeout(function () {
            first.trigger('focus');
        }, 50);
    };

    var open = function () {
        step('ask');
        modal.show();
    };

    box.on('shown.bs.modal', function () {
        box.find('[data-age-step]:not([hidden]) [data-age-focus]').first().trigger('focus');
    });
    box.on('click', '[data-age-yes]', function () {
        remember();
        modal.hide();
    });
    box.on('click', '[data-age-no]', function () {
        step('no');
    });
    box.on('click', '[data-age-retry]', function () {
        step('ask');
    });

    window.YQ = window.YQ || {};
    window.YQ.ageGate = { open: open, isVerified: isVerified };

    if (!isVerified() && isNeeded()) {
        open();
    }
});
