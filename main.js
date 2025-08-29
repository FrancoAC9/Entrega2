const tarifasPesoRosBsAs = [
  { limite: 100, tarifa: 10000 },
  { limite: 150, tarifa: 8500 },
  { limite: 200, tarifa: 7000 },
  { limite: 250, tarifa: 6500 },
  { limite: 300, tarifa: 6000 },
  { limite: 350, tarifa: 5500 },
  { limite: 400, tarifa: 5000 },
  { limite: 450, tarifa: 4500 },
  { limite: 500, tarifa: 4000 },
  { limite: 550, tarifa: 3500 },
  { limite: 600, tarifa: 3000 },
  { limite: 650, tarifa: 2500 },
  { limite: 700, tarifa: 2000 },
  { limite: 750, tarifa: 1500 },
  { limite: 800, tarifa: 1000 },
  { limite: 850, tarifa: 900 },
  { limite: 900, tarifa: 800 },
  { limite: 950, tarifa: 700 },
  { limite: 1000, tarifa: 600 },
];
const tarifasPesoRosCba = [
  { limite: 100, tarifa: 12000 },
  { limite: 150, tarifa: 10000 },
  { limite: 200, tarifa: 8500 },
  { limite: 250, tarifa: 8000 },
  { limite: 300, tarifa: 7500 },
  { limite: 350, tarifa: 7000 },
  { limite: 400, tarifa: 6500 },
  { limite: 450, tarifa: 6000 },
  { limite: 500, tarifa: 5500 },
  { limite: 550, tarifa: 5000 },
  { limite: 600, tarifa: 4500 },
  { limite: 650, tarifa: 4000 },
  { limite: 700, tarifa: 3500 },
  { limite: 750, tarifa: 3000 },
  { limite: 800, tarifa: 2500 },
  { limite: 850, tarifa: 2000 },
  { limite: 900, tarifa: 1500 },
  { limite: 950, tarifa: 1000 },
  { limite: 1000, tarifa: 800 },
];
const tarifasPesoBsAsCba = [
  { limite: 100, tarifa: 15000 },
  { limite: 150, tarifa: 12000 },
  { limite: 200, tarifa: 10000 },
  { limite: 250, tarifa: 9000 },
  { limite: 300, tarifa: 8500 },
  { limite: 350, tarifa: 8000 },
  { limite: 400, tarifa: 7500 },
  { limite: 450, tarifa: 7000 },
  { limite: 500, tarifa: 6500 },
  { limite: 550, tarifa: 6000 },
  { limite: 600, tarifa: 5500 },
  { limite: 650, tarifa: 5000 },
  { limite: 700, tarifa: 4500 },
  { limite: 750, tarifa: 4000 },
  { limite: 800, tarifa: 3500 },
  { limite: 850, tarifa: 3000 },
  { limite: 900, tarifa: 2500 },
  { limite: 950, tarifa: 2000 },
  { limite: 1000, tarifa: 1500 },
];

let costoBaseRosBsAs = 2000;
let costoBaseRosCba = 3000;
let costoBaseBsAsCba = 5000;

function cotizarTransporte(origen, destino, peso) {
  let costoTotal = 0;

  if (
    (origen === "rosario" && destino === "buenos aires") ||
    (origen === "buenos aires" && destino === "rosario")
  ) {
    let tarifa = tarifasPesoRosBsAs.find((t) => peso <= t.limite);
    if (!tarifa)
      return "El peso excede el límite máximo de 1000 kg para esta ruta.";
    costoTotal = costoBaseRosBsAs + tarifa.tarifa;
    return `El costo total del transporte es: $${costoTotal}`;
  } else if (
    (origen === "rosario" && destino === "cordoba") ||
    (origen === "cordoba" && destino === "rosario")
  ) {
    let tarifa = tarifasPesoRosCba.find((t) => peso <= t.limite);
    if (!tarifa)
      return "El peso excede el límite máximo de 1000 kg para esta ruta.";
    costoTotal = costoBaseRosCba + tarifa.tarifa;
    return `El costo total del transporte es: $${costoTotal}`;
  } else if (
    (origen === "buenos aires" && destino === "cordoba") ||
    (origen === "cordoba" && destino === "buenos aires")
  ) {
    let tarifa = tarifasPesoBsAsCba.find((t) => peso <= t.limite);
    if (!tarifa)
      return "El peso excede el límite máximo de 1000 kg para esta ruta.";
    costoTotal = costoBaseBsAsCba + tarifa.tarifa;
    return `El costo total del transporte es: $${costoTotal}`;
  } else {
    return "Ruta no válida";
  }
}

let transporteData = {
  rosBsAs: tarifasPesoRosBsAs,
  rosCba: tarifasPesoRosCba,
  bsAsCba: tarifasPesoBsAsCba,
};

let transporteDataJSON = JSON.stringify(transporteData);
console.log(transporteDataJSON);

localStorage.setItem("transporteData", JSON.stringify(transporteData));
