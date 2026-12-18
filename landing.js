/* Deutsch wie die Deutschen — landing blocks for visitors who are not members.
   Layout skeleton follows the reference the owner pointed at: promise, one
   primary action, problem cards, how it works, the free stories, what you get,
   the price, how to pay, and questions. Every word here is written for this
   course; nothing is lifted from the reference. Members never see it. */
(function () {
    "use strict";

    var WA_URL = "https://wa.me/201040428475";
    var WA_PATH =
        "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
    var WA_SVG =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="' +
        WA_PATH +
        '"/></svg>';

    var TOP = [
        {
            kind: "cta",
        },
        {
            kind: "group",
            title: "لو حصل معاك ده قبل كده",
            intro: "لو جربت تحفظ كلمات ونسيتهم، أو فهمت القواعد وما قدرتش تتكلم، المشكلة مش فيك.",
            cards: [
                {
                    h: "بتحفظ كلمة وبتنساها بعد يومين",
                    p: "الكلمة اللي بتسمعها جوه قصة بتفضل معاك، لأنها جاية في موقف مش في لستة.",
                },
                {
                    h: "بتفهم القواعد وبعدين مش بتتكلم",
                    p: "هنا بتسمع الجملة صح، وتقولها بصوتك، فودنك ولسانك هما اللي بيتدربوا.",
                },
                {
                    h: "الكورسات غالية وعايزة ميزانية",
                    p: "كورس كامل من 40 قصة بتمن واحد، مش اشتراك شهري بيسحب منك كل شهر.",
                },
            ],
        },
        {
            kind: "steps",
            title: "الشغل في كل قصة تلات خطوات",
            steps: [
                { h: "اسمع", p: "القصة بصوت بطيء، وبعدين بالسرعة الطبيعية." },
                { h: "جاوب", p: "من 25 لـ28 سؤال بعد كل قصة، بتصحيح فوري وسبب لكل إجابة." },
                { h: "قول", p: "العبارات اللي في القصة، وسجّل نفسك واسمعه جنب الصوت الأصلي." },
            ],
        },
        {
            kind: "free",
            title: "جرّب من غير ما تسجّل",
            p: "أول 3 قصص مفتوحة لأي حد، بالصوت والأسئلة والكلمات. اسمعها كلها الأول، وبعدين قرر.",
            cta: "افتح القصة الأولى",
            href: "#/story-1",
        },
        {
            kind: "checklist",
            title: "اللي هتلاقيه جوه الكورس",
            items: [
                "40 قصة ألمانية من A1.1 لـA1.2",
                "صوت بطيء وصوت عادي لكل قصة",
                "من 25 لـ28 سؤال لكل قصة، بتصحيح فوري وسبب",
                "كلمات كل قصة بمعناها بالعربي",
                "عبارات تقولها بصوتك وتسجّل نفسك عليها",
                "ترتيب مقترح يمشي معاك قصة ورا قصة",
                "بيشتغل من متصفح الموبايل على طول",
            ],
        },
    ];

    var FAQ = [
        {
            q: "إزاي بدخل الكورس بعد ما أدفع؟",
            a: "بتعمل حساب على الموقع بإيميل وباسورد. بعد التسجيل بيظهر لك كود خاص بحسابك، تبعته لصاحب الكورس على واتساب ومعاه رقم التحويل من إنستاباي. هو بيضيف الكود، وبعدها تعمل تحديث للصفحة وتفتح الـ40 قصة كلها بالصوت والأسئلة. لو الدخول ما فتحش بعد ما بعت الكود، كلّمه على واتساب تاني بالكود ورقم التحويل.",
        },
        {
            q: "الكورس بيستهلك نت كتير؟",
            a: "الصوت بيتحمّل وقت ما تدوس تشغيل بس، وكل قصة صوتها قصير (نص دقيقة تقريبًا). الصفحة نفسها خفيفة وبتفتح على نت ضعيف.",
        },
        {
            q: "بيشتغل على الموبايل؟",
            a: "أيوه، من متصفح الموبايل عادي. الميكروفون بيتطلب إذنك بس لما تحب تسجّل صوتك في خطوة العبارات.",
        },
        {
            q: "أبدأ منين وأنا لسه في الأول؟",
            a: "من القصة الأولى. القصص مرتّبة بالمستوى، وكل قصة فيها كلمة جديدة واحدة بس، وفي صفحة «الترتيب» بتلاقي القصة الجاية عليك.",
        },
    ];

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
        });
    }

    function section(inner, extraClass) {
        var s = document.createElement("section");
        s.className = "kh-l " + (extraClass || "");
        s.setAttribute("dir", "rtl");
        s.innerHTML = inner;
        return s;
    }

    function buildTop() {
        var wrap = document.createElement("div");
        wrap.id = "kh-landing-top";
        wrap.className = "kh-landing";
        wrap.setAttribute("dir", "rtl");

        TOP.forEach(function (block) {
            if (block.kind === "cta") {
                wrap.appendChild(
                    section(
                        '<a class="kh-l-primary" href="#/story-1">' +
                            '<span>ابدأ أول 3 قصص مجاناً</span>' +
                            '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>' +
                            "</a>" +
                            '<p class="kh-l-under">مفيش تسجيل، مفيش دفع. اسمع الأول.</p>',
                        "kh-l-cta"
                    )
                );
                return;
            }
            if (block.kind === "group") {
                var cards = block.cards
                    .map(function (c) {
                        return (
                            '<div class="kh-l-card"><h3>' +
                            esc(c.h) +
                            "</h3><p>" +
                            esc(c.p) +
                            "</p></div>"
                        );
                    })
                    .join("");
                wrap.appendChild(
                    section(
                        '<p class="kh-l-eyebrow">المشكلة</p><h2 class="kh-l-h2">' +
                            esc(block.title) +
                            '</h2><p class="kh-l-lede">' +
                            esc(block.intro) +
                            '</p><div class="kh-l-stack">' +
                            cards +
                            "</div>"
                    )
                );
                return;
            }
            if (block.kind === "steps") {
                var steps = block.steps
                    .map(function (s, i) {
                        return (
                            '<li class="kh-l-step"><span class="kh-l-num">' +
                            (i + 1) +
                            "</span><h3>" +
                            esc(s.h) +
                            "</h3><p>" +
                            esc(s.p) +
                            "</p></li>"
                        );
                    })
                    .join("");
                wrap.appendChild(
                    section(
                        '<p class="kh-l-eyebrow">الطريقة</p><h2 class="kh-l-h2">' +
                            esc(block.title) +
                            '</h2><ol class="kh-l-steps">' +
                            steps +
                            "</ol>"
                    )
                );
                return;
            }
            if (block.kind === "free") {
                wrap.appendChild(
                    section(
                        '<div class="kh-l-free"><p class="kh-l-eyebrow">مجاناً</p><h2 class="kh-l-h2">' +
                            esc(block.title) +
                            '</h2><p class="kh-l-lede">' +
                            esc(block.p) +
                            '</p><a class="kh-l-secondary" href="' +
                            block.href +
                            '">' +
                            esc(block.cta) +
                            "</a></div>"
                    )
                );
                return;
            }
            if (block.kind === "checklist") {
                var items = block.items
                    .map(function (t) {
                        return '<li><span class="kh-l-tick" aria-hidden="true">✓</span>' + esc(t) + "</li>";
                    })
                    .join("");
                wrap.appendChild(
                    section(
                        '<p class="kh-l-eyebrow">المحتوى</p><h2 class="kh-l-h2">' +
                            esc(block.title) +
                            '</h2><ul class="kh-l-checks">' +
                            items +
                            "</ul>"
                    )
                );
            }
        });

        return wrap;
    }

    function buildSales() {
        var wrap = document.createElement("div");
        wrap.id = "kh-landing-sales";
        wrap.className = "kh-landing kh-landing-sales";
        wrap.setAttribute("dir", "rtl");

        var pay = section(
            '<p class="kh-l-eyebrow">الدفع</p><h2 class="kh-l-h2">الدفع بإنستاباي</h2>' +
                '<div class="kh-l-pay-card">' +
                '<span class="kh-l-pay-name">إنستاباي</span>' +
                '<span class="kh-l-pay-handle" dir="ltr">mhmd7710b@instapay</span>' +
                '<a class="kh-l-primary kh-l-pay-btn" href="https://ipn.eg/S/mhmd7710b/instapay/37QhGn" target="_blank" rel="noopener noreferrer">' +
                '<span>ادفع بـإنستاباي</span>' +
                '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>' +
                "</a>" +
                '<span class="kh-l-pay-num">الرقم المسجل: <bdi dir="ltr">01040428475</bdi></span>' +
                "</div>" +
                '<p class="kh-l-note">بعد ما تحوّل: اعمل حساب على الموقع، وبعد التسجيل هتلاقي كود ظاهر لك. ابعت الكود ده لصاحب الكورس على واتساب ومعاه رقم التحويل من إنستاباي، وهو بيضيف الكود لقائمة المشتركين. بعد كده اعمل تحديث للصفحة وهتلاقي الـ40 قصة مفتوحة. لو دفعت والكورس ما فتحش، ابعت له على واتساب تاني بالكود ورقم التحويل، وبعد ما يرد اعمل تحديث للصفحة.</p>',
            "kh-l-payment"
        );

        var faq = FAQ.map(function (item) {
            return (
                "<details class=\"kh-l-faq\"><summary>" +
                esc(item.q) +
                '<span class="kh-l-chev" aria-hidden="true"></span></summary><p>' +
                esc(item.a) +
                "</p></details>"
            );
        }).join("");

        var faqBlock = section(
            '<p class="kh-l-eyebrow">أسئلة</p><h2 class="kh-l-h2">قبل ما تبدأ</h2>' + faq,
            "kh-l-faqs"
        );

        wrap.appendChild(pay);
        wrap.appendChild(faqBlock);
        return wrap;
    }

    var mounted = false;

    function mount() {
        var card = document.querySelector(".file-card");
        if (!card) return false;
        var header = card.querySelector(".file-header");
        var nav = card.querySelector(".file-nav");
        if (!header || !nav) return false;

        if (!document.getElementById("kh-landing-top")) {
            var top = buildTop();
            nav.parentNode.insertBefore(top, nav);
        }

        var sales = document.getElementById("kh-landing-sales");
        if (!sales) {
            sales = buildSales();
            var groups = card.querySelectorAll(".file-group");
            var last = groups.length ? groups[groups.length - 1] : nav;
            last.parentNode.insertBefore(sales, last.nextSibling);
        }

        // take the price card out of the header and sit it at the top of the buy area
        var price = document.getElementById("kh-price");
        if (price && price.parentNode !== sales) {
            sales.insertBefore(price, sales.firstChild);
        }
        return true;
    }

    var busy = false;
    var pending = false;

    function onHome() {
        var h = location.hash || "";
        return h === "" || h === "#" || h === "#/" || h === "#/?";
    }

    function sync() {
        if (busy) return;
        pending = false;
        var isVisitor = !!document.getElementById("kh-price") && onHome();
        var top = document.getElementById("kh-landing-top");
        var sales = document.getElementById("kh-landing-sales");
        if (!isVisitor) {
            if (top && top.parentNode) top.parentNode.removeChild(top);
            if (sales && sales.parentNode) sales.parentNode.removeChild(sales);
            document.documentElement.classList.remove("kh-visitor");
            return;
        }
        document.documentElement.classList.add("kh-visitor");
        busy = true;
        try {
            mount();
        } finally {
            setTimeout(function () {
                busy = false;
            }, 0);
        }
    }

    function schedule() {
        if (pending) return;
        pending = true;
        setTimeout(sync, 120);
    }

    function start() {
        sync();
        window.addEventListener("hashchange", schedule);
        new MutationObserver(function (records) {
            if (busy) return;
            for (var i = 0; i < records.length; i++) {
                if (records[i].type === "childList") return schedule();
            }
        }).observe(document.getElementById("root") || document.body, {
            childList: true,
            subtree: true,
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
