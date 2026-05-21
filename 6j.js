class LinearCalendar {
    constructor() {
        this.currentDate = new Date();
        this.monthNames = [
            'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
            'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
        ];
        this.init();
    }
    init() {
        
        this.monthYearElement = document.getElementById('monthYear');
        this.calendarList = document.getElementById('calendarList');
        this.prevButton = document.getElementById('prevMonth');
        this.nextButton = document.getElementById('nextMonth');
        this.prevButton.addEventListener('click', () => this.changeMonth(-1));
        this.nextButton.addEventListener('click', () => this.changeMonth(1));
        this.renderCalendar();
    }
    changeMonth(offset) {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth() + offset;
        this.currentDate = new Date(year, month, 1);
        this.renderCalendar();
    }
    renderCalendar() {
        const currentYear = this.currentDate.getFullYear();
        const currentMonth = this.currentDate.getMonth();
        const currentDay = new Date().getDate(); // Текущий день (для выделения)
        const isCurrentMonth = currentYear === new Date().getFullYear() &&
                           currentMonth === new Date().getMonth();
        this.monthYearElement.textContent =
            `${this.monthNames[currentMonth]} ${currentYear}`;
        this.calendarList.innerHTML = '';
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        for (let day = 1; day <= daysInMonth; day++) {
            const listItem = document.createElement('li');
            listItem.textContent = day;
            if (isCurrentMonth && day === currentDay) {
                listItem.classList.add('current-day');
            }
            this.calendarList.appendChild(listItem);
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new LinearCalendar();
});
