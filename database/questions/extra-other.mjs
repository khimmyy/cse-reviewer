// Extra Analytical, Numerical, Clerical and General Information questions, appended to the sections of the
// same id. Conventions as in more-questions.mjs; math items carry `calc` (or `seq`/`next`) checked by the build.

const q = (stem, opts, extra = {}) => ({ stem, opts, ...extra });
const analogy = (a, b, c, opts) => q(`${a.toUpperCase()} : ${b.toUpperCase()} :: ${c.toUpperCase()} : ______`, opts);
const filing = (names, pick) => ({ filing: true, names, pick });
const peso = (n) => '₱' + n.toLocaleString('en-US');
const num = (n) => n.toLocaleString('en-US');
const neg = (n) => String(n).replace('-', '−');
// a/b reduced, written as a mixed number when larger than 1, e.g. 35/8 -> "4 3/8"
const frac = (a, b) => {
  const g = (x, y) => (y ? g(y, x % y) : x);
  const d = g(a, b); a /= d; b /= d;
  if (b === 1) return String(a);
  return a > b ? `${Math.floor(a / b)} ${a % b}/${b}` : `${a}/${b}`;
};
const table = (head, rows) => '<div class="tw"><table><thead><tr>' + head.map((h) => `<th>${h}</th>`).join('') + '</tr></thead><tbody>'
  + rows.map((r) => '<tr>' + r.map((c) => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';

const sales = { January: 12000, February: 15000, March: 18000, April: 9000, May: 21000 };
const staff = { Administration: [12, 18], Finance: [8, 12], Engineering: [25, 5], 'Human Resources': [3, 7] };
const staffTotal = Object.values(staff).reduce((a, [m, f]) => a + m + f, 0);
const femaleTotal = Object.values(staff).reduce((a, [, f]) => a + f, 0);

export default {
  'word-analogy': {
    items: [
      analogy('bread', 'bakery', 'medicine', ['pharmacy', 'hospital', 'doctor', 'bottle']),
      analogy('finger', 'hand', 'toe', ['foot', 'shoe', 'nail', 'knee']),
      analogy('king', 'queen', 'prince', ['princess', 'palace', 'crown', 'throne']),
      analogy('tired', 'sleep', 'hungry', ['eat', 'food', 'stomach', 'cook']),
      analogy('teacher', 'educate', 'doctor', ['heal', 'hospital', 'medicine', 'nurse']),
      analogy('lion', 'pride', 'wolf', ['pack', 'flock', 'herd', 'school']),
      analogy('painter', 'brush', 'writer', ['pen', 'book', 'story', 'library']),
      analogy('Monday', 'Tuesday', 'January', ['February', 'December', 'month', 'year']),
      analogy('sun', 'day', 'moon', ['night', 'star', 'sky', 'month']),
      analogy('bee', 'hive', 'bird', ['nest', 'tree', 'egg', 'wing']),
      analogy('sculptor', 'statue', 'architect', ['building', 'blueprint', 'engineer', 'ruler']),
      analogy('ice', 'cold', 'fire', ['hot', 'smoke', 'wood', 'red']),
      analogy('scissors', 'cut', 'broom', ['sweep', 'dust', 'floor', 'handle']),
      analogy('kilogram', 'weight', 'meter', ['length', 'scale', 'tape', 'speed']),
      analogy('fish', 'swim', 'bird', ['fly', 'nest', 'feather', 'sing']),
      analogy('map', 'direction', 'dictionary', ['meaning', 'book', 'page', 'author']),
      analogy('seed', 'sow', 'crop', ['harvest', 'field', 'farmer', 'rain']),
      analogy('orange', 'fruit', 'carrot', ['vegetable', 'orange', 'soup', 'salad']),
      analogy('ocean', 'water', 'desert', ['sand', 'camel', 'heat', 'cactus']),
      analogy('governor', 'province', 'mayor', ['city', 'council', 'vote', 'office']),
      analogy('happy', 'sad', 'rich', ['poor', 'money', 'wealthy', 'famous']),
      analogy('chef', 'kitchen', 'farmer', ['field', 'tractor', 'rice', 'market']),
      analogy('paper', 'tree', 'glass', ['sand', 'window', 'bottle', 'clear']),
      analogy('tooth', 'chew', 'nose', ['smell', 'face', 'eye', 'mouth']),
      analogy('author', 'reader', 'speaker', ['listener', 'microphone', 'speech', 'stage']),
    ],
  },
  'assumptions-conclusions': {
    items: [
      q('All licensed teachers passed the board exam. Carlo is a licensed teacher. Which must be true?', ['Carlo passed the board exam.', 'Carlo teaches in a public school.', 'Everyone who passed the board exam is a teacher.', 'Carlo will take the exam again.']),
      q('No employee may leave before 5 p.m. without permission. Rosa, an employee, left at 3 p.m. and followed the rule. Which must be true?', ['Rosa had permission.', 'Rosa broke the rule.', 'Rosa is not an employee.', 'Rosa leaves early every day.']),
      q('Some doctors are researchers. No researcher is lazy. Which must be true?', ['Some doctors are not lazy.', 'All doctors are researchers.', 'No doctor is lazy.', 'Some researchers are lazy.']),
      q('If the power fails, the hospital uses its generator. The hospital is using its generator. Which is true?', ['It cannot be determined whether the power failed.', 'The power failed.', 'The power did not fail.', 'The generator is broken.']),
      q('If Leo reviews, he will pass. Leo did not pass. Which must be true?', ['Leo did not review.', 'Leo reviewed.', 'The exam was too hard.', 'Leo will pass next time.']),
      q('All squares are rectangles. All rectangles have four sides. Which must be true?', ['All squares have four sides.', 'All four-sided figures are squares.', 'Some rectangles are not squares.', 'No square is a rectangle.']),
      q('Either the report is late or the printer is broken. The report is not late. Which must be true?', ['The printer is broken.', 'The printer works.', 'The report is late.', 'Both are true.']),
      q('“Bring an umbrella; the forecast says it will rain this afternoon.” This advice assumes that', ['the forecast is reasonably reliable', 'it is raining now', 'umbrellas are cheap', 'the listener has no raincoat']),
      q('“Apply early, because the exam slots fill up quickly.” This advice assumes that', ['the number of exam slots is limited', 'the exam is easy', 'everyone will pass', 'late applicants are fined']),
      q('“The city should build bike lanes to reduce traffic.” This proposal assumes that', ['some people would bike instead of drive if there were bike lanes', 'everyone owns a bicycle', 'cars will be banned', 'bike lanes cost nothing']),
      q('A store says its sales rose after it ran a new ad, so the ad worked. Which statement most WEAKENS this claim?', ['Sales rose just as much at branches that did not run the ad.', 'The ad was shown on television.', 'Customers liked the ad’s music.', 'The ad was cheaper than last year’s.']),
      q('“Washing hands reduces illness, so schools should install more sinks.” Which statement most STRENGTHENS this argument?', ['Schools that added sinks recorded fewer absences due to illness.', 'Sinks are expensive to install.', 'Some students forget to wash their hands.', 'Soap comes in many scents.']),
      q('Ana is older than Ben. Ben is older than Carla. Which must be true?', ['Ana is older than Carla.', 'Carla is older than Ana.', 'Ben is the oldest.', 'Carla is older than Ben.']),
      q('Mark is taller than Liza. Liza is taller than Joy. Joy is taller than Ned. Who is the shortest?', ['Ned', 'Joy', 'Liza', 'Mark']),
      q('All passers received certificates. Some certificate holders work in government. Which must be true?', ['None of the other three conclusions necessarily follows.', 'Some passers work in government.', 'All passers work in government.', 'No passer works in government.']),
      q('Only members may borrow books from the library. Tom borrowed a book. Which must be true?', ['Tom is a member.', 'Tom works at the library.', 'All members borrowed books.', 'Tom returned the book late.']),
      q('If the office is closed, the lights are off. The lights are on. Which must be true?', ['The office is not closed.', 'The office is closed.', 'The lights are broken.', 'Nobody is in the office.']),
      q('Every manager attended the training. Ella did not attend the training. Which must be true?', ['Ella is not a manager.', 'Ella is a manager.', 'Ella was absent from work.', 'The training was cancelled.']),
      q('In a row of houses, the red house is left of the blue house, and the green house is right of the blue house. Which must be true?', ['The red house is left of the green house.', 'The green house is left of the red house.', 'The blue house is at the end of the row.', 'The red house is next to the green house.']),
      q('Fewer students got sick after the canteen began serving vegetables, so someone concludes that the vegetables caused it. This conclusion assumes that', ['no other major change affected students’ health at that time', 'students dislike vegetables', 'the canteen is the only one in town', 'vegetables are expensive']),
      q('Some clerks are typists. All typists use computers. Which must be true?', ['Some clerks use computers.', 'All clerks use computers.', 'No clerk uses a computer.', 'All computer users are typists.']),
      q('Ana says, “All the files are in the cabinet.” One of the files was found on the desk. Which must be true?', ['Ana’s statement is false.', 'Ana moved the file.', 'The cabinet is empty.', 'The file on the desk is a copy.']),
    ],
  },
  'data-interpretation': {
    groups: {
      t3: { title: 'Table 3. Monthly sales of a sari-sari store', html: table(['Month', 'Sales'], Object.entries(sales).map(([m, v]) => [m, peso(v)])) },
      t4: { title: 'Table 4. Employees of a city office by department', html: table(['Department', 'Male', 'Female'], Object.entries(staff).map(([d, [m, f]]) => [d, m, f])) },
    },
    items: [
      q('In which month were sales lowest?', ['April', 'January', 'March', 'February'], { g: 't3', calc: () => Object.entries(sales).sort((a, b) => a[1] - b[1])[0][0] }),
      q('What were the total sales from January to May?', [peso(75000), peso(70000), peso(78000), peso(81000)], { g: 't3', calc: () => peso(Object.values(sales).reduce((a, b) => a + b, 0)) }),
      q('By what percent did sales increase from January to February?', ['25%', '20%', '30%', '3%'], { g: 't3', calc: () => (sales.February - sales.January) / sales.January * 100 + '%' }),
      q('What were the average monthly sales?', [peso(15000), peso(14000), peso(16000), peso(18000)], { g: 't3', calc: () => peso(Object.values(sales).reduce((a, b) => a + b, 0) / 5) }),
      q('How much higher were sales in May than in March?', [peso(3000), peso(2000), peso(6000), peso(12000)], { g: 't3', calc: () => peso(sales.May - sales.March) }),
      q('How many employees does the office have in all?', ['90', '80', '100', '85'], { g: 't4', calc: () => staffTotal }),
      q('Which department has the most female employees?', ['Administration', 'Finance', 'Engineering', 'Human Resources'], { g: 't4', calc: () => Object.entries(staff).sort((a, b) => b[1][1] - a[1][1])[0][0] }),
      q('About what percent of all employees are female?', ['46.7%', '42%', '53.3%', '40.5%'], { g: 't4', calc: () => (Math.round(femaleTotal / staffTotal * 1000) / 10) + '%' }),
      q('What is the ratio of male to female employees in Engineering?', ['5 : 1', '1 : 5', '25 : 1', '4 : 1'], { g: 't4', calc: () => `${staff.Engineering[0] / 5} : ${staff.Engineering[1] / 5}` }),
      q('What fraction of all employees work in Human Resources?', ['1/9', '1/10', '1/8', '7/90'], { g: 't4', calc: () => frac(staff['Human Resources'][0] + staff['Human Resources'][1], staffTotal) }),
    ],
  },

  'basic-operations': {
    items: [
      q('9,045 − 3,768 = ?', ['5,277', '5,377', '6,277', '5,287'], { calc: () => num(9045 - 3768) }),
      q('326 × 17 = ?', ['5,542', '5,442', '5,642', '5,532'], { calc: () => num(326 * 17) }),
      q('4,368 ÷ 12 = ?', ['364', '346', '374', '436'], { calc: () => 4368 / 12 }),
      q('5/6 − 1/4 = ?', ['7/12', '5/12', '1/2', '2/3'], { calc: () => frac(5 * 4 - 1 * 6, 24) }),
      q('3/5 ÷ 9/10 = ?', ['2/3', '27/50', '3/2', '1/3'], { calc: () => frac(3 * 10, 5 * 9) }),
      q('1.2 + 3.45 + 0.065 = ?', ['4.715', '4.615', '5.165', '4.751'], { calc: () => (1200 + 3450 + 65) / 1000 }),
      q('6.4 ÷ 0.08 = ?', ['80', '8', '0.8', '800'], { calc: () => 640 / 8 }),
      q('What is 35% of 260?', ['91', '81', '96', '87'], { calc: () => 260 * 35 / 100 }),
      q('18 is what percent of 72?', ['25%', '18%', '40%', '4%'], { calc: () => 18 / 72 * 100 + '%' }),
      q('4² × 2³ = ?', ['128', '48', '64', '256'], { calc: () => 4 ** 2 * 2 ** 3 }),
      q('(12 + 8) ÷ 4 × 3 = ?', ['15', '5/3', '14', '20'], { calc: () => (12 + 8) / 4 * 3 }),
      q('−15 + 7 − (−4) = ?', ['−4', '−12', '4', '−26'], { calc: () => neg(-15 + 7 - (-4)) }),
      q('Express 7/8 as a decimal.', ['0.875', '0.78', '0.87', '0.825'], { calc: () => 7 / 8 }),
      q('Express 0.45 as a fraction in lowest terms.', ['9/20', '45/10', '4/9', '9/2'], { calc: () => frac(45, 100) }),
      q('What is the least common multiple (LCM) of 8, 12 and 15?', ['120', '60', '240', '360'], { calc: () => { for (let n = 1; ; n++) if (n % 8 === 0 && n % 12 === 0 && n % 15 === 0) return n; } }),
      q('What is the greatest common factor (GCF) of 84 and 126?', ['42', '14', '21', '6'], { calc: () => { for (let n = 84; n > 0; n--) if (84 % n === 0 && 126 % n === 0) return n; } }),
      q('√(49 × 16) = ?', ['28', '56', '784', '23'], { calc: () => Math.sqrt(49 * 16) }),
      q('Round 58,649 to the nearest thousand.', ['59,000', '58,000', '58,600', '58,700'], { calc: () => num(Math.round(58649 / 1000) * 1000) }),
      q('What is 2/5 of 350?', ['140', '70', '175', '210'], { calc: () => 350 * 2 / 5 }),
      q('1 3/4 + 2 5/8 = ?', ['4 3/8', '3 8/12', '4 1/4', '3 3/8'], { calc: () => frac(14 + 21, 8) }),
    ],
  },
  'number-series': {
    items: [
      q('5, 10, 20, 40, ___', ['80', '60', '50', '100'], { seq: [5, 10, 20, 40], next: (s) => s.at(-1) * 2 }),
      q('1, 2, 4, 7, 11, ___', ['16', '15', '14', '18'], { note: 'The differences are 1, 2, 3, 4, then 5.', seq: [1, 2, 4, 7, 11], next: (s) => s.at(-1) + s.length }),
      q('64, 32, 16, 8, ___', ['4', '2', '0', '6'], { seq: [64, 32, 16, 8], next: (s) => s.at(-1) / 2 }),
      q('2, 5, 10, 17, 26, ___', ['37', '35', '36', '39'], { note: 'Each term is n² + 1.', seq: [2, 5, 10, 17, 26], next: (s) => (s.length + 1) ** 2 + 1 }),
      q('3, 9, 27, 81, ___', ['243', '162', '108', '324'], { seq: [3, 9, 27, 81], next: (s) => s.at(-1) * 3 }),
      q('50, 47, 44, 41, ___', ['38', '37', '39', '36'], { seq: [50, 47, 44, 41], next: (s) => s.at(-1) - 3 }),
      q('1, 4, 3, 6, 5, ___', ['8', '7', '4', '9'], { note: 'The pattern alternates +3 and −1.', seq: [1, 4, 3, 6, 5], next: (s) => s.at(-1) + 3 }),
      q('2, 6, 12, 20, 30, ___', ['42', '40', '36', '44'], { note: 'Each term is n × (n + 1).', seq: [2, 6, 12, 20, 30], next: (s) => (s.length + 1) * (s.length + 2) }),
      q('1, 2, 6, 24, 120, ___', ['720', '240', '600', '144'], { note: 'Multiply by 2, 3, 4, 5, then 6.', seq: [1, 2, 6, 24, 120], next: (s) => s.at(-1) * (s.length + 1) }),
      q('10, 13, 19, 28, 40, ___', ['55', '52', '53', '58'], { note: 'The differences are 3, 6, 9, 12, then 15.', seq: [10, 13, 19, 28, 40], next: (s) => s.at(-1) + 3 * s.length }),
      q('4, 8, 6, 12, 10, ___', ['20', '14', '8', '16'], { note: 'The pattern alternates ×2 and −2.', seq: [4, 8, 6, 12, 10], next: (s) => s.at(-1) * 2 }),
      q('1, 3, 7, 13, 21, ___', ['31', '29', '30', '33'], { note: 'The differences are 2, 4, 6, 8, then 10.', seq: [1, 3, 7, 13, 21], next: (s) => s.at(-1) + 2 * s.length }),
      q('96, 48, 24, 12, ___', ['6', '4', '8', '3'], { seq: [96, 48, 24, 12], next: (s) => s.at(-1) / 2 }),
      q('11, 22, 33, 44, ___', ['55', '54', '66', '45'], { seq: [11, 22, 33, 44], next: (s) => s.at(-1) + 11 }),
      q('2, 3, 6, 11, 18, ___', ['27', '25', '26', '29'], { note: 'The differences are 1, 3, 5, 7, then 9.', seq: [2, 3, 6, 11, 18], next: (s) => s.at(-1) + 2 * s.length - 1 }),
      q('81, 64, 49, 36, ___', ['25', '27', '24', '16'], { seq: [81, 64, 49, 36], next: (s) => (9 - s.length) ** 2 }),
      q('5, 6, 8, 11, 15, ___', ['20', '19', '21', '18'], { note: 'The differences are 1, 2, 3, 4, then 5.', seq: [5, 6, 8, 11, 15], next: (s) => s.at(-1) + s.length }),
    ],
  },
  'word-problems': {
    items: [
      q('Three ballpens cost ₱45. How much do eight ballpens cost?', [peso(120), peso(135), peso(105), peso(360)], { calc: () => peso(45 / 3 * 8) }),
      q('A train travels 360 km at 90 km per hour. How many hours does the trip take?', ['4', '3', '4.5', '5'], { calc: () => 360 / 90 }),
      q('Eighteen workers can finish a job in 10 days. At the same rate, how many days will 12 workers need?', ['15', '12', '6.7', '20'], { calc: () => 18 * 10 / 12 }),
      q('The price of a kilo of fish rose from ₱80 to ₱100. What is the percent increase?', ['25%', '20%', '80%', '125%'], { calc: () => (100 - 80) / 80 * 100 + '%' }),
      q('An employee earns ₱25,000 a month and 12% is deducted. What is the take-home pay?', [peso(22000), peso(22500), peso(21000), peso(3000)], { calc: () => peso(25000 * 0.88) }),
      q('A lot measures 15 m by 8 m. Fencing costs ₱120 per meter. How much will it cost to fence the whole lot?', [peso(5520), peso(14400), peso(2760), peso(5280)], { calc: () => peso(2 * (15 + 8) * 120) }),
      q('The sum of two numbers is 50 and their difference is 14. What is the larger number?', ['32', '36', '18', '25'], { calc: () => (50 + 14) / 2 }),
      q('Juan is 5 years older than Pedro. The sum of their ages is 41. How old is Pedro?', ['18', '23', '20', '16'], { calc: () => (41 - 5) / 2 }),
      q('₱10,000 is invested at 5% simple interest a year. How much is in the account after 4 years?', [peso(12000), peso(2000), peso(12155), peso(10500)], { calc: () => peso(10000 * (1 + 0.05 * 4)) }),
      q('The average of 85, 90, 78 and a fourth score is 86. What is the fourth score?', ['91', '86', '89', '95'], { calc: () => 86 * 4 - (85 + 90 + 78) }),
      q('On a map, 1 cm stands for 5 km. How far apart are two towns that are 7.5 cm apart on the map?', ['37.5 km', '35 km', '12.5 km', '75 km'], { calc: () => 7.5 * 5 + ' km' }),
      q('A 1,200-liter tank is 3/4 full. How many liters are needed to fill it?', ['300', '900', '400', '250'], { calc: () => 1200 / 4 }),
      q('In a class of 50, 30% are boys. How many girls are there?', ['35', '15', '30', '20'], { calc: () => 50 * 0.7 }),
      q('A car uses 8 liters of fuel per 100 km. How many liters does it need for 350 km?', ['28', '24', '35', '32'], { calc: () => 350 / 100 * 8 }),
      q('An item costs ₱450 before 12% VAT. How much is it with VAT?', [peso(504), peso(462), peso(396), peso(540)], { calc: () => peso(450 * 1.12) }),
      q('Two buses leave the same terminal in opposite directions at 60 km/h and 80 km/h. How far apart are they after 3 hours?', ['420 km', '60 km', '240 km', '140 km'], { calc: () => (60 + 80) * 3 + ' km' }),
      q('A mother is four times as old as her daughter. In 5 years, she will be three times as old. How old is the daughter now?', ['10', '5', '15', '8'], { calc: () => { for (let d = 1; d < 100; d++) if (4 * d + 5 === 3 * (d + 5)) return d; } }),
      q('A family buys 20 kg of rice at ₱52 per kg and 3 kg of sugar at ₱80 per kg. How much do they pay?', [peso(1280), peso(1040), peso(1340), peso(1180)], { calc: () => peso(20 * 52 + 3 * 80) }),
      q('How many minutes are there from 9:45 a.m. to 1:20 p.m.?', ['215', '205', '235', '195'], { calc: () => (13 * 60 + 20) - (9 * 60 + 45) }),
      q('The sum of three consecutive odd integers is 81. What is the smallest?', ['25', '27', '23', '29'], { calc: () => 81 / 3 - 2 }),
    ],
  },

  filing: {
    items: [
      filing(['Tan, Alvin', 'Tan, Alfredo', 'Tanada, Rex', 'Tan, Albert'], 'first'),
      filing(['Castro, Dina', 'Castillo, Ed', 'Castro, Diana', 'Castor, Ben'], 'first'),
      filing(['Morales, Ian', 'Moral, Jun', 'Morales, Iris', 'Morante, Bo'], 'first'),
      filing(['Gomez, Sara', 'Gomes, Paul', 'Gomez, Sarah', 'Gonzales, Al'], 'first'),
      filing(['Herrera, Kim', 'Hernandez, Lea', 'Herrera, Kat', 'Heredia, Joe'], 'first'),
      filing(['Navarro, Pia', 'Navarra, Lou', 'Navarro, Pio', 'Navales, Sam'], 'first'),
      filing(['Uy, Wilson', 'Uy, William', 'Uybico, Ted', 'Uychaco, Ann'], 'first'),
      filing(['Salazar, Ramon', 'Salas, Ruby', 'Salazar, Rafael', 'Salcedo, Mia'], 'first'),
      filing(['Valdez, Nora', 'Valdes, Omar', 'Valencia, Ivy', 'Valdez, Noel'], 'first'),
      filing(['Abad, Rico', 'Abadilla, Fe', 'Abad, Rica', 'Abaya, Leo'], 'first'),
      filing(['Yap, Henry', 'Yap, Harold', 'Yao, Ming', 'Yap, Hector'], 'last'),
      filing(['Dizon, Mara', 'Dizon, Mario', 'Dizo, Ken', 'Dison, Ana'], 'last'),
      filing(['Sison, Joel', 'Sisante, Lyn', 'Sison, Joe', 'Sisson, Al'], 'last'),
      filing(['Pineda, Rosa', 'Pinedo, Amy', 'Pineda, Rosario', 'Pinto, Gil'], 'last'),
      filing(['Lopez, Carmen', 'Lopez, Carmelo', 'Lopes, Dan', 'Lopez, Carmina'], 'last'),
      filing(['Guevarra, Tim', 'Guevara, Ella', 'Guerrero, Max', 'Guevarra, Tina'], 'last'),
      filing(['Manalo, Joy', 'Manalastas, Bea', 'Manalo, Joyce', 'Manaloto, Ric'], 'last'),
      filing(['Rivera, Lou', 'Rivas, Mel', 'Rivera, Louie', 'Riviera, Kat'], 'last'),
      filing(['Estrada, Paz', 'Esteban, Rey', 'Estrella, Mon', 'Estrada, Pia'], 'last'),
      filing(['Concepcion, Ana', 'Concepcion, Anna', 'Concha, Ben', 'Conde, Vic'], 'last'),
    ],
  },
  spelling: {
    items: [
      ['conscience', 'consience', 'concience', 'conscence'],
      ['environment', 'enviroment', 'envirnoment', 'environmant'],
      ['government', 'goverment', 'governmint', 'govermment'],
      ['February', 'Febuary', 'Februrary', 'Febraury'],
      ['recommend', 'reccommend', 'recomend', 'reccomend'],
      ['schedule', 'schedual', 'scedule', 'shedule'],
      ['personnel', 'personel', 'pesonnel', 'personnell'],
      ['guarantee', 'garantee', 'guarentee', 'guarrantee'],
      ['occasion', 'ocassion', 'occassion', 'ocasion'],
      ['beginning', 'begining', 'beggining', 'beginnig'],
      ['calendar', 'calender', 'calandar', 'calander'],
      ['vacuum', 'vaccum', 'vacum', 'vaccuum'],
      ['pronunciation', 'pronounciation', 'pronunsiation', 'pronuncation'],
      ['rhythm', 'rythm', 'rhythym', 'rhytm'],
      ['tomorrow', 'tommorow', 'tommorrow', 'tomorow'],
      ['independent', 'independant', 'indepedent', 'indipendent'],
      ['acquaintance', 'aquaintance', 'acquaintence', 'acquantance'],
      ['reimbursement', 'reimbursment', 'reimbersement', 'riembursement'],
      ['harass', 'harrass', 'haras', 'harasse'],
      ['exaggerate', 'exagerate', 'exxagerate', 'exaggarate'],
    ].map((opts) => q('', opts)),
  },

  constitution: {
    items: [
      q('The President may grant amnesty with the concurrence of', ['a majority of all the Members of Congress', 'two-thirds of the Senate', 'the Supreme Court', 'the Commission on Human Rights']),
      q('A treaty or international agreement becomes valid and effective only when concurred in by', ['at least two-thirds of all the Members of the Senate', 'a majority of the House of Representatives', 'the Supreme Court', 'three-fourths of Congress in joint session']),
      q('A Member of the Supreme Court must be at least how many years old?', ['40', '35', '45', '50']),
      q('Members of the Supreme Court hold office until they reach the age of', ['70', '65', '75', '60']),
      q('Natural-born citizens are those who are citizens of the Philippines', ['from birth, without having to perform any act to acquire or perfect their citizenship', 'after living in the country for ten years', 'after passing a naturalization exam', 'by marriage to a Filipino']),
      q('The Vice-President serves a term of six years and may serve no more than', ['two successive terms', 'one term', 'three successive terms', 'four successive terms']),
      q('The President must have been a resident of the Philippines for at least how many years immediately before the election?', ['Ten', 'Five', 'Two', 'Fifteen']),
      q('The Ombudsman and the Deputies serve a term of', ['seven years without reappointment', 'six years with one reappointment', 'five years without reappointment', 'ten years without reappointment']),
      q('Under the Declaration of Principles, the separation of Church and State shall be', ['inviolable', 'temporary', 'decided by Congress', 'optional']),
      q('The constitutional body that audits the accounts of government agencies is the', ['Commission on Audit', 'Civil Service Commission', 'Commission on Elections', 'Office of the Ombudsman']),
      q('Party-list representatives make up how much of the total membership of the House of Representatives?', ['20 percent', '10 percent', '25 percent', '30 percent']),
    ],
  },
};
