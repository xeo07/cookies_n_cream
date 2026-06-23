// ═══════════════════════════════════════════════
//  TOPICS
// ═══════════════════════════════════════════════
const TOPICS = {
  'vars':             'Переменные',
  'ops':              'Операторы и условия',
  'loops':            'Циклы',
  'funcs':            'Функции',
  'async':            'Таймеры / localStorage',
  'dom':              'DOM и события',
  'errors':           'Найди ошибку',
  'classes':          'classList и style',
  'vue-basics':       'Vue — основы',
  'vue-comp':         'Vue — компоненты',
  'vue-router':       'Vue — роутер',
  'vue-composables':  'Vue — composables',
};

// ═══════════════════════════════════════════════
//  QUESTIONS
// ═══════════════════════════════════════════════
const Q = [
  {id:1, t:'vars',
   q:'Каким тегом подключается JS в HTML файл?',
   answer:'<scr'+'ipt src="script.js"><\/scr'+'ipt>',
   e:'Тег <code>&lt;script&gt;</code> — единственный способ добавить JS. Атрибут <code>src</code> — путь к файлу. Можно писать код прямо внутри тега без <code>src</code>. Для ES-модулей добавляют <code>type="module"</code>.'},

  {id:2, t:'vars',
   q:'Что выведет консоль?',
   code:'let a = 5\nlet b = 6\nlet c = 7\na = 1\nb = 2\nc = 3\nconsole.log(b);',
   answer:'2',
   e:'<code>let</code> разрешает менять значение. <code>b</code> сначала было 6, потом стало <strong>2</strong> — именно это и выведется.'},

  {id:3, t:'vars',
   q:'Что выведет консоль? (const)',
   code:'const a = 5\nconst b = 6\nconst c = 7\na = 1  // ← здесь сломается!\nb = 2\nconsole.log(b);',
   answer:'TypeError: Assignment to constant variable',
   e:'<code>const</code> нельзя переприсвоить. Строка <code>a = 1</code> сразу кидает <strong>TypeError</strong>, скрипт останавливается — до <code>console.log</code> даже не доходит.'},

  {id:5, t:'vars',
   q:'Что выведет консоль? (порядок операций)',
   code:'const a = 1\nlet b = 2\nconst c = 3\nconsole.log(a + c * b);',
   answer:'7',
   e:'Умножение <strong>всегда</strong> раньше сложения. Сначала: <code>c * b = 3 * 2 = 6</code>, затем: <code>a + 6 = 1 + 6 = 7</code>.'},

  {id:6, t:'vars',
   q:'В чём отличие между let и const?',
   answer:'let позволяет переприсваивание, const — нет',
   e:'Оба создают переменную, видимую только в своём блоке <code>{}</code>. Разница одна: <code>let</code> можно изменить позже, <code>const</code> нельзя. <strong>Нюанс:</strong> если в const хранится объект, его свойства менять можно — запрещено только переприсвоить саму переменную.'},

  {id:7, t:'vars',
   q:'Что выведет консоль? (const и a++)',
   code:'const a = 10\na++\na+=1\nconsole.log(a);',
   answer:'TypeError: Assignment to constant variable',
   e:'<code>a++</code> — это то же самое, что <code>a = a + 1</code>. Попытка изменить <code>const</code> → немедленная ошибка.'},

  {id:8, t:'vars',
   q:'Что выведет консоль? (let и цепочка операторов)',
   code:'let a = 10\na++      // 11\na+=1     // 12\na-=5     // 7\na**=2    // 7² = 49\nconsole.log(a);',
   answer:'49',
   e:'Шаг за шагом: 10 → a++ = 11 → a+=1 = 12 → a-=5 = 7 → a**=2 = 7² = <strong>49</strong>. Оператор <code>**</code> — возведение в степень.'},

  {id:10, t:'ops',
   q:'Что выведет консоль? (= вместо == в if)',
   code:'let a = 5\nlet b = 6\nif (a=b) {\n  console.log("Да");\n} else {\n  console.log("Нет");\n}',
   answer:'"Да"',
   e:'В условии стоит <code>=</code> (присваивание), а не <code>==</code>! <code>a</code> получает значение <code>6</code>, а 6 — это «истина» (truthy), поэтому выполняется if → <strong>"Да"</strong>. Классическая ловушка!'},

  {id:11, t:'ops',
   q:'Что выведет консоль? (== числа)',
   code:'let a = 5, b = 6\nif (a==b) { console.log("Да"); }\nelse { console.log("Нет"); }',
   answer:'"Нет"',
   e:'5 и 6 — разные числа. <code>5 == 6</code> → <strong>false</strong> → выполняется else → <strong>"Нет"</strong>.'},

  {id:12, t:'ops',
   q:'Что выведет консоль? (== число и строка)',
   code:'let a = 1\nlet b = "1"\nif (a==b) { console.log("Да"); }\nelse { console.log("Нет"); }',
   answer:'"Да"',
   e:'<code>==</code> приводит типы: строка <code>"1"</code> превращается в число <code>1</code>, и <code>1 == 1</code> → <strong>true</strong>. Поэтому <strong>"Да"</strong>. Это нестрогое сравнение.'},

  {id:13, t:'ops',
   q:'Что выведет консоль? (=== число и строка)',
   code:'let a = 1\nlet b = "1"\nif (a===b) { console.log("Да"); }\nelse { console.log("Нет"); }',
   answer:'"Нет"',
   e:'<code>===</code> — строгое сравнение: проверяет и значение, и тип. <code>1</code> — число, <code>"1"</code> — строка. Типы разные → false → <strong>"Нет"</strong>. Правило: всегда используй <code>===</code>.'},

  {id:14, t:'ops',
   q:'Что выведет консоль? (оператор && — И)',
   code:'let a=3, b=4, c=3\nif (a==b && a==c) { console.log("Да"); }\nelse { console.log("Нет"); }',
   answer:'"Нет"',
   e:'<code>&&</code> (И) требует что <strong>оба</strong> условия истинны. <code>a==b</code> → 3==4 → false. Как только одно ложь — всё ложь → <strong>"Нет"</strong>.'},

  {id:15, t:'ops',
   q:'Что выведет консоль? (оператор || — ИЛИ)',
   code:'let a=3, b=4, c=3\nif (a==b || a==c) { console.log("Да"); }\nelse { console.log("Нет"); }',
   answer:'"Да"',
   e:'<code>||</code> (ИЛИ) требует что хотя бы одно истинно. <code>a==c</code> → 3==3 → <strong>true</strong>. Одного true достаточно → <strong>"Да"</strong>.'},

  {id:16, t:'ops',
   q:'Какая разница между =, == и ===?',
   answer:'= присваивает, == нестрогое сравнение, === строгое сравнение',
   e:'• <code>=</code> — записывает значение: <code>a = 5</code><br>• <code>==</code> — сравнивает, приводя типы: <code>1 == "1"</code> → true<br>• <code>===</code> — строгое, без приведения: <code>1 === "1"</code> → false'},

  {id:17, t:'loops',
   q:'В чём разница между for, while и forEach?',
   answer:'for — счётчик, while — условие, forEach — метод массива',
   e:'• <code>for</code>: знаем сколько итераций — пишем счётчик<br>• <code>while</code>: крутимся пока условие истинно<br>• <code>forEach</code>: только для массивов, нельзя прервать через break'},

  {id:18, t:'loops',
   q:'Что выведет консоль? (цикл for, последнее значение)',
   code:'let a = 1\nfor (; a < 10; a++) {\n  console.log(a);\n}\nconsole.log(a+=10);',
   answer:'20',
   e:'Цикл выводит 1..9. Когда a=10 условие <code>a&lt;10</code> ложно — стоп. После цикла a=10, затем <code>a+=10</code> → <strong>20</strong>.'},

  {id:19, t:'loops',
   q:'Что выведется последним? (let объявлена в for)',
   code:'for (let a = 1; a < 10; a++) {\n  console.log(a);\n}\nconsole.log(a+=10);',
   answer:'ReferenceError: a is not defined',
   e:'Когда <code>a</code> объявлена в скобках <code>for(let a...)</code>, она живёт <strong>только внутри цикла</strong>. Снаружи её нет → <strong>ReferenceError</strong>.'},

  {id:20, t:'loops',
   q:'Что выведет while-цикл? (инкремент до console.log)',
   code:'let a = 1\nwhile (a<10) {\n  a++\n  console.log(a);\n}',
   answer:'2, 3, 4 ... 10',
   e:'Внутри цикла <code>a</code> сначала увеличивается, потом выводится. Первый заход: a=1 → a++=2 → выводим 2. Когда a=9: a++=10 → выводим 10 → 10&lt;10 → false → стоп. Итого: <strong>2..10</strong>.'},

  {id:21, t:'loops',
   q:'Что выведет forEach с числами и строками?',
   code:'let a = [1,2,3,4,"5","6"]\nlet b = 0\na.forEach(el => { b += el });\nconsole.log(b);',
   answer:'"1056"',
   e:'1+2+3+4 = 10. Затем b=10, el="5" — строка! Число + строка = конкатенация: <code>10 + "5" = "105"</code>. Потом <code>"105" + "6" = "1056"</code>. Результат — <strong>строка "1056"</strong>, не число!'},

  {id:29, t:'loops',
   q:'Какой обязательный элемент любого цикла?',
   answer:'Условие завершения',
   e:'Условие завершения — <strong>единственное</strong> что обязательно. Без него цикл бесконечный и повесит браузер. В <code>for</code> — второй элемент в скобках. В <code>while</code> — после слова while.'},

  {id:9, t:'funcs',
   q:'Что выведет консоль? (функция без скобок в console.log)',
   code:'let a = 10\nfunction a1() { a = a * 10 }\nfunction a3() { a *= 10 }\nconsole.log(a3);',
   answer:'Код функции a3 (без вызова)',
   e:'<code>a3</code> без скобок — это ссылка на функцию, а не её вызов. <code>console.log</code> выведет саму функцию (её текст/код). Чтобы вызвать — нужны скобки: <code>a3()</code>.'},

  {id:31, t:'funcs',
   q:'Что выведет консоль? (функции без скобок вне console.log)',
   code:'function a() { console.log("a"); }\nfunction b() { console.log("b"); }\nfunction c() { console.log("c"); }\nb\na\nc',
   answer:'Ничего не выведет',
   e:'<code>b</code>, <code>a</code>, <code>c</code> без скобок — просто обращения к переменным-функциям. Функции объявлены, но <strong>не вызваны</strong>. Нет <code>()</code> — нет вывода.'},

  {id:32, t:'funcs',
   q:'Что выведет консоль? (функции вызваны со скобками)',
   code:'function a() { console.log("a"); }\nfunction b() { console.log("b"); }\nfunction c() { console.log("c"); }\nb()\na()\nc()',
   answer:'"b", "a", "c"',
   e:'Скобки <code>()</code> вызывают функцию. Выполняются по порядку сверху вниз: <code>b()</code> → "b", <code>a()</code> → "a", <code>c()</code> → "c".'},

  {id:33, t:'funcs',
   q:'Что выведет console.log(num)? (функция не вызвана)',
   code:'let num = 10\nfunction a() { num += 10 }\nconsole.log(num);',
   answer:'10',
   e:'Функция <code>a</code> объявлена, но нигде не вызывается — <code>a()</code> нет. Код внутри неё не выполняется. <code>num</code> остаётся <strong>10</strong>.'},

  {id:34, t:'funcs',
   q:'Что выведет console.log(num)? (функция вызвана)',
   code:'let num = 10\nfunction a() { num += 10 }\na()\nconsole.log(num);',
   answer:'20',
   e:'Функция <code>a()</code> вызвана! Внутри неё <code>num += 10</code> изменяет <strong>внешнюю</strong> переменную (замыкание). <code>num</code> = 10+10 = <strong>20</strong>.'},

  {id:35, t:'funcs',
   q:'Что произойдёт? (num объявлена внутри функции)',
   code:'function a() {\n  let num = 10\n  num += 10\n}\na()\nconsole.log(num);',
   answer:'ReferenceError: num is not defined',
   e:'<code>let num</code> внутри функции — <strong>локальная переменная</strong>. Живёт только пока работает функция, потом исчезает. Снаружи переменной <code>num</code> не существует → <strong>ReferenceError</strong>.'},

  {id:36, t:'funcs',
   q:'В чём отличие функций от методов?',
   answer:'Метод — функция внутри объекта, вызывается через точку',
   e:'• <strong>Функция</strong>: сама по себе, вызывается напрямую: <code>sayHi()</code><br>• <strong>Метод</strong>: живёт в объекте, вызывается через точку: <code>объект.sayHi()</code><br>Пример: <code>console.log()</code> — <code>log</code> это метод объекта <code>console</code>.'},

  {id:89, t:'funcs',
   q:'В чём смысл return?',
   answer:'Завершает функцию и возвращает значение туда, где она вызвана',
   e:'<code>return</code> делает две вещи: <strong>1)</strong> прекращает работу функции, <strong>2)</strong> передаёт значение туда, где функция была вызвана. Без return функция возвращает <code>undefined</code>.'},

  {id:22, t:'async',
   q:'Какая команда сохраняет данные в localStorage?',
   answer:'localStorage.setItem("ключ", "значение")',
   e:'<code>localStorage.setItem("ключ", "значение")</code> — записывает. Данные хранятся в браузере бессрочно. Запомни пары: <strong>set → get → remove → clear</strong>.'},

  {id:23, t:'async',
   q:'Какая команда достаёт данные из localStorage?',
   answer:'localStorage.getItem("ключ")',
   e:'<code>localStorage.getItem("ключ")</code> — возвращает строку. Если ключа нет — вернёт <code>null</code>. Данные всегда строки — для объектов нужен <code>JSON.parse</code>.'},

  {id:24, t:'async',
   q:'Какая команда удаляет ВСЕ данные из localStorage?',
   answer:'localStorage.clear()',
   e:'<code>localStorage.clear()</code> — стирает всё. Необратимо! Для одного элемента — <code>localStorage.removeItem("ключ")</code>.'},

  {id:25, t:'async',
   q:'Какая команда удаляет КОНКРЕТНЫЙ элемент из localStorage?',
   answer:'localStorage.removeItem("ключ")',
   e:'<code>localStorage.removeItem("ключ")</code> — удаляет только одну запись по ключу. <code>clear()</code> удаляет всё.'},

  {id:26, t:'async',
   q:'Как хранить объект/массив в localStorage?',
   answer:'JSON.stringify при сохранении, JSON.parse при чтении',
   e:'localStorage хранит <strong>только строки</strong>. Объект напрямую → <code>"[object Object]"</code> — мусор!<br>Сохранить: <code>localStorage.setItem("k", JSON.stringify(obj))</code><br>Прочитать: <code>JSON.parse(localStorage.getItem("k"))</code>'},

  {id:27, t:'async',
   q:'В чём измеряется время в setTimeout и setInterval?',
   answer:'В миллисекундах',
   e:'Всегда <strong>миллисекунды</strong>. 1 секунда = 1000 мс. <code>setTimeout(fn, 1000)</code> — 1 секунда, <code>setTimeout(fn, 500)</code> — полсекунды.'},

  {id:28, t:'async',
   q:'В каком порядке выведутся числа?',
   code:'setTimeout(() => { console.log(1); }, 1000);\nsetTimeout(() => { console.log(2); }, 100);\nconsole.log(3);',
   answer:'3, 2, 1',
   e:'Синхронный код идёт первым → <strong>3</strong>. Потом через 100мс → <strong>2</strong>. Через 1000мс → <strong>1</strong>. Итого: <strong>3, 2, 1</strong>.'},

  {id:30, t:'async',
   q:'Как остановить setInterval / setTimeout?',
   answer:'clearInterval(id) / clearTimeout(id)',
   e:'При создании таймер возвращает ID: <code>const id = setInterval(fn, 1000)</code>. Остановить: <code>clearInterval(id)</code> или <code>clearTimeout(id)</code>. Без сохранения ID — остановить невозможно!'},

  {id:37, t:'dom',
   q:'Какой объект представляет всю HTML-страницу в JS?',
   answer:'document',
   e:'<code>document</code> — объект всей загруженной страницы. Через него ищут элементы: <code>document.getElementById</code>, <code>document.querySelector</code>. <code>window</code> — это сам браузер, <code>document</code> — страница внутри.'},

  {id:38, t:'dom',
   q:'Какой метод ищет элемент по CSS-селектору?',
   answer:'document.querySelector(".class")',
   e:'<code>document.querySelector("селектор")</code> — находит первый подходящий элемент. Принимает любой CSS: <code>".class"</code>, <code>"#id"</code>, <code>"div.active"</code>. Вернёт элемент или <code>null</code>. <code>querySelectorAll</code> — все совпадения.'},

  {id:39, t:'dom',
   q:'Как называется метод подписки на события DOM-элемента?',
   answer:'element.addEventListener("click", fn)',
   e:'<code>addEventListener("тип", функция)</code> — подписываемся на событие. Когда событие произошло — вызывается функция. Можно навесить несколько обработчиков. Убрать: <code>removeEventListener</code>.'},

  {id:40, t:'dom',
   q:'Какие два обязательных параметра у addEventListener?',
   answer:'Тип события и функция-обработчик',
   e:'1) <strong>Тип события</strong> — строка: <code>"click"</code>, <code>"input"</code>, <code>"keydown"</code><br>2) <strong>Функция-обработчик</strong> — что делать когда событие произошло<br>Пример: <code>btn.addEventListener("click", handleClick)</code>'},

  {id:41, t:'dom',
   q:'Какое свойство отвечает за значение поля ввода (input)?',
   answer:'element.value',
   e:'<code>element.value</code> — для input, textarea, select. Читать: <code>let text = input.value</code>. Записывать: <code>input.value = "Привет"</code>. Для текста в div/span — используй <code>textContent</code>.'},

  {id:42, t:'dom',
   q:'Какое свойство отвечает за текстовое содержимое элемента?',
   answer:'element.textContent',
   e:'• <code>textContent</code> — только текст, безопасно<br>• <code>innerHTML</code> — текст + HTML разметка (опасно для ввода пользователя)<br>Для вывода текста — всегда <code>textContent</code>.'},

  {id:43, t:'errors',
   q:'Найди ошибку: .value читается при загрузке страницы',
   code:'const el = document.getElementById("inp").value\nfunction logVal() {\n  out.textContent = el\n}\nbtn.addEventListener("click", logVal)',
   answer:'.value читается один раз при загрузке, а не в момент клика',
   e:'<code>.value</code> прочитан <strong>сразу при загрузке</strong> — поле пустое, <code>el</code> = пустая строка навсегда.<br><strong>Правильно:</strong> сохранить элемент, а <code>.value</code> читать внутри функции при клике.'},

  {id:44, t:'errors',
   q:'Найди ошибку: id с разным регистром',
   code:'// HTML: id="Btn"\nconst btn = document.getElementById("btn")',
   answer:'Регистр id в HTML и JS не совпадает — getElementById вернёт null',
   e:'В HTML: <code>id="Btn"</code> (большая Б). В JS: <code>getElementById("btn")</code> (маленькая б). <code>getElementById</code> чувствителен к регистру → <code>null</code>. Потом <code>null.addEventListener</code> → <strong>TypeError</strong>.'},

  {id:45, t:'errors',
   q:'Найди ошибку: скрипт не подключён к HTML',
   code:'<!-- HTML: нет тега script -->\n/* script.js: */\nbtn.addEventListener("click", logVal)',
   answer:'В HTML отсутствует тег подключения скрипта',
   e:'JS-код правильный, но HTML о нём не знает. Без тега подключения скрипта файл никогда не загрузится. Кнопка есть — но клики не обрабатываются.'},

  {id:46, t:'errors',
   q:'Найди ошибку: input без id',
   code:'<!-- HTML: <input type="text"> (без id!) -->\nconst el = document.getElementById("input")',
   answer:'У input нет атрибута id, getElementById вернёт null',
   e:'У <code>&lt;input&gt;</code> нет атрибута <code>id</code>. <code>getElementById("input")</code> ищет несуществующий id → возвращает <code>null</code>. Потом <code>null.value</code> → <strong>TypeError</strong>.'},

  {id:47, t:'errors',
   q:'Найди ошибку в addEventListener',
   code:'btn.addEventListener("click, logVal")',
   answer:'Оба параметра слиты в одну строку — нужно два отдельных аргумента',
   e:'<code>addEventListener</code> принимает <strong>два отдельных аргумента</strong>. Здесь они слиты в одну строку. Функция-обработчик вообще не передаётся!<br>Правильно: <code>btn.addEventListener("click", logVal)</code>'},

  {id:48, t:'errors',
   q:'Найди ошибку: el вместо el.value',
   code:'function logVal() {\n  out.textContent = el\n}',
   answer:'el — это DOM-элемент, нужно el.value чтобы получить текст',
   e:'<code>el</code> — это объект (HTML-элемент). Если присвоить в <code>textContent</code>, JS превратит его в строку: <code>"[object HTMLInputElement]"</code>.<br>Правильно: <code>out.textContent = el.value</code>'},

  {id:49, t:'errors',
   q:'Найди ошибку: logVal() со скобками в addEventListener',
   code:'btn.addEventListener("click", logVal())',
   answer:'logVal() вызывается сразу при загрузке, а не передаётся как обработчик',
   e:'<code>logVal()</code> со скобками — вызов прямо сейчас. Функция выполнится при загрузке, вернёт <code>undefined</code>. В addEventListener попадает <code>undefined</code> → клики не работают.<br>Правильно: <code>logVal</code> без скобок.'},

  {id:50, t:'errors',
   q:'Найди ошибку: опечатка в названии события',
   code:'btn.addEventListener("clack", logVal)',
   answer:'Опечатка: "clack" не существует, нужно "click"',
   e:'<code>"clack"</code> — несуществующий тип события. Браузер <strong>не выдаёт ошибку</strong>, просто тихо игнорирует. Обработчик навешен, но никогда не сработает. Нужно <strong>"click"</strong>.'},

  {id:51, t:'classes',
   q:'Как называется свойство элемента со списком его CSS-классов?',
   answer:'element.classList',
   e:'<code>classList</code> — объект со списком классов. Удобнее чем <code>className</code> (строка), потому что у него есть методы: <code>add</code>, <code>remove</code>, <code>toggle</code>, <code>contains</code>.'},

  {id:52, t:'classes',
   q:'Как добавить CSS-класс к элементу?',
   answer:'element.classList.add("имя")',
   e:'<code>element.classList.add("имя-класса")</code>. Если класс уже есть — ничего не произойдёт, дублей не будет. Можно добавить несколько: <code>classList.add("one", "two")</code>.'},

  {id:53, t:'classes',
   q:'Как удалить CSS-класс у элемента?',
   answer:'element.classList.remove("имя")',
   e:'<code>element.classList.remove("имя-класса")</code>. Если класса нет — ошибки не будет. Проверить наличие: <code>classList.contains("имя")</code> → true/false.'},

  {id:54, t:'classes',
   q:'Как переключить CSS-класс (toggle)?',
   answer:'element.classList.toggle("имя")',
   e:'<code>element.classList.toggle("имя")</code> — умный переключатель. Есть класс → удалит. Нет → добавит. Идеально для кнопок "показать/скрыть".'},

  {id:55, t:'classes',
   q:'Как изменить конкретное CSS-свойство элемента через JS?',
   answer:'element.style.color = "red"',
   e:'<code>element.style.свойство = "значение"</code> — задаёт inline-стиль. CSS-свойства в camelCase: <code>background-color</code> → <code>backgroundColor</code>, <code>font-size</code> → <code>fontSize</code>.'},

  {id:56, t:'vue-basics',
   q:'Какой вид реактивных переменных используется для одного значения?',
   answer:'ref()',
   e:'<code>ref()</code> оборачивает одно значение: <code>const count = ref(0)</code>. В скрипте через <code>.value</code>: <code>count.value++</code>. В шаблоне <code>.value</code> не нужно: просто <code>{{ count }}</code>.'},

  {id:57, t:'vue-basics',
   q:'Какой вид реактивных переменных используется для группы связанных значений?',
   answer:'reactive()',
   e:'<code>reactive()</code> делает реактивным целый объект: <code>const user = reactive({ name: "Иван", age: 20 })</code>. Обращение без .value: <code>user.name = "Вася"</code>.'},

  {id:58, t:'vue-basics',
   q:'Какой вид реактивных переменных вычисляется на основе других?',
   answer:'computed()',
   e:'<code>computed()</code> — вычисляемое значение. Принимает функцию, возвращает результат. Пример: <code>const double = computed(() => count.value * 2)</code>. Автоматически пересчитывается когда зависимости изменились.'},

  {id:59, t:'vue-basics',
   q:'При каком условии computed() пересчитывается?',
   answer:'Когда изменяется хотя бы одна реактивная переменная внутри него',
   e:'Vue отслеживает какие ref/reactive используются внутри computed. Изменилась любая из них → пересчитается. Не изменилась → вернёт кеш.'},

  {id:60, t:'vue-basics',
   q:'Что нужно сделать перед использованием ref, reactive, computed?',
   answer:'Импортировать из "vue": import { ref } from "vue"',
   e:'Нужно импортировать из пакета vue:<br><code>import { ref, reactive, computed } from "vue"</code><br>Без этого → ошибка "ref is not defined".'},

  {id:61, t:'vue-basics',
   q:'Как в скрипте обращаться к ref-переменным?',
   answer:'Через .value: count.value++',
   e:'В скрипте ref — это обёртка, значение живёт в <code>.value</code>: <code>count.value++</code>. В шаблоне Vue автоматически разворачивает .value → просто <code>{{ count }}</code>.'},

  {id:62, t:'vue-basics',
   q:'Как в скрипте обращаться к reactive-переменным?',
   answer:'Напрямую через свойства: state.count++',
   e:'<code>reactive</code> возвращает Proxy-объект, без .value: <code>state.count++</code>. <strong>Важно:</strong> не деструктурировать — <code>const { count } = state</code> потеряет реактивность!'},

  {id:63, t:'vue-basics',
   q:'Как вывести значение переменной в шаблон Vue?',
   answer:'{{ значение }} — двойные фигурные скобки',
   e:'Двойные фигурные скобки <code>{{ }}</code> — интерполяция в Vue. <code>{{ name }}</code> — вставит значение переменной name. Обновляется реактивно автоматически.'},

  {id:64, t:'vue-basics',
   q:'Как называется атрибут начинающийся с "v-"?',
   answer:'Директива',
   e:'<strong>Директива</strong> — специальный атрибут Vue. Примеры: <code>v-if</code>, <code>v-for</code>, <code>v-model</code>, <code>v-bind</code> (или <code>:</code>), <code>v-on</code> (или <code>@</code>).'},

  {id:65, t:'vue-basics',
   q:'Как получить значение поля ввода в Vue?',
   answer:'v-model — создаёт двустороннюю привязку',
   e:'<code>v-model</code> — двустороннее связывание. Изменил поле → переменная обновилась. Изменилась переменная → поле обновилось. <code>&lt;input v-model="name"&gt;</code> + <code>const name = ref("")</code>.'},

  {id:66, t:'vue-basics',
   q:'Что окажется в поле ввода если стоит v-model="a" и value="Пока", а a = ref("Привет")?',
   answer:'"Привет" — v-model побеждает статический value',
   e:'<code>v-model</code> всегда побеждает статический <code>value</code>. Связывает поле с переменной <code>a = "Привет"</code>. Статический <code>value="Пока"</code> игнорируется.'},

  {id:67, t:'vue-basics',
   q:'Какие атрибуты используются для условной отрисовки?',
   answer:'v-if, v-else-if, v-else и v-show',
   e:'• <code>v-if</code> — добавляет/убирает элемент из DOM<br>• <code>v-else-if</code>, <code>v-else</code> — ветви<br>• <code>v-show</code> — скрывает через display:none, элемент остаётся в DOM'},

  {id:68, t:'vue-basics',
   q:'Главное условие при использовании v-if / v-else-if / v-else?',
   answer:'Должны стоять подряд как соседние элементы без разрывов',
   e:'Между <code>v-if</code>, <code>v-else-if</code> и <code>v-else</code> не должно быть <strong>никаких других элементов</strong>. Вставишь что-то между — Vue не поймёт связь, <code>v-else</code> сломается.'},

  {id:69, t:'vue-basics',
   q:'Как создать HTML-элементы для каждого элемента списка?',
   answer:'v-for="item in items"',
   e:'<code>v-for</code>: <code>&lt;li v-for="item in items"&gt;{{ item }}&lt;/li&gt;</code>. С индексом: <code>v-for="(item, index) in items"</code>. Добавляй <code>:key</code> для оптимизации.'},

  {id:70, t:'vue-basics',
   q:'Какие три части объекта можно получить в v-for при переборе объекта?',
   answer:'value, key, index',
   e:'При переборе объекта: <code>v-for="(value, key, index) in object"</code> — значение, имя свойства, порядковый номер. Массив: <code>v-for="(item, index) in array"</code>.'},

  {id:71, t:'vue-basics',
   q:'С какими типами данных работает v-for?',
   answer:'Массив, объект, число, строка',
   e:'<code>v-for</code> перебирает: массив, объект, число (<code>v-for="n in 5"</code> → 1..5), строку посимвольно.'},

  {id:72, t:'vue-comp',
   q:'Как отобразить один компонент внутри другого?',
   answer:'Импортировать и использовать как тег в шаблоне',
   e:'1. <code>import MyComponent from "./MyComponent.vue"</code><br>2. <code>&lt;MyComponent /&gt;</code> в шаблоне. При <code>&lt;script setup&gt;</code> импортированный компонент доступен сразу.'},

  {id:73, t:'vue-comp',
   q:'Как называются два компонента когда один вызван внутри второго?',
   answer:'Родительский (parent) и дочерний (child)',
   e:'Содержит — <strong>родитель (parent)</strong>. Вставлен — <strong>дочерний (child)</strong>. Данные: родитель → ребёнок через <code>props</code>. События: ребёнок → родитель через <code>emit</code>.'},

  {id:74, t:'vue-comp',
   q:'Что используется для передачи данных из родителя в дочерний компонент?',
   answer:'props',
   e:'<strong>Props</strong> — данные которые родитель передаёт ребёнку. Как аргументы функции. Однонаправленные: родитель → ребёнок. Изменять пропсы внутри дочернего — плохая практика!'},

  {id:75, t:'vue-comp',
   q:'Два шага для передачи данных из родителя в дочерний',
   answer:'1) :атрибут на теге дочернего 2) defineProps в дочернем',
   e:'1. Родитель: <code>&lt;Child :data="myValue" /&gt;</code><br>2. Дочерний: <code>const props = defineProps(["data"])</code> и используем <code>props.data</code>.'},

  {id:76, t:'vue-comp',
   q:'Что используется для отправки события из дочернего компонента в родительский?',
   answer:'emit + defineEmits',
   e:'<code>emit</code> — генерация пользовательского события. Используется с <code>defineEmits</code>: объявляем события, вызываем <code>emit("имя", данные)</code>. Родитель слушает: <code>@имяСобытия="обработчик"</code>.'},

  {id:77, t:'vue-comp',
   q:'Три шага для передачи данных от дочернего к родителю',
   answer:'1) defineEmits 2) emit("event", data) 3) @event в родителе',
   e:'1. Дочерний: <code>const emit = defineEmits(["eventName"])</code><br>2. Вызвать: <code>emit("eventName", данные)</code><br>3. Родитель: <code>&lt;Child @event-name="handler" /&gt;</code>'},

  {id:78, t:'vue-router',
   q:'Чем отличаются useRouter() и useRoute()?',
   answer:'useRouter — для навигации, useRoute — для чтения текущего маршрута',
   e:'• <code>useRouter()</code> → <code>router.push("/path")</code> — действия, переходы<br>• <code>useRoute()</code> → <code>route.params.id</code> — читаем текущий адрес<br>Аналогия: router — руль, route — GPS.'},

  {id:79, t:'vue-router',
   q:'Какие три поля обязательны при создании маршрута в роутере?',
   answer:'path, name, component',
   e:'• <code>path</code>: URL, например <code>"/about"</code><br>• <code>name</code>: имя для навигации через <code>router.push({ name: "about" })</code><br>• <code>component</code>: какой компонент показать'},

  {id:80, t:'vue-router',
   q:'Как сделать один маршрут вложенным в другой?',
   answer:'Добавить children в родительский маршрут, в компоненте — router-view. Путь дочернего без начального /',
   e:'В роутере: <code>{ path: "/parent", children: [{ path: "child", component: Child }] }</code>. В компоненте родителя: <code>&lt;router-view /&gt;</code>.<br><strong>Нюанс:</strong> путь дочернего <code>"child"</code>, а не <code>"/child"</code>!'},

  {id:81, t:'vue-router',
   q:'Как указать динамическую часть маршрута?',
   answer:'path: "/user/:id" — двоеточие перед именем',
   e:'Двоеточие перед именем — динамический параметр: <code>path: "/user/:id"</code>. Тогда <code>/user/1</code>, <code>/user/42</code>, <code>/user/ivan</code> — все совпадут. Значение через <code>route.params.id</code>.'},

  {id:82, t:'vue-router',
   q:'Как получить динамический параметр маршрута в компоненте?',
   answer:'useRoute().params.id',
   e:'<code>const route = useRoute()</code>, затем <code>route.params.id</code>. Имя параметра берётся из path (<code>:id</code>). Для query (<code>?q=hello</code>) — <code>route.query.q</code>.'},

  {id:83, t:'vue-router',
   q:'Какой метод выполняется перед каждым переходом по маршруту?',
   answer:'router.beforeEach((to, from) => {})',
   e:'<code>router.beforeEach((to, from) => { ... })</code> — вызывается перед каждым переходом. <code>to</code> — куда, <code>from</code> — откуда. Вернуть false → отменить. Используется для проверки авторизации.'},

  {id:84, t:'vue-router',
   q:'Для чего нужны мета-поля маршрута?',
   answer:'Для произвольных данных маршрута, например ролей доступа',
   e:'<code>meta</code> — объект с любыми данными: <code>{ path: "/admin", meta: { requiresAuth: true } }</code>. В beforeEach проверяем: <code>if(to.meta.requiresAuth && !isLoggedIn) return "/login"</code>.'},

  {id:85, t:'vue-composables',
   q:'Для чего создаются composables-файлы?',
   answer:'Для переиспользуемой реактивной логики в разных компонентах',
   e:'Composable — функция (useЧтоТо), которая содержит реактивную логику. Вместо копипаста одних и тех же ref/функций в разные компоненты — выносишь в один файл и импортируешь.'},

  {id:86, t:'vue-composables',
   q:'Что обязательно должно быть в composable-файле?',
   answer:'Функция use..., создающая реактивные данные и возвращающая их через return',
   e:'<code>export function useCounter() {<br>&nbsp;&nbsp;const count = ref(0)<br>&nbsp;&nbsp;function increment() { count.value++ }<br>&nbsp;&nbsp;return { count, increment }<br>}</code><br>Обязательно <strong>return</strong>!'},

  {id:87, t:'vue-composables',
   q:'Как использовать переменную из composable в компоненте?',
   answer:'Импортировать функцию, вызвать, деструктурировать результат',
   e:'<code>import { useCounter } from "./composables/useCounter"</code><br><code>const { count, increment } = useCounter()</code><br>Главное — вызвать со скобками (<code>useCounter()</code>) и забрать нужные значения.'},

  {id:88, t:'vue-composables',
   q:'Как изменить переменную внутри composable из другого компонента?',
   answer:'Только через функции, которые сам composable предоставляет',
   e:'Менять данные composable напрямую снаружи — плохая практика. Правильно: composable сам предоставляет функции изменения. Ты вызываешь <code>increment()</code> — он сам меняет <code>count</code>.'},

  {id:90, t:'vue-composables',
   q:'Какая команда создаёт новый Vue-проект?',
   answer:'npm create vue@latest',
   e:'<code>npm create vue@latest</code> — официальная команда для Vue 3. После: <code>cd имя</code> → <code>npm install</code> → <code>npm run dev</code>.'},
];

