(function () {
  var STORAGE_KEY = "portfolioLang";

  var STRINGS = {
    en: {
      meta_title: "LIM SEUNG HOON — Full Stack Developer",
      logo: "LIM SEUNG HOON",
      hero_greet: "Hello, I'm Seung Hoon.",
      hero_title: "Full Stack Developer",
      hero_location: "Based in Seoul, South Korea.",
      btn_resume: "Résumé",
      btn_portfolio: "Portfolio",
      img_profile_alt: "Profile photo of LIM SEUNG HOON",
      about_lead:
        "For over ten years I worked in hospitality and multi-store operations—customer service, peak-time flow, and reporting. I improved workflows with spreadsheets and standards before turning that mindset toward building web services. In 2025 I completed a six-month, government-funded full-stack program at <strong>SolDesk</strong> in Seoul (Java, Spring Boot, Python, FastAPI, React, and more). I’m applying for junior full-stack roles and growing where backend and frontend meet.",
      timeline_1_text:
        "Coffee and retail operations at brands including <strong>Coffee Bean</strong>, <strong>Caffè Bene</strong>, <strong>Illuwa</strong>, <strong>Banaple F&amp;B</strong>, and <strong>Store in Story</strong>—from barista and store lead to HQ-style coordination and multi-store management. That path built collaboration, accountability, and the habit of fixing issues on the ground—now applied to development teamwork.",
      timeline_2_text:
        "<strong>Bachelor of Business Administration</strong>, Korea National Open University (four-year program, graduated). Studied while working full-time—building analysis, documentation, and organizational skills I still use when clarifying requirements and issues with teams.",
      timeline_3_text:
        "<strong>SolDesk</strong> “Java · Python · ChatGPT AI Developer” track (~6 months, May–Nov 2025): HTML/CSS/JS, Java &amp; Spring Boot, MySQL, Python &amp; FastAPI, React, and team projects. Capstone <strong>ITDA</strong>—a developer study/project matching platform (React, FastAPI, MySQL)—where I focused on JWT auth, social login (Google · Naver · Kakao), and account/session flows. <strong>Information Processing Engineer</strong> written exam passed (Sep 2025); Computer Skills Level 2.",
      work_lead:
        "Projects from the SolDesk bootcamp and my GitHub. Team work followed Git branching and code review; I dug into auth and API integration until issues were resolved end to end.",
      work_itda_date: "Sep — Oct 2025 · Team (4)",
      work_itda_excerpt:
        "Developer community for study and project matching. <strong>React (Vite)</strong>, <strong>FastAPI</strong>, <strong>MySQL</strong>. I owned authentication—JWT, OAuth2 social login, account/session handling, shared modals, and API error surfacing on the client.",
      work_first_date: "2025 · Personal",
      work_first_excerpt:
        "My first site repo after picking up web basics (<strong>TypeScript</strong>). Practice focused on layout, deployment flow, and a Git-first workflow.",
      work_carbon_date: "2026 · Personal (small scope)",
      work_carbon_excerpt:
        "A compact <strong>TypeScript</strong> exercise using PCF (Power Apps Component Framework). After passing document screening at <strong>Hana Loop Co., Ltd.</strong>, I received a take-home assignment during the interview process—completed as an individual, small-scope practice rather than a production rollout.",
      work_itda_alt: "ITDA — team capstone project",
      work_first_alt: "my-first-site — learning project",
      work_carbon_alt: "carbon-pcf-app — TypeScript PCF exercise",
      work_github_more: "View on GitHub →",
      contact_lead:
        "For hiring or collaboration, reach me by email or GitHub. Résumé and portfolio PDFs are available from the buttons at the top.",
      contact_img_alt: "Contact — workspace and collaboration",
      footer_prefix: "©",
      footer_suffix: " Seung Hoon Lim. All rights reserved.",
      lang_btn_next: "KOR",
      lang_aria_to_ko: "Switch to Korean",
      lang_aria_to_en: "Switch to English",
      nav_home: "HOME",
      nav_about: "ABOUT",
      nav_work: "WORK",
      nav_contact: "CONTACT",
      nav_aria: "Main navigation",
      nav_toggle_open: "Open menu",
      nav_toggle_close: "Close menu",
    },
    ko: {
      meta_title: "임성훈 — 풀스택 개발자",
      logo: "임성훈",
      hero_greet: "안녕하세요, 임성훈입니다.",
      hero_title: "풀스택 개발자",
      hero_location: "대한민국 서울에 거주합니다.",
      btn_resume: "이력서",
      btn_portfolio: "포트폴리오",
      img_profile_alt: "임성훈 프로필 사진",
      about_lead:
        "십여 년간 외식·매장 운영 분야에서 고객 응대, 다점포 운영, 보고 체계를 경험했습니다. 엑셀·표준 양식으로 업무를 개선해 온 습관을 이제는 웹 서비스를 만드는 일로 이어가고 있습니다. 2025년 서울 <strong>솔데스크</strong> 국비 6개월 과정(자바·스프링·파이썬·FastAPI·리액트 등)을 수료했으며, 신입 풀스택·웹 개발 직무로 지원 중입니다. 백엔드와 프론트가 맞닿는 지점을 꾸준히 익혀 나가겠습니다.",
      timeline_1_text:
        "커피 프랜차이즈와 매장 운영 — <strong>커피빈</strong>, <strong>카페베네</strong>, <strong>일루와</strong>, <strong>㈜바나플에프엔비</strong>, <strong>스토어인스토리</strong> 등. 바리스타·점장·본사 지원·다점포 관리까지 경험하며 협업과 책임감을 쌓았고, 현장에서의 개선 습관을 개발 협업에도 가져가고 있습니다.",
      timeline_2_text:
        "<strong>한국방송통신대학교 경영학과</strong> 졸업(4년제). 직장과 병행하며 경영·분석·문서화 역량을 다졌고, 지금은 요구사항·이슈 정리에 활용하고 있습니다.",
      timeline_3_text:
        "<strong>솔데스크</strong> 「자바·파이썬·챗GPT를 활용한 AI 개발자 양성 과정」(약 6개월, 2025.05 — 2025.11) 수료. HTML/CSS/JS, 자바·스프링 부트, MySQL, 파이썬·FastAPI, 리액트 등 팀 프로젝트. 졸업 작품 <strong>ITDA</strong>(개발자 스터디·프로젝트 매칭 플랫폼)에서 JWT·소셜 로그인(구글·네이버·카카오)·계정·세션 흐름을 담당했습니다. <strong>정보처리기사</strong> 필기 합격(2025.09), 컴퓨터활용능력 2급 보유.",
      work_lead:
        "솔데스크 수료 과정과 개인 GitHub 저장소의 프로젝트입니다. 팀 작업은 Git 브랜치 전략과 코드 리뷰로 맞췄고, 인증·API 연동 이슈를 끝까지 추적해 해결하는 데 집중했습니다.",
      work_itda_date: "2025.09 — 2025.10 · 팀(4인)",
      work_itda_excerpt:
        "스터디·프로젝트 모집과 협업을 돕는 개발자 커뮤니티 플랫폼. <strong>React(Vite)</strong>, <strong>FastAPI</strong>, <strong>MySQL</strong>. 회원·JWT·OAuth2 소셜 로그인, 계정·세션 관리, 공용 모달·API 오류 처리 등 인증·회원 도메인을 담당했습니다.",
      work_first_date: "2025 · 개인",
      work_first_excerpt:
        "웹 개발 입문 후 정리한 첫 번째 사이트 저장소(<strong>TypeScript</strong>). 레이아웃·배포 흐름과 Git 중심 작업 습관을 익힌 프로젝트입니다.",
      work_carbon_date: "2026 · 개인(소규모)",
      work_carbon_excerpt:
        "<strong>TypeScript</strong>로 구성한 PCF(Power Apps Component Framework) 소규모 개인 작업입니다. <strong>하나루프(주)</strong> 서류 전형 통과 후 과제 전형으로 받은 과제를 바탕으로 진행했으며, 채용 과정의 일환으로 받은 과제를 스스로 마무리한 학습·실습 성격의 프로젝트입니다.",
      work_itda_alt: "ITDA 팀 프로젝트",
      work_first_alt: "my-first-site 학습 프로젝트",
      work_carbon_alt: "carbon-pcf-app PCF 연습",
      work_github_more: "GitHub에서 보기 →",
      contact_lead:
        "채용·협업 문의는 아래 이메일 또는 GitHub으로 연락 주세요. 이력서·포트폴리오 PDF는 상단 버튼에서도 확인할 수 있습니다.",
      contact_img_alt: "연락 — 협업과 소통",
      footer_prefix: "©",
      footer_suffix: " 임성훈. 무단 전재를 금합니다.",
      lang_btn_next: "ENG",
      lang_aria_to_ko: "한국어로 전환",
      lang_aria_to_en: "영어로 전환",
      nav_home: "홈",
      nav_about: "소개",
      nav_work: "프로젝트",
      nav_contact: "연락",
      nav_aria: "주 메뉴",
      nav_toggle_open: "메뉴 열기",
      nav_toggle_close: "메뉴 닫기",
    },
  };

  function applyLanguage(lang) {
    var dict = STRINGS[lang];
    if (!dict) return;

    document.documentElement.lang = lang === "ko" ? "ko" : "en";
    document.body.classList.toggle("is-lang-en", lang === "en");
    document.body.classList.toggle("is-lang-ko", lang === "ko");

    if (dict.meta_title) {
      document.title = dict.meta_title;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    var yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    var btn = document.getElementById("lang-switch");
    if (btn) {
      btn.textContent = dict.lang_btn_next;
      btn.setAttribute("aria-label", lang === "en" ? dict.lang_aria_to_ko : dict.lang_aria_to_en);
    }

    var mainNav = document.getElementById("main-nav");
    if (mainNav && dict.nav_aria) {
      mainNav.setAttribute("aria-label", dict.nav_aria);
    }

    var headerEl = document.querySelector(".site-header");
    var navToggle = document.getElementById("nav-toggle");
    if (headerEl) {
      headerEl.classList.remove("is-open");
    }
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      if (dict.nav_toggle_open) {
        navToggle.setAttribute("aria-label", dict.nav_toggle_open);
      }
      document.body.style.overflow = "";
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function getStoredLang() {
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s === "ko" || s === "en") return s;
    } catch (e) {}
    return "en";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getStoredLang());

    var langBtn = document.getElementById("lang-switch");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        var next = document.documentElement.lang === "ko" ? "en" : "ko";
        applyLanguage(next);
      });
    }

    var header = document.querySelector(".site-header");
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");

    function navDict() {
      return STRINGS[document.documentElement.lang === "ko" ? "ko" : "en"];
    }

    function closeNavMenu() {
      if (!header || !toggle) return;
      header.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      var d = navDict();
      if (d.nav_toggle_open) toggle.setAttribute("aria-label", d.nav_toggle_open);
      document.body.style.overflow = "";
    }

    function openNavMenu() {
      if (!header || !toggle) return;
      header.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      var d = navDict();
      if (d.nav_toggle_close) toggle.setAttribute("aria-label", d.nav_toggle_close);
      document.body.style.overflow = "hidden";
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        if (header.classList.contains("is-open")) {
          closeNavMenu();
        } else {
          openNavMenu();
        }
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          if (window.matchMedia("(max-width: 768px)").matches) {
            closeNavMenu();
          }
        });
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
          closeNavMenu();
        }
      });
    }
  });
})();
