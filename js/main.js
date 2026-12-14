/* =========================================================
   PowerSpirit - Script principal
   ========================================================= */
'use strict';

(function () {
    // 1) Todos los enlaces que abren en otra pestaña llevan
    //    rel="noopener noreferrer" para que la página externa
    //    no pueda controlar esta pestaña (protección extra por si
    //    se añade un enlace nuevo y se olvida ponerlo en el HTML).
    document.querySelectorAll('a[target="_blank"]').forEach(function (enlace) {
        enlace.setAttribute('rel', 'noopener noreferrer');
    });

    // 2) Bloqueo de clic derecho y atajos de inspección.
    //    OJO: esto solo molesta al visitante común; no protege
    //    nada de verdad (cualquiera puede ver el código igual).
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
    });

    document.addEventListener('keydown', function (e) {
        var tecla = (e.key || '').toUpperCase();
        var bloqueada =
            tecla === 'F12' ||
            (e.ctrlKey && e.shiftKey && (tecla === 'I' || tecla === 'C' || tecla === 'J')) ||
            (e.ctrlKey && tecla === 'U');
        if (bloqueada) {
            e.preventDefault();
        }
    });
})();