// ═══════════════════════════════════════════════
//  HINT TAGS
// ═══════════════════════════════════════════════
const HINTS = [
  'forEach','localStorage','ref','emit','computed',
  'addEventListener','classList','useRouter','props',
  'querySelector','setTimeout','v-model','v-for',
  'defineEmits','return','const','while','beforeEach',
];

// ═══════════════════════════════════════════════
//  SEARCH LOGIC
// ═══════════════════════════════════════════════
function search(raw) {
  const words = raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  // score each question by how many words match
  const scored = Q.map(item => {
    const haystack = [
      item.q,
      item.answer,
      item.e || '',
      item.code || '',
      TOPICS[item.t] || '',
    ].join(' ').toLowerCase();

    const matchCount = words.filter(w => haystack.includes(w)).length;
    return { item, matchCount };
  });

  return scored
    .filter(s => s.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)
    .map(s => s.item);
}

function highlight(text, term) {
  if (!term) return esc(text);
  const words = term.trim().split(/\s+/).filter(Boolean);
  let result = esc(text);
  words.forEach(w => {
    const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escaped})`, 'gi');
    result = result.replace(re, '<mark>$1</mark>');
  });
  return result;
}

function esc(s) {
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;');
}

// ═══════════════════════════════════════════════
//  RENDER
// ═══════════════════════════════════════════════
function render(results, term) {
  const container = document.getElementById('results');
  const empty = document.getElementById('empty');
  const stats = document.getElementById('stats-bar');
  const hint = document.getElementById('hint');

  if (!term) {
    container.innerHTML = '';
    empty.style.display = 'none';
    stats.innerHTML = '';
    hint.style.display = 'block';
    return;
  }

  hint.style.display = 'none';

  if (results.length === 0) {
    container.innerHTML = '';
    empty.style.display = 'block';
    stats.innerHTML = 'Ничего не найдено по запросу «<span>' + esc(term) + '</span>»';
    return;
  }

  empty.style.display = 'none';
  stats.innerHTML = 'Найдено: <span>' + results.length + '</span> ' + plural(results.length, 'билет', 'билета', 'билетов') + ' по запросу «<span>' + esc(term) + '</span>»';

  container.innerHTML = results.map(item => {
    const topicName = TOPICS[item.t] || item.t;
    const codeBlock = item.code
      ? `<div class="card-code">${highlight(item.code, term)}</div>`
      : '';
    return `
      <div class="result-card">
        <div class="card-top">
          <span class="card-id">Билет #${item.id}</span>
          <span class="card-topic">${esc(topicName)}</span>
        </div>
        <div class="card-q">${highlight(item.q, term)}</div>
        ${codeBlock}
        <div class="card-answer-label">✅ Ответ</div>
        <div class="card-answer">${highlight(item.answer, term)}</div>
        <div class="card-explain">${item.e || ''}</div>
      </div>`;
  }).join('');
}

function plural(n, one, few, many) {
  const mod10 = n % 10, mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

// ═══════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════
(function init() {
  // hint tags
  const tagsEl = document.getElementById('hint-tags');
  HINTS.forEach(h => {
    const tag = document.createElement('span');
    tag.className = 'hint-tag';
    tag.textContent = h;
    tag.onclick = () => {
      document.getElementById('search-input').value = h;
      handleInput(h);
    };
    tagsEl.appendChild(tag);
  });

  // input
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-btn');

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const val = input.value;
    clearBtn.classList.toggle('show', val.length > 0);
    timer = setTimeout(() => handleInput(val), 120);
  });

  input.focus();
})();

function handleInput(val) {
  const results = search(val);
  render(results, val.trim());
}

function clearSearch() {
  const input = document.getElementById('search-input');
  input.value = '';
  document.getElementById('clear-btn').classList.remove('show');
  render([], '');
  input.focus();
}
