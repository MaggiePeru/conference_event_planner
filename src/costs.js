// Lógica de costos del planificador (separada de la interfaz para poder probarla).

export const AUDITORIUM = "Auditorium Hall (Capacity:200)";
export const MAX_AUDITORIUMS = 3;

/** Costo total de una sección: "venue", "av" o "meals". */
export const calculateSectionCost = (section, items, numberOfPeople = 1) => {
  if (section === "meals") {
    return items
      .filter((item) => item.selected)
      .reduce((total, item) => total + item.cost * numberOfPeople, 0);
  }
  return items.reduce((total, item) => total + item.cost * item.quantity, 0);
};

/** Lista de todo lo elegido, con su tipo, para mostrar el detalle. */
export const buildSelectedItems = (venueItems, avItems, mealsItems) => {
  const items = [];
  venueItems.forEach((item) => {
    if (item.quantity > 0) items.push({ ...item, type: "venue" });
  });
  avItems.forEach((item) => {
    if (item.quantity > 0) items.push({ ...item, type: "av" });
  });
  mealsItems.forEach((item) => {
    if (item.selected) items.push({ ...item, type: "meals" });
  });
  return items;
};

/** Subtotal de una línea del detalle. */
export const lineSubtotal = (item, numberOfPeople) =>
  item.type === "meals" ? item.cost * numberOfPeople : item.cost * item.quantity;
