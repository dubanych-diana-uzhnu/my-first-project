/* Завдання 1
console.log('=== Завдання 1 ===');

// 1. Створюємо масив із чотирьох назв книг
const books = ['Кобзар', 'Тіні забутих предків', '1984', 'Гаррі Поттер'];

// 2. Перший елемент, останній елемент (двома способами) і довжина масиву
console.log('Перша книга:', books[0]);
console.log('Остання книга (через length - 1):', books[books.length - 1]);
console.log('Остання книга (через at(-1)):', books.at(-1));
console.log('Довжина масиву:', books.length);

// 3. Змінюємо другу книгу (індекс 1) на іншу назву
books[1] = 'Лісова пісня';

// 4. Додаємо нову книгу в кінець (push) та на початок (unshift)
books.push('Маленький принц');
books.unshift('Дюна');

// 5. Видаляємо останню книгу (pop) і першу книгу (shift) та виводимо їх
const removedLast = books.pop();
const removedFirst = books.shift();
console.log('Видалена остання книга:', removedLast);
console.log('Видалена перша книга:', removedFirst);

// 6. Виводимо фінальний масив і його довжину
console.log('Фінальний масив:', books);
console.log('Фінальна довжина масиву:', books.length); /* завдання 1 завершено */

/* Завдання 2
console.log('\n=== Завдання 2 ===');

// 1. Створюємо початковий масив
const numbers = [10, 20, 30, 40, 50, 60];

// 2. Отримуємо через slice елементи з індексами 1..3 включно та останні два елементи
// Другий аргумент у slice не включається, тому для індексу 3 вказуємо 4
const part = numbers.slice(1, 4);
const lastTwo = numbers.slice(-2);
console.log('Елементи з індексами 1–3:', part);
console.log('Останні два елементи:', lastTwo);
console.log('Початковий масив не змінився:', numbers);

// 3. Через splice видаляємо 2 елементи з індексу 2 і вставляємо 99, 98, 97
const removedElements = numbers.splice(2, 2, 99, 98, 97);
console.log('Видалені елементи:', removedElements);
console.log('Масив після splice:', numbers);

// 4. Об'єднуємо numbers із [1, 2, 3] через concat та оператор ...
const extra = [1, 2, 3];
const combinedConcat = numbers.concat(extra);
const combinedSpread = [...numbers, ...extra];
console.log('Обʼєднання через concat:', combinedConcat);
console.log('Обʼєднання через ...:', combinedSpread);

// 5. Перевіряємо наявність 99 та шукаємо індекси 60 і 1000
console.log('Чи є число 99 у масиві:', numbers.includes(99));
console.log('Індекс числа 60:', numbers.indexOf(60));
// Метод indexOf повернув -1, оскільки елемента 1000 у масиві не існує
console.log('Індекс числа 1000:', numbers.indexOf(1000));

// 6. Перетворюємо масив у рядок через join(' | ')
const joinedString = numbers.join(' | ');
console.log('Масив у вигляді рядка:', joinedString); /* завдання 2 завершено */

/* Завдання 3
console.log('\n=== Завдання 3 ===');

// 1. Створюємо масив температур за тиждень
const temperatures = [18, 21, 19, 25, 30, 27, 22];

// 2. Циклом for обчислюємо суму та середню температуру
let sum = 0;
for (let i = 0; i < temperatures.length; i++) {
    sum += temperatures[i];
}
const average = sum / temperatures.length;
console.log('Сума температур:', sum);
console.log('Середня температура:', average);

// 3. Циклом for...of знаходимо максимальну та мінімальну температуру
let maxTemp = temperatures[0];
let minTemp = temperatures[0];

for (const temp of temperatures) {
    if (temp > maxTemp) {
        maxTemp = temp;
    }
    if (temp < minTemp) {
        minTemp = temp;
    }
}
console.log('Максимальна температура:', maxTemp);
console.log('Мінімальна температура:', minTemp);

// 4. Через forEach виводимо кожен день у заданому форматі
temperatures.forEach((temp, index) => {
    let message = `День ${index + 1}: ${temp}°C`;
    if (temp >= 25) {
        message += ' (спекотно)';
    }
    console.log(message);
}); /* завдання 3 завершено */

