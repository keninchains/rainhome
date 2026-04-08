const WEEK_DAYS = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

export function generate() {
  const date = new Date();

  const weekDay = date.getDay();
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");

  return `${WEEK_DAYS[weekDay]}, ${day}/${month}`;
}
