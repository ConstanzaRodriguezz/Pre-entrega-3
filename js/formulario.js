const tortas = ["Chocotorta","Cheesecake de frutos rojos","Lemon Pie","Red Velvet","Matilda","Brownie con DDL y crema","Key Lime Pie","Oreo","Rogel"];
const cookies = ["Cookie con chips","Cookie Red Velvet","Cookie doble chocolate","Cookie Brownie","Cookie de pistacho"];
const tamañosTortas = ["16cm","20cm","22cm","24cm"];

const tortaSelectDiv = document.getElementById("torta-select");
const tortaSizeSection = document.getElementById("torta-size-section");
const tortaSizeContainer = document.getElementById("torta-size-container");
const cookiesContainer = document.getElementById("cookies-container");

let tortaCount = 0;

tortas.forEach(nombre => {
    const btn = document.createElement("button");
    btn.type="button";
    btn.className="btn btn-outline-primary mb-1";
    btn.textContent=nombre;
    btn.addEventListener("click", ()=> addTorta(nombre));
    tortaSelectDiv.appendChild(btn);
});

function addTorta(nombre){
    tortaCount++;
    tortaSizeSection.style.display="block";
    const fila = document.createElement("div");
    fila.classList.add("torta-size-row","d-flex","align-items-center","flex-wrap");
    fila.innerHTML=`
        <span>Torta ${tortaCount}: ${nombre}</span>
        <input type="number" min="1" value="1" class="cantidad">
        <select class="form-select tamaño">
            <option value="">Seleccionar tamaño</option>
            ${tamañosTortas.map(t => `<option value="${t}">${t}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-danger btn-sm">Eliminar</button>
    `;
    fila.querySelector(".btn-danger").addEventListener("click", ()=> fila.remove());
    tortaSizeContainer.appendChild(fila);
}

cookies.forEach(nombre => {
    const fila = document.createElement("div");
    fila.classList.add("cookie-row","d-flex","align-items-center","flex-wrap");
    fila.innerHTML=`
        <span>${nombre}</span>
        <input type="number" min="0" value="0" class="cantidad">
        <span></span>
        <span></span>
    `;
    cookiesContainer.appendChild(fila);
});

document.getElementById("formPedido").addEventListener("submit", function(e){
    e.preventDefault();
    const filas = tortaSizeContainer.querySelectorAll(".torta-size-row");
    for(let fila of filas){
        const cantidad = parseInt(fila.querySelector(".cantidad").value);
        const tamaño = fila.querySelector(".tamaño").value;
        if(cantidad>0 && tamaño===""){
            alert("Seleccioná un tamaño para todas las tortas con cantidad mayor a 0.");
            return;
        }
    }
    alert("Pedido enviado correctamente!");
});
