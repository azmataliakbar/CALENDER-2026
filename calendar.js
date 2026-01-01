const YEAR = 2026;

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

const WEEK_DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const calendar = document.getElementById('calendar');

MONTHS.forEach((monthName, monthIndex) => {

  const monthCard = document.createElement('div');
  monthCard.className = 'month';

  const title = document.createElement('h2');
  title.textContent = `${monthName} ${YEAR}`;
  monthCard.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'days';

  // Weekday headers
  WEEK_DAYS.forEach(day => {
    const d = document.createElement('div');
    d.className = 'day-name';
    d.textContent = day;
    grid.appendChild(d);
  });

  const firstDay = new Date(YEAR, monthIndex, 1).getDay();
  const totalDays = new Date(YEAR, monthIndex + 1, 0).getDate();

  // Empty cells
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    grid.appendChild(empty);
  }

  // Dates
  for (let day = 1; day <= totalDays; day++) {
    const cell = document.createElement('div');
    cell.className = 'day';
    cell.textContent = day;

    const weekDay = new Date(YEAR, monthIndex, day).getDay();
    if (weekDay === 0 || weekDay === 6) {
      cell.classList.add('weekend');
    }

    grid.appendChild(cell);
  }

  monthCard.appendChild(grid);
  calendar.appendChild(monthCard);
});
