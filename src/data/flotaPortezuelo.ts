export interface MovilPortezuelo {
  id: string;
  patente: string;
  nombre: string;
  tipo: "Camioneta 4x4" | "Minibús" | "Furgón" | "Ambulancia 4x2" | "Ambulancia SUR";
  traccion: "4x4" | "4x2";
  aptoDificilAcceso: boolean;
  estadoOperativo: "Operativo" | "Inoperativo (Accidente)" | "Restringido (Solo Urbano/Asfalto)" | "Opcional Urgencia";
  chofer: string;
  sectorAsignado: string;
  observacionOficial: string;
}

export const FLOTA_REAL_PORTEZUELO: MovilPortezuelo[] = [
  {
    id: "mov-1",
    patente: "PTZ-4X4-01",
    nombre: "Móvil 1 · Camioneta 4x4 (PTZ-4X4-01)",
    tipo: "Camioneta 4x4",
    traccion: "4x4",
    aptoDificilAcceso: true,
    estadoOperativo: "Operativo",
    chofer: "Marcos Ruiz",
    sectorAsignado: "Sectores Amarillos (Chudal, Llahuecuy, Trancoyán)",
    observacionOficial: "Apto para caminos de piedra y difícil acceso.",
  },
  {
    id: "mov-2",
    patente: "PTZ-4X4-02",
    nombre: "Móvil 2 · Camioneta 4x4 (PTZ-4X4-02)",
    tipo: "Camioneta 4x4",
    traccion: "4x4",
    aptoDificilAcceso: true,
    estadoOperativo: "Operativo",
    chofer: "Patricio Lagos",
    sectorAsignado: "Ronda PSR Capellanía (1°, 3° y 4° Mar + 2° Mié)",
    observacionOficial: "Apto para sectores rurales dispersos.",
  },
  {
    id: "mov-3",
    patente: "PTZ-FUR-03",
    nombre: "Móvil 3 · Furgón Institucional (PTZ-FUR-03)",
    tipo: "Furgón",
    traccion: "4x2",
    aptoDificilAcceso: false,
    estadoOperativo: "Restringido (Solo Urbano/Asfalto)",
    chofer: "Claudio Vera",
    sectorAsignado: "Portezuelo Urbano y Ruta Pavimentada",
    observacionOficial: "Vehículo con restricción para caminos de piedra/difícil acceso.",
  },
  {
    id: "mov-4",
    patente: "PTZ-AMB-04",
    nombre: "Móvil 4 · Ambulancia 4x2 (PTZ-AMB-04)",
    tipo: "Ambulancia 4x2",
    traccion: "4x2",
    aptoDificilAcceso: false,
    estadoOperativo: "Operativo",
    chofer: "Turno Clínico 4",
    sectorAsignado: "Ronda PSR Cucha Cox (3° Mié y 4° Jue) / Dependencia Severa",
    observacionOficial: "Flota compartida CESFAM Portezuelo.",
  },
  {
    id: "mov-5",
    patente: "PTZ-4X4-05",
    nombre: "Móvil 5 · Camioneta 4x4 (PTZ-4X4-05)",
    tipo: "Camioneta 4x4",
    traccion: "4x4",
    aptoDificilAcceso: true,
    estadoOperativo: "Inoperativo (Accidente)",
    chofer: "Sin asignar (Taller)",
    sectorAsignado: "Fuera de servicio",
    observacionOficial: "Inoperativo tras accidente en ruta (SAI MU224T0001547).",
  },
  {
    id: "mov-6",
    patente: "PTZ-MIN-06",
    nombre: "Móvil 6 · Minibús Institucional (PTZ-MIN-06)",
    tipo: "Minibús",
    traccion: "4x2",
    aptoDificilAcceso: false,
    estadoOperativo: "Inoperativo (Accidente)",
    chofer: "Sin asignar (Taller)",
    sectorAsignado: "Fuera de servicio",
    observacionOficial: "Inoperativo tras accidente en ruta (SAI MU224T0001547).",
  },
  {
    id: "mov-7",
    patente: "PTZ-SUR-07",
    nombre: "Móvil 7 · Ambulancia SUR Opcional (PTZ-SUR-07)",
    tipo: "Ambulancia SUR",
    traccion: "4x2",
    aptoDificilAcceso: false,
    estadoOperativo: "Opcional Urgencia",
    chofer: "Turno Urgencia Rural",
    sectorAsignado: "Apoyo contingencia clínica",
    observacionOficial: "7° vehículo de apoyo según necesidad asistencial.",
  },
];

export const ESTADISTICAS_OFICIALES_CESFAM = {
  poblacionInscrita2026: 5405,
  desglosePoblacion2025: { cesfam: 4598, capellania: 432, cuchaCox: 369 },
  visitas2025: 520,
  promedioMensual2025: 43,
  visitas2026Octubre: 336,
  promedioMensual2026: 33,
  pacientesDependenciaSevera: 45,
  cuidadoresAsociados: 33,
  distribucionSectorialDepSevera: { cesfam: 25, cuchaCox: 7, capellania: 1, sinAsignar: 12 },
  rondasRurales: {
    capellania: "1er, 3er y 4to martes + 2do miércoles",
    cuchaCox: "3er miércoles y 4to jueves",
  },
};