/* ==========================================================================
   Contact — dùng chung bản demo (contact.html) và production (contact-production.html).
   Giữ luồng template cũ old/page_contact.html: form POST thẳng contact[email|name|subject|message] + token.
   JS chỉ thêm:
   - kiểm tra Email / Name / Message trước khi gửi (hợp lệ thì để POST, khoá nút chống bấm 2 lần)
   - bản đồ #gmap bằng GMaps (gmaps.js + Google Maps API do partial nạp): ưu tiên toạ độ
     input.lat / input.lng, không có thì geocode data-address. Không có GMaps (bản demo) thì bỏ qua.
   Viết an toàn với template engine: jQuery thay ký hiệu đô-la, ngoặc nhọn không cùng dòng.
   ========================================================================== */
jQuery(function () {
    var form = jQuery('#ctForm');
    var RE_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@][^\s@]+(?![\s\S])/;

    var showErr = function (field, msg) {
        var box = form.find('[data-err-for="' + field.attr('id') + '"]');
        field.toggleClass('is-invalid', !!msg);
        box.text(msg || '').toggleClass('is-on', !!msg);
    };

    var rules = [
        {
            el: jQuery('#email'),
            check: function (v) {
                if (!v) {
                    return 'Please enter your email address.';
                }
                return RE_MAIL.test(v) ? '' : 'Please enter a valid email address.';
            }
        },
        {
            el: jQuery('#full_name'),
            check: function (v) {
                return v ? '' : 'Please enter your name.';
            }
        },
        {
            el: jQuery('#message'),
            check: function (v) {
                return v ? '' : 'Please enter your message.';
            }
        }
    ];

    var run = function (rule) {
        var msg = rule.check(jQuery.trim(String(rule.el.val() || '')));
        showErr(rule.el, msg);
        return !msg;
    };

    if (form.length) {
        jQuery.each(rules, function (i, rule) {
            if (!rule.el.length) {
                return;
            }
            rule.el.on('blur', function () {
                if (jQuery.trim(String(rule.el.val() || ''))) {
                    run(rule);
                }
            });
            rule.el.on('input', function () {
                if (rule.el.hasClass('is-invalid')) {
                    run(rule);
                }
            });
        });

        form.on('submit', function (e) {
            if (form.hasClass('is-sending')) {
                e.preventDefault();
                return;
            }
            var firstBad = null;
            jQuery.each(rules, function (i, rule) {
                if (rule.el.length && !run(rule) && !firstBad) {
                    firstBad = rule.el;
                }
            });
            if (firstBad) {
                e.preventDefault();
                firstBad.trigger('focus');
                return;
            }
            /* demo chặn submit ở handler riêng (gắn sau) — chỉ khoá nút khi form thật sự đi */
            setTimeout(function () {
                if (!e.isDefaultPrevented()) {
                    form.addClass('is-sending');
                }
            }, 0);
        });
    }

    /* --- bản đồ --- */
    var mapEl = jQuery('#gmap');
    if (!mapEl.length || typeof window.GMaps !== 'function') {
        return;
    }
    var mapStyles = [
        { featureType: 'landscape', stylers: [{ saturation: -100 }, { lightness: 65 }, { visibility: 'on' }] },
        { featureType: 'poi', stylers: [{ saturation: -100 }, { lightness: 51 }, { visibility: 'simplified' }] },
        { featureType: 'road.highway', stylers: [{ saturation: -100 }, { visibility: 'simplified' }] },
        { featureType: 'road.arterial', stylers: [{ saturation: -100 }, { lightness: 30 }, { visibility: 'on' }] },
        { featureType: 'road.local', stylers: [{ saturation: -100 }, { lightness: 40 }, { visibility: 'on' }] },
        { featureType: 'transit', stylers: [{ saturation: -100 }, { visibility: 'simplified' }] },
        { featureType: 'administrative.province', stylers: [{ visibility: 'off' }] },
        { featureType: 'water', elementType: 'labels', stylers: [{ visibility: 'on' }, { lightness: -25 }, { saturation: -100 }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ hue: '#ffff00' }, { lightness: -25 }, { saturation: -97 }] }
    ];
    var icon = mapEl.data('icon') || '';
    var lat = jQuery.trim(String(jQuery('.lat').val() || ''));
    var lng = jQuery.trim(String(jQuery('.lng').val() || ''));

    var draw = function (la, ln, zoom, title) {
        mapEl.empty();
        var map = new window.GMaps({
            el: '#gmap',
            lat: la,
            lng: ln,
            zoom: zoom,
            scrollwheel: false,
            styles: mapStyles
        });
        map.addMarker({
            lat: la,
            lng: ln,
            title: title || '',
            icon: icon || undefined
        });
        return map;
    };

    if (lat && lng) {
        draw(lat, lng, 18, mapEl.data('pinTitle'));
        return;
    }
    var address = mapEl.data('address');
    if (!address || typeof window.GMaps.geocode !== 'function') {
        return;
    }
    window.GMaps.geocode({
        address: address,
        callback: function (results, status) {
            if (status !== 'OK' || !results || !results.length) {
                return;
            }
            var loc = results[0].geometry.location;
            var map = draw(loc.lat(), loc.lng(), 17, mapEl.data('name'));
            map.setCenter(loc.lat(), loc.lng());
        }
    });
});
