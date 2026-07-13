/*=========================================================
                XTRAGRAD AI
                SIDEBAR-TOGGLE.JS
        Mobile off-canvas sidebar behaviour
        (shared by all pages that use
        css/components/sidebar.css)
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.querySelector(".sidebar");
    const toggle = document.getElementById("sidebarToggle");
    const overlay = document.getElementById("sidebarOverlay");

    if (!sidebar || !toggle || !overlay) return;

    function openSidebar(){
        sidebar.classList.add("mobile-open");
        overlay.classList.add("active");
    }

    function closeSidebar(){
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("active");
    }

    toggle.addEventListener("click", () => {
        if (sidebar.classList.contains("mobile-open")){
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    overlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768){
            closeSidebar();
        }
    });

});
