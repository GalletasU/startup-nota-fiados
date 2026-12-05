// AgendaFiados · libreta digital de deudores para negocio local (tienda, droguería, negocio de barrio)
// Problema: el negocio anota fiados y abonos en un cuaderno suelto; se pierden cuentas o cuesta llevar el control.
// Regla de registro: cada movimiento queda registrado con su nombre, cantidad, día y tipo (deuda o abono).

module.exports = {
  id: "AgendaFiados",
  nombre: "AgendaFiados",
  eslogan: "Anota tus deudores sin cuadernos",
  icono: "📒",
  color: "#2563eb",
  tabla: "Deudores",
  titulo: "Nuevo registro",
  tituloLista: "Movimientos registrados",
  boton: "Guardar",
  campos: [
    { nombre: "nombre", etiqueta: "Nombre", tipo: "texto", requerido: true },
    { nombre: "cantidad", etiqueta: "Cantidad", tipo: "numero", requerido: true },
    { nombre: "dia", etiqueta: "Día", tipo: "fecha", requerido: true },
    {
      nombre: "deuda_o_abono",
      etiqueta: "Deuda o abono",
      tipo: "opcion",
      requerido: true,
      opciones: ["Deuda", "Abono"],
    },
  ],
  // Si la base de datos detecta un registro duplicado exacto, la API responde este mensaje
  mensajeDuplicado: "Ya existe un movimiento igual registrado para ese mismo día.",
};
