1692

Mon Oct 04 2021 19:27:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  pageControl  ?

const pages = document.querySelectorAll("[data-page]");

function changePage(e) {
    pages.forEach(e => {
        e.style.display = "none"
    }), document.querySelector(`[data-page="${e}"]`).style.display = "block"
}

