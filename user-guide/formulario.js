// Envío del formulario «Informa de tu conector» de la guía (spec 037, research R7, contracts/formulario-y-medicion.md).
// Valida interaccion.js del sistema, que lanza `formulario:valido`; aquí se envía a Web3Forms y se pone data-estado
// (enviando, gracias, error) en el <form>, como en Servicios del hub. Sin JavaScript, el POST normal lleva los mismos
// campos y Web3Forms vuelve a user-guide.html#report-connector, como hoy.
(function () {
    'use strict';

    var form = document.getElementById('connector-form');
    if (!form) return;

    var intento = 0;

    form.addEventListener('formulario:valido', function (event) {
        event.preventDefault();
        if (form.getAttribute('data-estado') === 'enviando') return;
        var mio = ++intento;
        var resuelto = false;
        var reloj;
        form.setAttribute('data-estado', 'enviando');

        // 15 s de tiempo máximo y las gracias solo con `success: true` de Web3Forms. Lo escrito se conserva y el botón
        // vuelve a estar activo (interaccion.js) para reintentar.
        function fallar() {
            if (resuelto || mio !== intento) return;
            resuelto = true;
            clearTimeout(reloj);
            form.setAttribute('data-estado', 'error');
        }
        reloj = setTimeout(fallar, 15000);

        fetch(form.getAttribute('action'), {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function (res) {
            return res.json().then(
                function (j) { return res.ok && j && j.success === true; },
                function () { return false; }
            );
        }).then(function (bien) {
            if (!bien) return fallar();
            // El informe entró: siempre las gracias, aunque ya hubiera saltado el tiempo máximo.
            resuelto = true;
            clearTimeout(reloj);
            form.reset();
            form.setAttribute('data-estado', 'gracias');
        }, fallar);
    });
})();
