const htmlTags = {
  div: 'Контейнерный блок для группировки элементов. Часто используется для стилизации и разметки страницы.',
  p: 'Параграф текста. Создаёт новый абзац с вертикальными отступами.',
  a: 'Гиперссылка. Атрибут href задаёт URL для перехода. Может содержать текст или изображения.',
  img: 'Изображение. Обязательный атрибут src указывает путь к файлу. Атрибут alt задаёт альтернативный текст.',
  ul: 'Неупорядоченный список. Содержит элементы li. Отображается с маркерами (точки, квадраты и т. д.).',
  ol: 'Упорядоченный (нумерованный) список. Элементы нумеруются автоматически.',
  li: 'Элемент списка. Используется внутри ul или ol.',
  h1: 'Заголовок первого уровня. Самый крупный заголовок. Должен быть один на странице для SEO.',
  span: 'Строчный контейнер для выделения части текста или группы элементов. Не создаёт нового блока.',
  button: 'Кнопка. При нажатии может выполнять действие (отправить форму, вызвать скрипт и т. д.).'
};

const tagInput = document.getElementById('tagInput');
const resultDiv = document.getElementById('result');

function searchTag() {
  const tagName = tagInput.value.trim().toLowerCase();
  let message;

  if (!tagName) {
    message = 'Пожалуйста, введите имя тега.';
  } else if (htmlTags[tagName]) {
    message = `<strong>&lt;${tagName}&gt;</strong> — ${htmlTags[tagName]}`;
  } else {
    message = `Тег "&lt;${tagName}&gt;" не найден в базе данных.`;
  }

  resultDiv.innerHTML = message;
}

tagInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    searchTag();
  }
});

tagInput.addEventListener('focus', () => {
  resultDiv.innerHTML = '';
});
