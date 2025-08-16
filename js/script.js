document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('search-form');
    const loadingSection = document.getElementById('loading-section');
    const datosMunicipio = document.getElementById('datos-municipio');
    const errorSection = document.getElementById('error-section');
    const reintentarBtn = document.getElementById('reintentar-btn');
    const municipioSelect = document.getElementById('municipio-select');

    // Manejar envío del formulario
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        cargarDatosMunicipio(municipioSelect.value);
    });

    // Manejar botón reintentar
    reintentarBtn.addEventListener('click', function() {
        cargarDatosMunicipio(municipioSelect.value);
    });

    // Cargar datos iniciales
    cargarDatosMunicipio('999');

    function cargarDatosMunicipio(municipioId) {
        const url = `https://censopoblacion.azurewebsites.net/API/indicadores/2/${municipioId}`;

        // Mostrar loading y ocultar secciones
        loadingSection.classList.remove('d-none');
        datosMunicipio.classList.add('d-none');
        errorSection.classList.add('d-none');

        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error('Error en la API');
                return res.json();
            })
            .then(data => {
                console.log('Datos recibidos:', data);
                mostrarDatosMunicipio(data);
                loadingSection.classList.add('d-none');
                datosMunicipio.classList.remove('d-none');
            })
            .catch(err => {
                console.error(err);
                document.getElementById('error-text').textContent = err.message;
                loadingSection.classList.add('d-none');
                errorSection.classList.remove('d-none');
            });
    }

    function mostrarDatosMunicipio(data) {
        const campos = [
            'nombre','pob_total','ext_territorial','densidad_poblacional',
            'total_sexo_hombre','porc_sexo_hombre','total_sexo_mujeres',
            'porc_sexo_mujeres','alfabetismo','anios_prom_estudio'
        ];

        campos.forEach(key => {
            const el = document.getElementById(key);
            if (!el) return;
            let valor = data[key] ?? '-';
            if (key.startsWith('porc_') || key === 'alfabetismo') valor = Number(valor).toFixed(2) + '%';
            else if (typeof valor === 'number') valor = valor.toLocaleString();
            if (key === 'densidad_poblacional') valor = (data.pob_total / data.ext_territorial).toFixed(2) + ' hab/km²';
            if (key === 'ext_territorial') valor += ' km²';
            el.textContent = valor;
        });
    }
});
