const mapaContainer =
    document.getElementById("map");

if (mapaContainer) {

    const map =
        L.map('map').setView(
            [-8.0476, -34.8770],
            11
        );

    L.tileLayer(
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            maxZoom: 19
        }
    ).addTo(map);

L.marker(
    [-8.094, -34.950]
)
    .addTo(map)
    .bindPopup(
        "⚠️ Área de Risco"
    );

L.marker(
    [-8.060, -34.890]
)
    .addTo(map)
    .bindPopup(
        "🏠 Abrigo Municipal"
    );

if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

        function(position){

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup("📍 Você está aqui")
                .openPopup();

            map.setView([lat, lon], 15);

        },

        function(){

            const lat = -8.112;
            const lon = -35.015;

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup("📍 Localização simulada")
                .openPopup();

            map.setView([lat, lon], 13);

        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }

    );
}

}

const btnSeguro =
    document.getElementById("btnSeguro");

const mensagem =
    document.getElementById("mensagem");

if (btnSeguro) {

    btnSeguro.addEventListener("click", () => {

        localStorage.setItem(
            "statusUsuario",
            "Seguro"
        );

        mensagem.innerHTML = `
        <div class="card">
        ✅ Sua localização foi registrada como segura.
        </div>
        `;

    });

}

const chuva = 65;
const nivel = document.getElementById("nivel-risco");

if (nivel) {

    if (chuva < 30) {

        nivel.textContent = "Baixo";
        nivel.style.color = "#22c55e";

    } else if (chuva < 80) {

        nivel.textContent = "Moderado";
        nivel.style.color = "#f59e0b";

    } else {

        nivel.textContent = "Alto";
        nivel.style.color = "#ef4444";

    }

}

const alertas = [
    "⚠️ Chuva forte prevista para as próximas horas",
    "🏠 Novo abrigo disponível em Prazeres",
    "🚨 Área de risco monitorada em Jaboatão",
    "🌧️ Volume de chuva acima da média"
];

setInterval(() => {

    const alerta =
        document.getElementById("alertaDinamico");

    if (alerta) {

        alerta.innerText =
            alertas[Math.floor(Math.random() * alertas.length)];

    }

}, 5000);

const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {

    formCadastro.addEventListener("submit", function (e) {

        e.preventDefault();

        document.getElementById("resultado").innerHTML = `
            <div class="sucesso">
                ✅ Cadastro realizado com sucesso!<br>
                Você receberá alertas e informações sobre abrigos próximos.
            </div>
        `;

        formCadastro.reset();

    });

}