/* Завдання 4
console.log('\n=== Завдання 4 ===');

// 1. Створюємо масив цін
const prices = [120, 45, 300, 80, 15, 210];

// 2. Через map створюємо масив зі знижкою 10%
const discounted = prices.map(price => price * 0.9);

// 3. Через filter отримуємо ціни, більші за 100
const expensive = prices.filter(price => price > 100);

// 4. Через find знаходимо першу ціну меншу за 50, а через findIndex — її індекс
const firstCheap = prices.find(price => price < 50);
const firstCheapIndex = prices.findIndex(price => price < 50);

// 5. Через some та every перевіряємо умови для елементів масиву
const hasOver250 = prices.some(price => price > 250);
const allOver10 = prices.every(price => price > 10);

// 6. Виводимо всі результати та перевіряємо, що початковий масив не змінився
console.log('Ціни зі знижкою 10%:', discounted);
console.log('Ціни більші за 100:', expensive);
console.log('Перша ціна менша за 50:', firstCheap);
console.log('Індекс першої ціни меншої за 50:', firstCheapIndex);
console.log('Чи є ціна більша за 250:', hasOver250);
console.log('Чи всі ціни більші за 10:', allOver10);
console.log('Початковий масив prices не змінився:', prices); /* завдання 4 завершено */

/* Завдання 5
console.log('\n=== Завдання 5 ===');

// 1. Створюємо масив об'єктів-товарів
const cart = [
    { title: 'Mouse', price: 500, quantity: 2 },
    { title: 'Keyboard', price: 1200, quantity: 1 },
    { title: 'Monitor', price: 6000, quantity: 1 },
];

// 2. Через reduce обчислюємо загальну вартість кошика (price * quantity)
const totalCost = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
console.log('Загальна вартість кошика:', totalCost);

// 3. Через map отримуємо масив лише назв товарів
const titles = cart.map(item => item.title);
console.log('Назви товарів:', titles);

// 4. Сортуємо кошик за ціною по спаданню та виводимо назви у новому порядку
cart.sort((a, b) => b.price - a.price);
const sortedTitles = cart.map(item => item.title);
console.log('Назви товарів за спаданням ціни:', sortedTitles);

// 5. Сортування числового масиву без функції порівняння та з нею
const sampleNums = [5, 25, 100, 1, 10];

// Без функції порівняння sort() перетворює числа на рядки й порівнює їх посимвольно (як слова за алфавітом):
// '10' і '100' стоять перед '25' і '5', оскільки перший символ '1' має менший код, ніж '2' та '5'.
console.log('Сортування без функції порівняння:', sampleNums.sort());
console.log('Правильне сортування чисел:', sampleNums.sort((a, b) => a - b)); /* завдання 5 завершено */

// Завдання 6
console.log('\n=== Завдання 6 ===');

// 1. Створюємо масив original та змінну link, що посилається на нього
const original = [1, 2, 3];
const link = original;

// 2. Додаємо через link число 4 і виводимо обидва масиви
link.push(4);
// Масиви в JS зберігаються та копіюються за посиланням, а не за значенням.
// Змінні original і link вказують на один і той самий масив у пам'яті, тому зміна через link змінює і original.
console.log('original після link.push(4):', original);
console.log('link після link.push(4):', link);

// 3. Створюємо незалежну поверхневу копію через [...original]
const copy = [...original];
copy[0] = 100;
console.log('copy після зміни першого елемента:', copy);
console.log('original не змінився:', original);

// 4. Створюємо матрицю 3x3 і виводимо елемент у рядку 2, стовпці 0
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];
console.log('Елемент matrix[2][0]:', matrix[2][0]);

// 5. Вкладеними циклами for виводимо всі елементи та рахуємо суму головної діагоналі
let diagonalSum = 0;

for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(`matrix[${i}][${j}] = ${matrix[i][j]}`);
        if (i === j) {
            diagonalSum += matrix[i][j];
        }
    }
}
console.log('Сума елементів головної діагоналі:', diagonalSum);

// 6. Створюємо глибоку копію матриці через structuredClone
const deepCopy = structuredClone(matrix);
deepCopy[1][1] = 999;
console.log('Змінена глибока копія deepCopy[1][1]:', deepCopy[1][1]);
console.log('Оригінальна матриця matrix[1][1] не змінилася:', matrix[1][1]);