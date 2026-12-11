const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const hours = Array.from({ length: 16 }, (_, index) => index + 6);

const reservations = {
  "Lunes-8": { status: "occupied", label: "Ocupada: ficha 1000001" },
  "Lunes-9": { status: "occupied", label: "Ocupada: ficha 1000001" },
  "Martes-11": { status: "occupied", label: "Ocupada: ficha 1000002" },
  "Miércoles-14": { status: "maintenance", label: "En mantenimiento" },
  "Jueves-7": { status: "occupied", label: "Ocupada: ficha 1000003" },
  "Viernes-16": { status: "maintenance", label: "En mantenimiento" },
  "Sábado-10": { status: "occupied", label: "Ocupada: ficha 1000004" },
};

const grid = document.querySelector("#availability-grid");
const filter = document.querySelector("#status-filter");
const search = document.querySelector("#reservation-search");
const form = document.querySelector("#availability-filter");

function addCell(className, text, role, column, row) {
  const cell = document.createElement("div");
  cell.className = className;
  cell.textContent = text;
  cell.setAttribute("role", role);
  cell.style.gridColumn = String(column);
  cell.style.gridRow = String(row);
  grid.append(cell);
  return cell;
}

function buildSchedule() {
  addCell("schedule-cell schedule-header", "Hora", "columnheader", 1, 1);
  days.forEach((day, index) => {
    addCell("schedule-cell schedule-header", day, "columnheader", index + 2, 1);
  });

  hours.forEach((hour, hourIndex) => {
    const row = hourIndex + 2;
    const timeLabel = `${String(hour).padStart(2, "0")}:00`;
    addCell("schedule-cell schedule-time", timeLabel, "rowheader", 1, row);

    days.forEach((day, dayIndex) => {
      const reservation = reservations[`${day}-${hour}`] ?? {
        status: "free",
        label: "Libre",
      };
      const slot = addCell(
        `schedule-cell schedule-slot schedule-slot--${reservation.status}`,
        reservation.label,
        "gridcell",
        dayIndex + 2,
        row,
      );
      slot.dataset.status = reservation.status;
      slot.dataset.search = reservation.label.toLocaleLowerCase("es");
      slot.setAttribute("aria-label", `${day}, ${timeLabel} a ${String(hour + 1).padStart(2, "0")}:00: ${reservation.label}`);
    });
  });
}

function applyFilters() {
  const status = filter.value;
  const query = search.value.trim().toLocaleLowerCase("es");

  grid.querySelectorAll(".schedule-slot").forEach((slot) => {
    const matchesStatus = status === "all" || slot.dataset.status === status;
    const matchesQuery = query === "" || slot.dataset.search.includes(query);
    slot.hidden = !(matchesStatus && matchesQuery);
  });
}

buildSchedule();
form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});
form.addEventListener("reset", () => {
  requestAnimationFrame(applyFilters);
});
