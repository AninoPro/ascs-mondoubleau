(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navMobile = document.querySelector(".nav-mobile");
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuPanels = document.querySelectorAll(".menu-panel");
  const menuListRoot = document.getElementById("menu-lists");

  /* Mobile nav */
  if (navToggle && navMobile) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navMobile.classList.toggle("is-open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMobile.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* Menu tabs */
  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      menuTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      menuPanels.forEach((panel) => {
        const active = panel.id === "panel-" + target;
        panel.classList.toggle("is-active", active);
        if (active) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    });
  });

  /* Render menu from data */
  function renderItem(item, simple) {
    const li = document.createElement("li");
    li.className = "menu-item" + (simple || !item.desc ? " menu-item--simple" : "");
    li.innerHTML =
      '<span class="menu-item__name">' +
      escapeHtml(item.name) +
      "</span>" +
      '<span class="menu-item__price">' +
      escapeHtml(item.price) +
      "</span>" +
      (item.desc
        ? '<p class="menu-item__desc">' + escapeHtml(item.desc) + "</p>"
        : "");
    return li;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function fillList(id, items, simple) {
    const ul = document.getElementById(id);
    if (!ul || !items) return;
    ul.innerHTML = "";
    items.forEach((item) => ul.appendChild(renderItem(item, simple)));
  }

  if (window.MENU_DATA && menuListRoot) {
    const d = window.MENU_DATA;
    fillList("list-entrees", d.entrees);
    fillList("list-plats", d.plats);
    fillList("list-pizzas", d.pizzas);
    fillList("list-desserts", d.desserts);
    fillList("list-boissons-froides", d.boissonsFroides, true);
    fillList("list-boissons-chaudes", d.boissonsChaudes, true);

    const menusUl = document.getElementById("list-menus");
    if (menusUl && d.menus) {
      menusUl.innerHTML = "";
      d.menus.forEach((item) => {
        const wrap = document.createElement("div");
        wrap.className = "menu-formula";
        const ul = document.createElement("ul");
        ul.className = "menu-list";
        ul.style.gridTemplateColumns = "1fr";
        ul.appendChild(renderItem(item));
        wrap.appendChild(ul);
        menusUl.appendChild(wrap);
      });
    }
  }

  /* Header shadow on scroll */
  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener(
      "scroll",
      () => {
        header.style.boxShadow =
          window.scrollY > 20 ? "0 4px 24px rgba(0,0,0,0.4)" : "none";
      },
      { passive: true }
    );
  }
})();
