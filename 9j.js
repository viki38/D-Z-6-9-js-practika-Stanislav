function getZodiacSign(birthDate) {
  const date = new Date(birthDate);
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Овен';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Телец';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Близнецы';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Рак';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Лев';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Дева';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Весы';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Скорпион';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Стрелец';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Козерог';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Водолей';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Рыбы';


  return 'Неизвестный знак';
}
const horoscopes = {
  'Овен': {
    today: 'Сегодня вас ждёт успех в делах. Используйте энергию для достижения целей!',
    tomorrow: 'Завтра будьте осторожны в финансовых вопросах. Избегайте спонтанных покупок.',
    dayAfterTomorrow: 'Послезавтра вас удивит неожиданный поворот. Доверьтесь интуиции.'
  },
  'Телец': {
    today: 'Сегодня благоприятный день для общения. Встретьтесь с друзьями!',
    tomorrow: 'Завтра сосредоточьтесь на здоровье. Проведите время на свежем воздухе.',
    dayAfterTomorrow: 'Послезавтра проявите терпение. Не торопитесь с решениями.'
  },
  'Близнецы': {
    today: 'Сегодня вы будете особенно общительны. Используйте это для налаживания контактов.',
    tomorrow: 'Завтра избегайте конфликтов. Сохраняйте спокойствие в любой ситуации.',
    dayAfterTomorrow: 'Послезавтра вас ждёт приятный сюрприз от близкого человека.'
  },
  'Рак': {
    today: 'Сегодня доверьтесь интуиции — она вас не подведёт.',
    tomorrow: 'Завтра уделите время семье. Близкие нуждаются в вашем внимании.',
    dayAfterTomorrow: 'Послезавтра возможны неожиданные новости издалека.'
  },
  'Лев': {
    today: 'Сегодня ваш день! Смело беритесь за новые проекты.',
    tomorrow: 'Завтра не стоит принимать важных решений. Отложите их на потом.',
    dayAfterTomorrow: 'Послезавтра вас похвалят за проделанную работу.'
  },
  'Дева': {
    today: 'Сегодня займитесь планированием — это принесёт плоды.',
    tomorrow: 'Завтра будьте внимательны к деталям. Они сыграют важную роль.',
    dayAfterTomorrow: 'Послезавтра вы найдёте решение старой проблемы.'
  },
  'Весы': {
    today: 'Сегодня гармония будет вашим союзником. Наслаждайтесь моментом.',
    tomorrow: 'Завтра возможны разногласия с партнёром. Найдите компромисс.',
    dayAfterTomorrow: 'Послезавтра вас пригласят на интересное мероприятие.'
  },
  'Скорпион': {
    today: 'Сегодня ваша интуиция особенно сильна. Доверяйте ей.',
    tomorrow: 'Завтра избегайте рискованных вложений. Будьте осторожны с деньгами.',
    dayAfterTomorrow: 'Послезавтра вас ждёт откровенный разговор, который многое прояснит.'
  },
  'Стрелец': {
    today: 'Сегодня отличное время для путешествий и новых впечатлений.',
    tomorrow: 'Завтра проявите инициативу в работе — это принесёт результаты.',
    dayAfterTomorrow: 'Послезавтра неожиданные возможности откроют новые горизонты.'
  },
  'Козерог': {
    today: 'Сегодня сосредоточьтесь на карьере. Ваши усилия будут замечены.',
    tomorrow: 'Завтра пересмотрите долгосрочные планы. Возможно, их нужно скорректировать.',
    dayAfterTomorrow: 'Послезавтра коллеги предложат вам интересное сотрудничество.'
  },
  'Водолей': {
    today: 'Сегодня проявите креативность — ваши идеи будут особенно ценными.',
    tomorrow: 'Завтра избегайте рутины. Внесите разнообразие в повседневные дела.',
    dayAfterTomorrow: 'Послезавтра вас посетят неожиданные озарения.'
  },
  'Рыбы': {
    today: 'Сегодня доверьтесь своим чувствам — они подскажут верное решение.',
    tomorrow: 'Завтра займитесь творчеством. Это принесёт душевное равновесие.',
    dayAfterTomorrow: 'Послезавтра старые друзья напомнят о себе.'
  },

  'Неизвестный знак': {
    today: 'Не удалось определить знак Зодиака. Проверьте корректность даты.',
    tomorrow: 'Не удалось определить знак Зодиака. Проверьте корректность даты.',
    dayAfterTomorrow: 'Не удалось определить знак Зодиака. Проверьте корректность даты.'
  }
};

function getSelectedDay() {
  const selectedRadio = document.querySelector('input[name="horoscopeDay"]:checked');
  return selectedRadio ? selectedRadio.value : 'today';
}

function showHoroscope(dayKey = 'today') {
  const birthDateInput = document.getElementById('birthDate').value;

  if (!birthDateInput) {
    alert('Пожалуйста, введите дату рождения');
    return;
  }

  const zodiacSign = getZodiacSign(birthDateInput);
  const horoscopeText = horoscopes[zodiacSign][dayKey];

  const resultElement = document.getElementById('horoscopeResult');
  resultElement.innerHTML = `
    <h2>Знак: ${zodiacSign}</h2>
    <p>${horoscopeText}</p>
  `;
}

document.getElementById('birthDate').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    showHoroscope(getSelectedDay());
  }
});

document.querySelectorAll('input[name="horoscopeDay"]').forEach(radio => {
  radio.addEventListener('change', function() {
    if (document.getElementById('birthDate').value) {
      showHoroscope(getSelectedDay());
    }
  });
});

document.querySelector('.container').addEventListener('click', function(e) {
  if (e.target.tagName !== 'INPUT' && document.getElementById('birthDate').value) {
    showHoroscope(getSelectedDay());
  }
});
