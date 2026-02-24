"use strict";

/* ===================================================
   slick（そのまま）
   =================================================== */
!function ($) {
  $(function () {
    $(".ganban-studio-slide").slick({
      infinite: true,
      dots: false,
      arrows: true,
      autoplay: false,
      centerMode: true,
      centerPadding: "15%",
      responsive: [
        { breakpoint: 768, settings: { centerPadding: "20px" } }
      ]
    });

  });
}(jQuery);

/* ===================================================
   lp-flow（そのまま）
   =================================================== */
var _lpFlowThreshold = 100,
  _lpFlowScroll = function () {
    var y =
      (document.scrollingElement && document.scrollingElement.scrollTop) ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;

    var shouldShow = _lpFlowThreshold < y;
    var nodes = document.querySelectorAll(".lp-flow");

    if (nodes.length) {
      nodes.forEach(function (el) {
        el.classList.toggle("show", shouldShow);
      });
    }
  };

window.addEventListener("load", _lpFlowScroll, false);
window.addEventListener("scroll", _lpFlowScroll, { passive: true });

/* ===================================================
   DOMContentLoaded：追従CTA（統一ロジック）＋ FadeUp
   =================================================== */
document.addEventListener("DOMContentLoaded", function () {
  /* ===================================================
     追従CTA：FV抜けで表示 ＆ フッター手前で非表示（統一ロジック）
     ※HTML側のscroll制御スクリプトは削除前提
     =================================================== */
  const stickyNav = document.getElementById("sticky-footer-nav");
  const footer = document.querySelector("footer");
  const fv = document.querySelector(".fv");

  if (stickyNav) {
    let isAfterFv = false;
    let isFooterVisible = false;

    const updateSticky = () => {
      const shouldShow = isAfterFv && !isFooterVisible;
      stickyNav.classList.toggle("is-visible", shouldShow);
      stickyNav.classList.toggle("is-hidden", !shouldShow);
    };

    // FV監視：FVが画面外になったら「FV抜け」
    if (fv) {
      const fvObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isAfterFv = !entry.isIntersecting;
          });
          updateSticky();
        },
        { threshold: 0.01 }
      );
      fvObserver.observe(fv);
    } else {
      // FVが無い場合は常に「FV後」
      isAfterFv = true;
    }

    // フッター監視：フッターが見えたら隠す
    if (footer) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isFooterVisible = entry.isIntersecting;
          });
          updateSticky();
        },
        { threshold: 0.01 }
      );
      footerObserver.observe(footer);
    }

    // 初期反映（途中リロード対策）
    updateSticky();
  }

  /* ===================================================
     スクロールアニメーション（Fade Up）
     =================================================== */
  const animatedElements = document.querySelectorAll(".anm");
  if (animatedElements.length === 0) return;

  // 初期状態で既に画面内にある要素を即座に表示
  const checkInitialVisibility = () => {
    animatedElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const windowHeight =
        window.innerHeight || document.documentElement.clientHeight;

      // 要素が画面の90%以内にある場合は即座に表示
      if (rect.top < windowHeight * 0.9 && rect.bottom > 0) {
        element.classList.add("is-show");
      }
    });
  };

  checkInitialVisibility();

  // Intersection Observerのオプション
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.1,
  };

  // Intersection Observer（アニメ用）
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-show");
        // 一度表示されたら監視停止（パフォーマンス）
        animObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 監視開始（未表示のみ）
  animatedElements.forEach((element) => {
    if (!element.classList.contains("is-show")) {
      animObserver.observe(element);
    }
  });

  // リサイズ時にも再チェック
  window.addEventListener("resize", checkInitialVisibility);

  // 画像読み込み後などでも再チェック
  window.addEventListener("load", () => {
    checkInitialVisibility();
    animatedElements.forEach((element) => {
      if (!element.classList.contains("is-show")) {
        animObserver.observe(element);
      }
    });
  });

  /* ===================================================
     レッスンスケジュール：タブ切替 ＋ 画像タップでモーダル拡大
     =================================================== */
  const scheduleSection = document.querySelector(".schedule-section");
  if (scheduleSection) {
    const tabs = scheduleSection.querySelectorAll("[data-schedule-tab]");
    const panels = scheduleSection.querySelectorAll("[data-schedule-panel]");
    const modal = document.getElementById("schedule-image-modal");
    const modalImg = modal ? modal.querySelector(".schedule-modal-image") : null;
    const modalOverlay = modal ? modal.querySelector(".schedule-modal-overlay") : null;
    const modalClose = modal ? modal.querySelector(".schedule-modal-close") : null;

    tabs.forEach((tab) => {
      tab.addEventListener("click", function () {
        const value = this.getAttribute("data-schedule-tab");
        const activeTab = this;
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === activeTab);
          t.setAttribute("aria-selected", t === activeTab ? "true" : "false");
        });
        panels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.getAttribute("data-schedule-panel") === value);
        });
      });
    });

    if (modal && modalImg) {
      scheduleSection.querySelectorAll(".schedule-image").forEach((img) => {
        img.addEventListener("click", function () {
          modalImg.src = this.src;
          modalImg.alt = this.alt;
          modal.classList.add("is-open");
          modal.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
        });
      });

      function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }

      if (modalOverlay) modalOverlay.addEventListener("click", closeModal);
      if (modalClose) modalClose.addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
      });
    }
  }

  /* スタジオギャラリー：PCはpeek、SPは1枚ドン＋ドット */
  (function () {
    function initGallerySlider(panelEl) {
      if (!panelEl || typeof jQuery === "undefined") return;
      const $slider = jQuery(panelEl).find(".gallery-main.gallery-slider");
      if (!$slider.length) return;
      if ($slider.hasClass("slick-initialized")) {
        $slider.slick("unslick");
      }
      $slider.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        arrows: false,
        dots: true,
        adaptiveHeight: false,
        swipe: true,
        accessibility: true,
        centerMode: true,
        centerPadding: "12%",
        responsive: [
          {
            breakpoint: 768,
            settings: {
              centerMode: false,
              centerPadding: "0px"
            }
          }
        ]
      });
    }

    function refreshActiveGallery() {
      const activePanel = document.querySelector(".gallery-panel.is-active");
      initGallerySlider(activePanel);
    }

    const gallerySection = document.querySelector(".gallery-section");
    if (gallerySection) {
      refreshActiveGallery();

      const galleryTabs = gallerySection.querySelectorAll("[data-gallery-tab]");
      const galleryPanels = gallerySection.querySelectorAll("[data-gallery-panel]");
      galleryTabs.forEach((tab) => {
        tab.addEventListener("click", function () {
          const value = this.getAttribute("data-gallery-tab");
          const activeTab = this;
          galleryTabs.forEach((t) => {
            t.classList.toggle("is-active", t === activeTab);
            t.setAttribute("aria-selected", t === activeTab ? "true" : "false");
          });
          galleryPanels.forEach((panel) => {
            panel.classList.toggle("is-active", panel.getAttribute("data-gallery-panel") === value);
          });
          setTimeout(refreshActiveGallery, 0);
        });
      });
    }
  })();
});
