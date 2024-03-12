jQuery(function (e) {
    if (
        ((e.fn.unveil = function (t, a) {
            var i,
                o = e(window),
                s = t || 0,
                n = window.devicePixelRatio > 1 ? "data-src-retina" : "data-src",
                l = this;
            function r() {
                var t = l.filter(function () {
                    var t = e(this);
                    if (!t.is(":hidden")) {
                        var a = o.scrollTop(),
                            i = a + o.height(),
                            n = t.offset().top;
                        return n + t.height() >= a - s && n <= i + s;
                    }
                });
                (i = t.trigger("unveil")), (l = l.not(i));
            }
            return (
                this.one("unveil", function () {
                    var t = this.getAttribute("data-type");
                    if (null != t && "video" == t) {
                        var i = e(this).find("source");
                        (o = i.attr("data-src")) && (i.attr("src", o), e(this).load(), (e(this).autoplay = !0), "function" == typeof a && a.call(this));
                    } else {
                        var o;
                        (o = (o = this.getAttribute(n)) || this.getAttribute("data-src")) && (this.setAttribute("src", o), "function" == typeof a && a.call(this));
                    }
                }),
                o.on("scroll.unveil resize.unveil lookup.unveil", r),
                r(),
                this
            );
        }),
        (e.fn.corePopup = function (t) {
            var a = { mediaType: "image", source: "href" };
            this.each(function () {
                t && e.extend(a, t);
                var i = this;
                new (function () {
                    (this.loaded = !1),
                        (this.naturalWidth = 0),
                        (this.naturalHeight = 0),
                        (this.init = function () {
                            this.popup(), this.openMedia(e(i).attr(a.source));
                            var t = this;
                            e(document).on("click", ".core-popup-overlay, [action-close-popup]", function (e) {
                                e.target === this && (e.preventDefault(), t.close());
                            }),
                                e(document).on("keyup", function (e) {
                                    27 == e.keyCode && (e.preventDefault(), t.close());
                                }),
                                e(window).on("resize", function () {
                                    if ("image" == a.mediaType) {
                                        var i = t.resize();
                                        e(".core-popup").css({ width: i.width, height: i.height });
                                    }
                                });
                        }),
                        (this.popup = function () {
                            e("body").addClass("core-popup-open"),
                                e("body").append('<div class="core-popup-overlay"></div>'),
                                e("body").append(
                                    '<div class="core-popup"><div class="core-popup-content"><div class="p-4"><span class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></span></div></div><button type="button" class="btn-close btn-close-white close-core-popup d-none" aria-label="Close" action-close-popup></button></div>'
                                );
                        }),
                        (this.resize = function () {
                            var t = e(window).width() - 80,
                                a = e(window).height() - 80,
                                i = 0,
                                o = this.naturalWidth,
                                s = this.naturalHeight;
                            return o > t && ((s *= i = t / o), (o *= i)), s > a && ((o *= i = a / s), (s *= i)), { width: o, height: s };
                        }),
                        (this.openMedia = function (t) {
                            var i = this;
                            if ("video" == a.mediaType) {
                                var o = t.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/),
                                    s = o && 11 === o[2].length ? o[2] : null;
                                e(".core-popup").addClass("core-popup-video"),
                                    e(".core-popup-content").html(
                                        '<div class="embed-responsive embed-responsive-16by9"><iframe id="core-video-iframe" src="https://www.youtube.com/embed/' +
                                            s +
                                            '?autoplay=1&rel=0&showinfo=0&enablejsapi=1" frameborder="0" allowfullscreen allow="autoplay"></iframe></div>'
                                    ),
                                    e(".close-core-popup").removeClass("d-none");
                            } else
                                var n = e("<img />")
                                    .attr("src", t)
                                    .on("load", function () {
                                        if (this.complete || void 0 !== this.naturalWidth || this.naturalWidth > 0) {
                                            (i.naturalWidth = this.naturalWidth), (i.naturalHeight = this.naturalHeight);
                                            var t = i.resize();
                                            e(".core-popup").animate({ width: t.width, height: t.height }, 300, function () {
                                                e(".core-popup-content").html('<img src="' + n[0].src + '">'), e(".close-core-popup").removeClass("d-none");
                                            });
                                        }
                                    });
                        }),
                        (this.close = function () {
                            e("body").removeClass("core-popup-open").addClass("core-popup-closing"),
                                setTimeout(function () {
                                    e("body").removeClass("core-popup-closing"), e(".core-popup, .core-popup-overlay").remove();
                                }, 200);
                        });
                })().init();
            });
        }),
        e(".secondary-header:not(.non-sticky)").length)
    ) {
        var t = e("#site-header").outerHeight();
        null != e("[hello-bar]") && (t += e("[hello-bar]").outerHeight());
        var a = e(".secondary-header"),
            i = e(".secondary-header-placeholder"),
            o = a.outerHeight();
        i.css("height", o),
            e(window).on("scroll", function () {
                e(window).scrollTop() > t ? (i.removeClass("d-none"), a.addClass("is-sticky")) : (i.addClass("d-none"), a.removeClass("is-sticky"));
            });
    }
    if (
        (e(document).on("click", ".secondary-menu-content-toggler", function (t) {
            t.preventDefault(), e(".secondary-header").toggleClass("is-active"), e(".secondary-menu-mobile").slideToggle();
        }),
        e("[copy-to-clipboard]").on("click", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.data("target");
            let o = document.createElement("textarea");
            (o.value = e(i).text()), document.body.appendChild(o), o.select();
            try {
                document.execCommand("copy");
            } catch (e) {
                console.err(e);
            }
            o.remove(),
                e(i).addClass("mark"),
                a.addClass("animated coreBounceIn"),
                a.find(".tooltip-container").text("Copied"),
                setTimeout(() => {
                    a.removeClass("animated coreBounceIn"), a.find(".tooltip-container").text("Click to copy"), e(i).removeClass("mark");
                }, 3e3);
        }),
        e("[data-video-load-inview]").unveil(200, function () {
            e(this).on("loadeddata", function () {
                e(this).closest(".qubely-block-inview-video").removeClass("is-loading");
            });
        }),
        e("#site-footer").length &&
            e(window).on("scroll", function () {
                !(function (t, a = 0) {
                    var i = e(window).scrollTop(),
                        o = i + e(window).height(),
                        s = e(t).offset().top;
                    return s + e(t).height() - parseInt(a) <= o && s >= i;
                })("#site-footer", 200)
                    ? e("#site-footer").removeClass("footer-visible")
                    : e("#site-footer").addClass("footer-visible");
            }),
        e(document).mouseup((t) => {
            var a = e(".dropdown-wrapper");
            a.is(t.target) || 0 !== a.has(t.target).length || (a.removeClass("dropdown-open"), a.find("[action-toggle-dropdown]").removeClass("dropdown-handle-active"));
        }),
        e(document).on("click", "[action-toggle-dropdown]", function (t) {
            t.preventDefault();
            var a = e(this),
                i = e("[action-toggle-dropdown]").not(this);
            null != i && i.closest(".dropdown-wrapper").hasClass("dropdown-open") && (i.removeClass("dropdown-handle-active"), i.closest(".dropdown-wrapper").removeClass("dropdown-open")),
                a.closest(".dropdown-wrapper").hasClass("dropdown-open")
                    ? a.closest(".dropdown-wrapper").removeClass("dropdown-open").addClass("dropdown-close")
                    : a.closest(".dropdown-wrapper").removeClass("dropdown-close").addClass("dropdown-open"),
                a.toggleClass("dropdown-handle-active");
        }),
        e(document).on("click", "[action-toggle]", function (t) {
            t.preventDefault(), e(e(this).data("hide")).addClass("d-none"), e(e(this).data("show")).removeClass("d-none"), e(e(this).data("show")).find("input").length && e(e(this).data("show")).find("input").first().focus();
        }),
        e(document).on("click", "[action-toggle-button]", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.siblings();
            e(this).hasClass("active") ||
                (i.removeClass("active"),
                a.addClass("active"),
                e(i.data("target")).hide(),
                e(a.data("target")).each(function (t) {
                    e(this)
                        .addClass("is-animating coreFadeInUp animation-wait-" + t)
                        .show();
                }));
        }),
        e(document).on("click", "[toggle-switcher-action]", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.parent().find(".toggle-switcher-label"),
                o = a.parent().find(".toggle-switcher-button");
            if (a.hasClass("toggle-switcher-button"))
                i.first().hasClass("active") ? (a.addClass("active"), i.first().removeClass("active"), i.last().addClass("active")) : (a.removeClass("active"), i.first().addClass("active"), i.last().removeClass("active"));
            else {
                if (a.hasClass("active")) return;
                2 == a.index() ? (o.addClass("active"), i.first().removeClass("active"), i.last().addClass("active")) : (o.removeClass("active"), i.last().removeClass("active"), i.first().addClass("active"));
            }
            var s = a.parent().find(".toggle-switcher-label.active").data("target");
            e(s).siblings().hide(), e(s).show();
        }),
        e(document).on("click", "[action-open-off-canvas]", function (t) {
            t.preventDefault(),
                e(this).addClass("active"),
                e("body").addClass("off-canvas-open"),
                e(".off-canvas-overlay").fadeIn(200),
                setTimeout(function () {
                    e("[action-close-off-canvas]").addClass("active");
                }, 200);
        }),
        e(document).on("click", "[action-close-off-canvas]", function (t) {
            t.preventDefault(),
                e(this).removeClass("active"),
                e("body").removeClass("off-canvas-open"),
                e(".off-canvas-overlay").fadeOut(200),
                setTimeout(function () {
                    e("[action-open-off-canvas]").removeClass("active");
                }, 200);
        }),
        e(document).on("click", ".menu-toggler", function (t) {
            t.preventDefault(), e(this).closest("li").toggleClass("active"), e(this).closest("li").find(">ul").slideToggle();
        }),
        e(document).on("click", "[action-toggle-slide]", function (t) {
            t.preventDefault(), e(this).closest("li").toggleClass("active"), e(this).closest("li").find(">ul").slideToggle();
        }),
        e(document).on("click", "[action-toggle-slide-o]", function (t) {
            t.preventDefault();
            var a = e(this);
            a.data("parent") ? a.closest(a.data("parent")).toggleClass("active") : e(this).toggleClass("active"), e(e(this).attr("data-target")).slideToggle();
        }),
        e(document).on("click", "[action-toggle-changelog]", function (t) {
            if ((t.preventDefault(), !e(this).hasClass("active"))) {
                var a = e(this).closest(".site-changelog-year");
                a.find(">li").removeClass("active"), a.find(">li>ul").slideUp(), e(this).parent().addClass("active").find(">ul").slideDown();
            }
        }),
        e(document).on("click", "[action-live-preview]", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.attr("href"),
                o = a.attr("data-preview-title");
            e(".live-preview-frame-overlay").remove(),
                e("body").addClass("live-preview-frame-loaded"),
                e(
                    '<div class="live-preview-frame-overlay"><h3>' +
                        o +
                        '</h3><div class="preview-frame-devices"><ul><li class="active preview-frame-device device-desktop" data-device="desktop"><i class="fas fa-laptop"></i></li><li class="preview-frame-device device-tablet" data-device="tablet"><i class="fas fa-tablet"></i></li><li class="preview-frame-device device-phone" data-device="phone"><i class="fas fa-mobile"></i></li></ul></div><div class="live-preview-frame"></div><span class="close-preview-iframe"><svg width="41" height="40" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M37.471 1.74L39.05.163a.558.558 0 01.788.789L38.26 2.529a.558.558 0 01-.788-.789zm-35.677.789L.217.952a.558.558 0 01.789-.789L2.583 1.74a.558.558 0 11-.789.789zm4.839 4.838L3.655 4.39a.558.558 0 11.789-.789L7.42 6.58a.558.558 0 01-.788.788zm4.838 4.839L8.494 9.228a.558.558 0 01.788-.788l2.978 2.977a.558.558 0 01-.789.789zm1.861 1.86l2.978 2.978a.557.557 0 10.789-.788l-2.978-2.978a.558.558 0 00-.789.789zm7.817 7.817l-1.122-1.122-1.122 1.122a.557.557 0 11-.788-.788l1.122-1.122-1.068-1.068a.558.558 0 01.788-.788l1.068 1.067 1.068-1.067a.558.558 0 01.788.788l-1.067 1.068 1.121 1.122a.558.558 0 01-.788.788zm1.86 1.861l2.978 2.978a.557.557 0 10.789-.789l-2.978-2.977a.558.558 0 00-.788.788zm7.817 7.816l-2.978-2.977a.558.558 0 01.789-.789l2.977 2.978a.558.558 0 01-.788.788zm1.86 1.861l2.978 2.978a.557.557 0 10.789-.789l-2.978-2.977a.558.558 0 00-.788.788zm4.84 4.839l1.576 1.577a.558.558 0 00.789-.789l-1.577-1.577a.557.557 0 10-.788.789zM35.61 3.601L32.633 6.58a.557.557 0 10.788.788L36.4 4.39a.558.558 0 00-.789-.789zM30.772 8.44l-2.978 2.977a.557.557 0 10.789.789l2.977-2.978a.558.558 0 00-.788-.788zm-7.816 7.816l2.977-2.978a.558.558 0 01.789.789l-2.978 2.977a.557.557 0 11-.788-.788zm-9.678 9.677l2.978-2.977a.558.558 0 01.788.788l-2.977 2.978a.557.557 0 11-.789-.789zm-1.86 1.861L8.44 30.772a.558.558 0 00.788.788l2.978-2.977a.558.558 0 00-.789-.789zM3.6 35.61l2.978-2.977a.558.558 0 01.788.788L4.39 36.4a.557.557 0 11-.789-.789zM.163 39.048l1.578-1.577a.558.558 0 01.788.789L.952 39.837a.558.558 0 11-.789-.789z" fill="#091E42"/></svg></span></div>'
                ).appendTo(e("body")),
                e("<iframe>", { src: i, id: "live-preview-iframe", frameborder: 0, scrolling: "auto" }).appendTo(".live-preview-frame"),
                e("#live-preview-iframe").css({ height: e(window).height() - 100, width: e(window).width() - 120 });
        }),
        window.location.hash)
    ) {
        let t = window.location.hash;
        if (t.indexOf("block-") > -1) {
            e(t).find("[action-live-preview]").click();
        }
    }
    if (
        (e(document).on("click", ".preview-frame-device", function (t) {
            t.preventDefault(), e(".preview-frame-device").not(this).removeClass("active"), e(this).addClass("active");
            var a = e(this).attr("data-device");
            "tablet" == a
                ? e("#live-preview-iframe").css({ height: e(window).height() - 100, width: 768 })
                : "phone" == a
                ? e("#live-preview-iframe").css({ height: e(window).height() - 100, width: 360 })
                : e("#live-preview-iframe").css({ height: e(window).height() - 100, width: e(window).width() - 120 });
        }),
        e(window).on("resize", function () {
            e("#live-preview-iframe").css({ height: e(window).height() - 100, width: e(window).width() - 120 }), e(".preview-frame-device").removeClass("active"), e(".preview-frame-device.device-desktop").addClass("active");
        }),
        e(document).on("click", ".close-preview-iframe", function (t) {
            t.preventDefault(), e("body").removeClass("live-preview-frame-loaded"), e(".live-preview-frame-overlay").remove();
        }),
        e(".sliders").length && new Splide(".sliders .splide", { type: "loop", autoWidth: !0, autoHeight: !0, focus: "center", pagination: !1 }).mount(),
        e(".themeum-testimonial-sliders").length && new Splide(".themeum-testimonial-sliders .splide", { type: "loop", autoWidth: !0, autoHeight: !0, focus: "center", pagination: !1 }).mount(),
        e(".themeum-testimonial-sliders-2").length &&
            new Splide(".themeum-testimonial-sliders-2 .splide", {
                type: "loop",
                perPage: 5,
                arrows: !1,
                autoplay: !0,
                breakpoints: { 1600: { perPage: 4 }, 1366: { perPage: 3 }, 991: { perPage: 2 }, 767: { perPage: 1, pagination: !1 } },
            }).mount(),
        e(".themeum-blog-carousel").length)
    ) {
        var s = new Splide(".themeum-blog-carousel .splide", { type: "loop", autoWidth: !0, autoHeight: !0, arrows: !1, focus: "center" }).mount();
        e(".themeum-blog-carousel-next").on("click", function () {
            const e = s.index === s.length - 1 ? 0 : s.index + 1;
            s.go(e);
        }),
            e(".themeum-blog-carousel-prev").on("click", function () {
                const e = 0 === s.index ? s.length - 1 : s.index - 1;
                s.go(e);
            });
    }
    const n = e(".single-post-content").find("h1, h2, h3, h4, h5, h6");
    function l() {
        n.each(function () {
            var t = e(this);
            !(function (e) {
                "function" == typeof jQuery && e instanceof jQuery && (e = e[0]);
                var t = e.getBoundingClientRect();
                return t.top >= 0 && t.left >= 0 && t.bottom <= (window.innerHeight || document.documentElement.clientHeight) && t.right <= (window.innerWidth || document.documentElement.clientWidth);
            })(t[0])
                ? t.removeClass("is-visible-heading")
                : t.addClass("is-visible-heading");
        }),
            e(".is-visible-heading[id]").each(function () {
                return (
                    e("#toc li").removeClass("active"),
                    e('#toc li a[href="#' + e(this).attr("id") + '"]')
                        .closest("li")
                        .addClass("active"),
                    !1
                );
            });
    }
    e(window).on("scroll", l),
        l(),
        e("#toc li a").on("click", function (t) {
            if ("" !== this.hash) {
                t.preventDefault();
                var a = this.hash;
                e("html, body").animate({ scrollTop: e(a).offset().top }, 500, function () {
                    window.location.hash = a;
                });
            }
        }),
        e(document).on("click", "[data-scroll-to-hash]", function (t) {
            t.preventDefault();
            var a = e(this).attr("href");
            e("html, body").animate({ scrollTop: e(a).offset().top }, 300);
        }),
        e("form.appsumo-register").on("submit", function (t) {
            t.preventDefault();
            const a = e(this);
            e.ajax({
                type: "POST",
                url: ajax_object.url,
                data: a.serialize() + "&action=appsumo_register",
                beforeSend: function () {
                    e(".appsumo-register-message").addClass("loading"), e(".appsumo-checkout-btn").attr("disabled", "disabled").html('<span class="fas fa-spinner fa-spin"></span>');
                },
                success: function (t) {
                    e(".appsumo-checkout-btn").html("Redeem Now"),
                        e(".appsumo-register-message")
                            .removeClass("loading error")
                            .addClass(t.success ? "success" : "error")
                            .html(t.message),
                        t.success
                            ? setTimeout(function () {
                                  window.location.href = t.redirect;
                              }, 2e3)
                            : e(".appsumo-checkout-btn").removeAttr("disabled");
                },
                error: function (e) {
                    console.log("An error occurred."), console.log(e);
                },
            });
        }),
        e(".appsumo-apply").on("click", function (t) {
            t.preventDefault();
            e(this);
            e.ajax({
                type: "POST",
                url: ajax_object.url,
                data: { coupon: e(".appsumo-coupon").val(), action: "appsumo_coupon" },
                beforeSend: function () {
                    e(".appsumo-apply").attr("disabled", "disabled").html('<span class="fas fa-spinner fa-spin"></span>');
                },
                success: function (t) {
                    e(".appsumo-apply").removeAttr("disabled").html("Apply"),
                        t.success
                            ? (e(".appsumo-coupon").val(null),
                              t.message &&
                                  t.coupon.length > 0 &&
                                  (e(".appsumo-coupon-status").addClass("d-none").html(""),
                                  e(".appsumo-coupon-message")
                                      .removeClass("error")
                                      .show()
                                      .html('You have redeemed <strong>"' + t.message + '"</strong> and used <strong>"' + t.coupon.join(", ") + '"</strong> AppSumo Codes.'),
                                  t.coupon.length >= 3 && e(".appsumo-coupon-wrapper").slideUp(300)))
                            : e(".appsumo-coupon-status").html(t.message).removeClass("d-none");
                },
                error: function (e) {
                    console.log("An error occurred 2."), console.log(e);
                },
            });
        }),
        e(document).ajaxComplete(function (t, a, i) {
            e(".wc_payment_method_names")
                .find(".checkout-radio")
                .each(function (t) {
                    "checked" == e(this).attr("checked") && e(this).closest(".wc_payment_method_name").addClass("active");
                });
        }),
        e(document).on("change", ".checkout-radio", function (t) {
            var a = e(this).data("name");
            e(".wc_payment_method_name").removeClass("active"),
                e(this).closest(".wc_payment_method_name").addClass("active"),
                e(".wc_payment_method_list").find(".wc_payment_method").hide(),
                e(".wc_payment_method_list")
                    .find(".payment_method_" + a)
                    .show();
        }),
        e("[newsletter-subscribe-form]").on("submit", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.find(".btn-newsletter-subscribe"),
                o = i.html(),
                s = a.parent().find(".newsletter-status"),
                n = { action: "subscribe_newsletter_ajax", email: e(this).find(".newsletter-email").val() };
            e.ajax({
                type: "POST",
                url: ajax_object.url,
                data: n,
                beforeSend: function () {
                    s.slideUp(200), i.html('<span class="spinner-border" role="status" aria-hidden="true"></span>');
                },
                success: function (t) {
                    var a = e.parseJSON(t);
                    i.html(o),
                        a.status ? s.slideDown(200).find(">div").removeClass("alert-warning").addClass("alert-primary").text(a.message) : s.slideDown(200).find(">div").removeClass("alert-primary").addClass("alert-warning").text(a.message);
                },
            });
        }),
        e(document).on("click", ".youtube-video-popup", function (t) {
            t.preventDefault(), e(this).corePopup({ mediaType: "video" });
        }),
        e(document).on("click", ".single-post-content img:not(.qubely-image-carousel-image)", function (t) {
            t.preventDefault(), e(this).corePopup({ mediaType: "image", source: "src" });
        }),
        e(document).on("submit", "[data-form-pricing]", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.find("[action-add-to-cart]"),
                o = i.text(),
                s = a.serialize();
            e.ajax({
                type: "POST",
                dataType: "json",
                url: ajax_object.url,
                data: s,
                beforeSend: function () {
                    i.attr("disabled", "disabled").html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>');
                },
                success: function (e) {
                    e.status ? (i.html('<span class="fas fa-check"></span>'), (document.location.href = e.checkout)) : (i.text(o), alert(e.message)), i.removeAttr("disabled");
                },
            });
        }),
        e(document).on("click", ".action-reveal-coupon", function (t) {
            t.preventDefault(), e(this).next(".woocommerce-form-coupon").toggle();
        }),
        e(".action-scroll-to-hash").on("click", function (t) {
            t.preventDefault();
            var a = e(this).attr("href");
            e("html, body").animate({ scrollTop: e(a).offset().top }, 500);
        }),
        e(".hero-screenshots-slider").length && new Splide(".hero-screenshots-slider .splide", { type: "loop", autoWidth: !0, focus: "center", lazyLoad: "nearby" }).mount(),
        e(document).on("click", ".qubely-coretabs-drawer-item", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.closest(".qubely-block-coretabs"),
                o = a.index();
            if (!a.hasClass("active")) {
                a.siblings().removeClass("active"),
                    a.addClass("active"),
                    i.hasClass("qubely-coretabs-vertical qubely-coretabs-accordion") && (a.siblings().find(".qubely-coretabs-drawer-text").slideUp(300), a.find(".qubely-coretabs-drawer-text").slideDown(300)),
                    i.find(".qubely-coretabs-content").children().removeClass("active").fadeOut(0),
                    i.find(".qubely-coretabs-content").find(".qubely-coretabs-item").eq(o).fadeIn();
                var s = i.find(".qubely-coretabs-content").find(".qubely-coretabs-item").eq(o).find("video");
                if (s.length) {
                    var n = e(s).find("source");
                    if (n.length) {
                        var l = n.attr("data-src");
                        l && (s[0].src = l);
                    }
                    (s.autoplay = !0), s.load();
                }
            }
        }),
        e(document).on("click", ".qubely-coretabs-vertical-nav-item", function (t) {
            t.preventDefault();
            var a = e(this),
                i = a.closest(".qubely-block-coretabs-vertical"),
                o = a.index();
            if (!a.hasClass("active")) {
                a.siblings().removeClass("active"),
                    a.addClass("active"),
                    i.find(".qubely-coretabs-vertical-content").children().removeClass("active").fadeOut(0),
                    i.find(".qubely-coretabs-vertical-content").find(".qubely-coretabs-vertical-item").eq(o).fadeIn();
                var s = i.find(".qubely-coretabs-vertical-content").find(".qubely-coretabs-vertical-item").eq(o).find("video");
                if (s.length) {
                    var n = e(s).find("source");
                    if (n.length) {
                        var l = n.attr("data-src");
                        l && (s[0].src = l);
                    }
                    (s.autoplay = !0), s.load();
                }
            }
        });
    var r = !0;
    e(document).on("click", ".featured-slider-nav-item", function (t) {
        t.preventDefault();
        var a = e(this),
            i = a.closest(".qubely-block-featured-slider"),
            o = a.index();
        if (!a.hasClass("active")) {
            (r = !1),
                clearInterval(d),
                a.siblings().removeClass("active"),
                a.addClass("active"),
                i.find(".featured-slider-slides").children().removeClass("active").fadeOut(0),
                i.find(".featured-slider-slides").find(".featured-slider-slide-item").eq(o).fadeIn();
            var s = i.find(".featured-slider-slides").find(".featured-slider-slide-item").eq(o).find("video");
            if (s.length) {
                var n = e(s).find("source");
                if (n.length) {
                    var l = n.attr("data-src");
                    l && (s[0].src = l);
                }
                (s.autoplay = !0), s.load();
            }
        }
    });
    var c = 1;
    r &&
        e(".qubely-block-featured-slider.featured-slider-autoplay")
            .find(".featured-slider-nav")
            .children()
            .eq(0)
            .find(".featured-slider-progress")
            .animate({ width: "100%" }, 5e3, function () {
                e(this).css("width", "0%");
            });
    var d = setInterval(function () {
        if (r) {
            var t = e(".featured-slider-nav-item").length,
                a = e(".qubely-block-featured-slider.featured-slider-autoplay"),
                i = a.find(".featured-slider-nav").children(),
                o = a.find(".featured-slider-slides").children();
            i.siblings().removeClass("active"),
                i.eq(c).addClass("active"),
                i
                    .eq(c)
                    .find(".featured-slider-progress")
                    .animate({ width: "100%" }, 5e3, function () {
                        i.find(".featured-slider-progress").css("width", "0%");
                    }),
                o.removeClass("active").fadeOut(0),
                o.eq(c).fadeIn();
            var s = o.eq(c).find("video");
            if (s.length) {
                var n = e(s).find("source");
                if (n.length) {
                    var l = n.attr("data-src");
                    l && (s[0].src = l);
                }
                (s.autoplay = !0), s.load();
            }
            c == t - 1 ? (c = 0) : (c += 1);
        }
    }, 5e3);
    if (
        (document.addEventListener("visibilitychange", function () {
            document.hidden && clearInterval(d);
        }),
        e(document).on("click", ".qubely-toggle-item-handler", function (t) {
            t.preventDefault();
            var a = e(this).parent(),
                i = a.siblings();
            a.hasClass("active")
                ? (a.removeClass("active"), a.find(".qubely-toggle-item-content").slideUp(300))
                : (i.removeClass("active"), a.addClass("active"), i.find(".qubely-toggle-item-content").slideUp(300), a.find(".qubely-toggle-item-content").slideDown(300));
        }),
        e(".qubely-block-image-carousel-alt").length && document.querySelectorAll(".qubely-block-image-carousel-alt").forEach((e) => new Splide(e, { type: "loop", lazyLoad: "nearby", pagination: !1 }).mount()),
        e(document).on("keyup", "[action-list-search]", function (t) {
            t.preventDefault();
            var a = e(this).val(),
                i = e(this).data("target");
            if (null === a || null !== a.match(/^ *$/)) return e(i).parent().removeClass("d-none"), void e("[empty-results]").addClass("d-none");
            var o = 0;
            e(i).each(function (t, i) {
                var s = e(this).parent();
                e(this).data("keywords").toLowerCase().indexOf(a) > -1 ? (s.removeClass("d-none"), o++) : s.addClass("d-none");
            }),
                o ? e("[empty-results]").addClass("d-none") : e("[empty-results]").removeClass("d-none");
        }),
        e(document).on("click", "[action-list-filter]", function (t) {
            t.preventDefault();
            var a = e(this);
            if (!a.closest("li").hasClass("active")) {
                var i = a.closest("ul").children(),
                    o = a.data("filter"),
                    s = a.data("target");
                i.removeClass("active"),
                    a.closest("li").addClass("active"),
                    "*" == o
                        ? e(s).parent().removeClass("d-none")
                        : e(s).each(function (t, a) {
                              e(this).data("groups").toLowerCase().indexOf(o) > -1 ? e(this).parent().removeClass("d-none") : e(this).parent().addClass("d-none");
                          });
            }
        }),
        e("#blog-single-body").length)
    ) {
        var u,
            p = e("#blog-single-body").height(),
            v = e(window).height();
        e(window).scroll(function () {
            (u = (u = (e(window).scrollTop() / (p - v)) * 100) >= 100 ? 100 : u), e(".blog-reading-progress > div").width(u + "%");
        });
    }
    e(document).on("click", "[action-allow-cookie]", function (t) {
        t.preventDefault(),
            (function (e, t, a) {
                var i = "";
                if (a) {
                    var o = new Date();
                    o.setTime(o.getTime() + 24 * a * 60 * 60 * 1e3), (i = "; expires=" + o.toUTCString());
                }
                document.cookie = e + "=" + (t || "") + i + "; path=/";
            })("themeum_cookie_status", "ok", 30),
            e(this).closest("#cookie-consent").fadeOut();
    }),
        e(window).load(function () {
            if (
                !(function (e) {
                    for (var t = e + "=", a = document.cookie.split(";"), i = 0; i < a.length; i++) {
                        for (var o = a[i]; " " == o.charAt(0); ) o = o.substring(1, o.length);
                        if (0 == o.indexOf(t)) return o.substring(t.length, o.length);
                    }
                    return null;
                })("themeum_cookie_status")
            ) {
                "<div>",
                    '<div class="cookie-consent-content p2">',
                    'This site uses cookies. By continuing to use this website, you agree to their use. For details, please check our <a href="https://www.themeum.com/privacy-policy" target="_blank">Privacy Policy</a>.',
                    "</div>",
                    '<div class="cookie-consent-action mt-3">',
                    '<a class="btn btn-outlined btn-sm" href="#" action-allow-cookie>I accept</a>',
                    "</div>",
                    "</div>",
                    "</div>",
                    e(
                        '<div id="cookie-consent" style="display: none;"><div><div class="cookie-consent-content p2">This site uses cookies. By continuing to use this website, you agree to their use. For details, please check our <a href="https://www.themeum.com/privacy-policy" target="_blank">Privacy Policy</a>.</div><div class="cookie-consent-action mt-3"><a class="btn btn-outlined btn-sm" href="#" action-allow-cookie>I accept</a></div></div></div>'
                    )
                        .fadeIn()
                        .appendTo("body");
            }
        }),
        e(".init-chat").click(function (e) {
            e.preventDefault(), Beacon("open");
        });
});
