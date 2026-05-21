const historicalEvents = [
  {
    year: 2000,
    date: '1 января',
    title: 'Начало нового тысячелетия',
    description: 'Торжественные мероприятия по всему миру отметили начало третьего тысячелетия.'
  },
  {
    year: 2000,
    date: '26 марта',
    title: 'Выборы Президента РФ',
    description: 'Владимир Путин избран Президентом Российской Федерации.'
  },
  {
    year: 2000,
    date: '12 августа',
    title: 'Гибель подводной лодки «Курск»',
    description: 'Атомная подводная лодка К‑141 «Курск» затонула в Баренцевом море, погибли все 118 членов экипажа.'
  },

  {
    year: 2001,
    date: '11 сентября',
    title: 'Террористические атаки 11 сентября',
    description: 'Серия скоординированных атак террористов‑смертников, совершённых в США организацией «Аль‑Каида».'
  },
  {
    year: 2001,
    date: '7 октября',
    title: 'Начало военной операции в Афганистане',
    description: 'США и союзники начали военную операцию «Несокрушимая свобода» против режима Талибана.'
  },
  {
    year: 2002,
    date: '23–26 октября',
    title: 'Теракт на Дубровке',
    description: 'Захват заложников в Театральном центре на Дубровке во время мюзикла «Норд‑Ост».'
  },
  {
    year: 2002,
    date: '1 декабря',
    title: 'Вступление Китая в ВТО',
    description: 'Китай стал членом Всемирной торговой организации, что ускорило его экономическую интеграцию в мировую экономику.'
  }
];

const input = document.getElementById('input');
const table = document.getElementById('table');

function searchEventsByYear() {
  const year = parseInt(input.value.trim(), 10);

  if (isNaN(year)) {
    showMessage('Пожалуйста, введите корректный год (число).');
    return;
  }

  const eventsForYear = historicalEvents.filter(event => event.year === year);

  if (eventsForYear.length > 0) {
    renderTable(eventsForYear);
  } else {
    showMessage(`Нет событий для года ${year} в базе данных.`);
  }
}

function showMessage(message) {
  table.innerHTML = `
    <tr>
      <td colspan="3" style="text-align: center; font-style: italic;">${message}</td>
    </tr>
  `;
}

function renderTable(events) {
  let tableHTML = `
    <thead>
      <tr>
        <th>Дата</th>
        <th>Название события</th>
        <th>Описание</th>
      </tr>
    </thead>
    <tbody>
  `;

  events.forEach(event => {
    tableHTML += `
      <tr>
        <td>${event.date}</td>
        <td><strong>${event.title}</strong></td>
        <td>${event.description}</td>
      </tr>
    `;
  });

  tableHTML += '</tbody>';
  table.innerHTML = tableHTML;
}

input.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    searchEventsByYear();
  }
});

input.addEventListener('focus', () => {
  table.innerHTML = '';
});
