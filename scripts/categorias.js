document.addEventListener("DOMContentLoaded", () => {
    const btnCategorias = document.getElementById('btnCategorias');
    const megaMenu = document.getElementById('megaMenuCategorias');
    const cerrarMegaMenu = document.getElementById('cerrarMegaMenu');

    if (btnCategorias && megaMenu) {
        btnCategorias.addEventListener('click', (e) => {
            e.stopPropagation();
            megaMenu.classList.toggle('activo');
        });

        if (cerrarMegaMenu) {
            cerrarMegaMenu.addEventListener('click', () => {
                megaMenu.classList.remove('activo');
            });
        }

        window.addEventListener('click', (e) => {
            if (!megaMenu.contains(e.target) && e.target !== btnCategorias) {
                megaMenu.classList.remove('activo');
            }
        });
    }
});