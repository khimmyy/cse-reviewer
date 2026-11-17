// Sections that cover the rest of the CSC scope (Verbal, Analytical word analogy, basic operations, filing).
// Same conventions as build.mjs: correct choice first, shuffled at build time.
//   err:    an error-recognition item. The stem marks underlined parts as [[text|a]]; choices stay in a-e order
//           (e = no error) and `ans` is the letter of the error.
//   filing: four names "Last, First"; `pick` is 'first' or 'last'; the build works out the answer.

const q = (stem, opts, extra = {}) => ({ stem, opts, ...extra });
const w = (word) => `<span class="tw">${word}</span>`;
const err = (stem, ans, noError = 'No error') => ({ err: true, stem, ans, noError });
const order = (sentences, opts) => q(
  'Arrange the sentences to form a well-organized paragraph.<ol class="st">' + sentences.map((s) => `<li>${s}</li>`).join('') + '</ol>',
  opts,
);
const analogy = (a, b, c, opts) => q(`${a.toUpperCase()} : ${b.toUpperCase()} :: ${c.toUpperCase()} : ______`, opts);
const filing = (names, pick) => ({ filing: true, names, pick });

export default [
  // ---- Verbal Ability (English) ----------------------------------------------------------------
  {
    id: 'synonyms', cat: 'Verbal Ability', title: 'Word Meaning: Synonyms',
    dir: 'Choose the word closest in meaning to the highlighted word.',
    items: [
      q(`The manager was ${w('candid')} about the reasons for the delay.`, ['frank', 'secretive', 'angry', 'careless']),
      q(`Her ${w('meticulous')} records impressed the auditor.`, ['careful', 'messy', 'brief', 'costly']),
      q(`The new traffic scheme is meant to ${w('mitigate')} congestion downtown.`, ['lessen', 'worsen', 'measure', 'ignore']),
      q(`The spokesperson gave an ${w('ambiguous')} answer.`, ['unclear', 'honest', 'brief', 'rude']),
      q(`Several office rules are now ${w('obsolete')}.`, ['outdated', 'strict', 'new', 'unfair']),
      q(`The ${w('diligent')} clerk finished the backlog in a week.`, ['hardworking', 'lazy', 'late', 'quiet']),
      q(`The mayor’s speech was ${w('succinct')}.`, ['brief', 'boring', 'loud', 'lengthy']),
      q(`The town showed great ${w('resilience')} after the typhoon.`, ['ability to recover', 'fear', 'anger', 'weakness']),
      q(`He was ${w('reluctant')} to sign the contract.`, ['unwilling', 'eager', 'able', 'quick']),
      q(`The engineers said the plan is ${w('feasible')}.`, ['possible', 'costly', 'foolish', 'secret']),
      q(`Rice prices ${w('fluctuate')} during the rainy season.`, ['change often', 'rise steadily', 'stay the same', 'drop sharply']),
      q(`The officer ${w('scrutinized')} the documents before approving them.`, ['examined closely', 'signed', 'threw away', 'copied']),
    ],
  },
  {
    id: 'antonyms', cat: 'Verbal Ability', title: 'Word Meaning: Antonyms',
    dir: 'Choose the word most nearly OPPOSITE in meaning to the highlighted word.',
    items: [
      q(`The province had an ${w('abundant')} rice harvest this year.`, ['scarce', 'plentiful', 'large', 'healthy']),
      q(`The visitors received a ${w('hostile')} welcome.`, ['friendly', 'angry', 'cold', 'loud']),
      q(`The families stayed in a ${w('temporary')} shelter.`, ['permanent', 'short', 'small', 'weak']),
      q(`My grandmother is ${w('frugal')} with money.`, ['wasteful', 'thrifty', 'poor', 'careful']),
      q(`The agency promised a ${w('transparent')} bidding process.`, ['secretive', 'clear', 'fair', 'quick']),
      q(`The company plans to ${w('expand')} its operations.`, ['shrink', 'grow', 'extend', 'build']),
      q(`Despite his success, he remained ${w('humble')}.`, ['arrogant', 'modest', 'poor', 'quiet']),
      q(`The board may ${w('reject')} the proposal.`, ['accept', 'refuse', 'ignore', 'return']),
      q(`The office follows a ${w('rigid')} schedule.`, ['flexible', 'strict', 'fixed', 'busy']),
      q(`They visited an ${w('ancient')} church in Ilocos.`, ['modern', 'old', 'historic', 'famous']),
      q(`The witness tried to ${w('conceal')} the truth.`, ['reveal', 'hide', 'cover', 'keep']),
      q(`She is ${w('optimistic')} about the exam results.`, ['pessimistic', 'hopeful', 'cheerful', 'confident']),
    ],
  },
  {
    id: 'sentence-completion', cat: 'Verbal Ability', title: 'Sentence Completion',
    dir: 'Choose the word or phrase that correctly completes each sentence.',
    items: [
      q('Neither the manager nor the clerks ______ present at the meeting.', ['were', 'was', 'is', 'has been'], { note: 'With “neither … nor”, the verb agrees with the nearer subject, “clerks”.' }),
      q('Each of the applicants ______ required to submit a transcript of records.', ['is', 'are', 'were', 'have been']),
      q('She has worked in the municipal office ______ 2019.', ['since', 'for', 'from', 'during']),
      q('If I ______ you, I would accept the job offer.', ['were', 'was', 'am', 'will be']),
      q('The documents ______ on the desk all day yesterday.', ['lay', 'laid', 'lain', 'layed'], { note: '“Lay” is the past tense of “lie” (to rest). “Laid” is the past tense of “lay” (to put something down).' }),
      q('Divide the files ______ the three clerks.', ['among', 'between', 'with', 'beside']),
      q('The committee ______ its decision tomorrow.', ['will announce', 'announced', 'has announced', 'announcing']),
      q('______ of the two candidates is qualified for the post.', ['Either', 'Both', 'All', 'Few']),
      q('The new policy will ______ all employees hired after June.', ['affect', 'effect', 'infect', 'afflict']),
      q('She speaks English ______ than her brother does.', ['better', 'more good', 'best', 'more better']),
      q('By the time we arrived, the meeting ______.', ['had already started', 'has already started', 'already starts', 'will already start']),
      q('The principal, together with the teachers, ______ attending the seminar.', ['is', 'are', 'were', 'have been']),
      q('Please send the report to Mr. Cruz and ______.', ['me', 'I', 'myself', 'mine']),
      q('The number of applicants ______ increased this year.', ['has', 'have', 'are', 'were'], { note: '“The number of” takes a singular verb; “a number of” takes a plural verb.' }),
    ],
  },
  {
    id: 'error-recognition', cat: 'Verbal Ability', title: 'Error Recognition',
    dir: 'Choose the underlined word or phrase that is NOT acceptable in formal written English. Choose e if there is no error.',
    items: [
      err('[[The list|a]] of requirements [[are|b]] posted [[on|c]] the bulletin board [[every Monday|d]].', 'b'),
      err('[[Neither|a]] of [[the reports|b]] submitted [[last week|c]] [[were|d]] complete.', 'd'),
      err('She [[has went|a]] to the [[regional|b]] office [[to file|c]] her [[application|d]].', 'a'),
      err('The new schedule, [[between|a]] you [[and|b]] [[I|c]], is [[confusing|d]].', 'c'),
      err('The committee [[has|a]] [[already|b]] [[approved|c]] the [[budget|d]].', 'e'),
      err('He [[don’t|a]] [[know|b]] [[where|c]] the files [[are kept|d]].', 'a'),
      err('I [[would have|a]] called you [[if|b]] I [[would have known|c]] your [[number|d]].', 'c'),
      err('The seminar [[had|a]] [[less|b]] participants [[than|c]] we [[expected|d]].', 'b'),
      err('[[Everyone|a]] in the [[office|b]] [[were|c]] [[invited|d]] to the party.', 'c'),
      err('The [[reason|a]] he was [[late|b]] [[is because|c]] the bus [[broke down|d]].', 'c'),
      err('The new clerk types [[faster|a]] [[than|b]] the others, [[and|c]] her work is [[more neater|d]].', 'd'),
      err('The [[applicants|a]] [[were|b]] [[told|c]] to [[bring|d]] two valid IDs.', 'e'),
      err('[[Walking|a]] to the office, [[the rain|b]] [[began|c]] to [[fall|d]].', 'b', 'No error'),
      err('[[Him|a]] and the team leader [[completed|b]] the project [[ahead of|c]] [[schedule|d]].', 'a'),
    ],
  },
  {
    id: 'paragraph-organization', cat: 'Verbal Ability', title: 'Paragraph Organization',
    dir: 'Choose the order of sentences that makes the most logical paragraph.',
    items: [
      order(['Then, submit the form with two valid IDs at the regional office.', 'First, download the application form from the website.', 'Finally, wait for the notice of your exam venue.', 'Next, fill out the form completely and attach a recent photo.'], ['2-4-1-3', '2-1-4-3', '4-2-1-3', '1-2-4-3']),
      order(['As a result, many families had to leave their homes.', 'Last week, heavy rain fell for three days.', 'The rain caused the river to overflow.', 'The local government has since opened evacuation centers.'], ['2-3-1-4', '2-1-3-4', '3-2-1-4', '4-2-3-1']),
      order(['They also protect coastlines from strong waves.', 'Mangroves are trees that grow in salty coastal water.', 'For these reasons, many towns now plant mangroves.', 'Their roots give shelter to young fish.'], ['2-4-1-3', '2-1-4-3', '4-2-1-3', '2-3-4-1']),
      order(['Ana wanted a job in the government.', 'Her hard work paid off when she passed.', 'She studied every night for three months.', 'To qualify, she decided to take the Career Service Examination.'], ['1-4-3-2', '1-3-4-2', '4-1-3-2', '1-2-4-3']),
      order(['They also make it easy to find information.', 'Experts advise turning off phones an hour before bed.', 'Mobile phones help people stay in touch.', 'However, too much screen time can harm sleep.'], ['3-1-4-2', '3-4-1-2', '1-3-4-2', '3-1-2-4']),
      order(['Garbage was piling up on the streets of Barangay San Jose.', 'Today, the streets are cleaner and less waste goes to the dump.', 'To solve this, officials required households to segregate their waste.', 'The barangay then set up a materials recovery facility.'], ['1-3-4-2', '1-4-3-2', '3-1-4-2', '1-2-3-4']),
    ],
  },
  {
    id: 'reading-comprehension', cat: 'Verbal Ability', title: 'Reading Comprehension',
    dir: 'Read each selection, then answer the questions based on what it says.',
    groups: {
      arta: {
        title: 'Faster Government Service',
        html: '<p>Long lines and repeated trips to government offices have long frustrated Filipinos. To address this, Congress passed the Ease of Doing Business and Efficient Government Service Delivery Act of 2018. The law sets maximum processing times: three working days for simple transactions, seven for complex ones, and twenty for highly technical applications. Every office must post a Citizen’s Charter that lists its requirements, fees and steps. The law also created the Anti-Red Tape Authority to monitor compliance and act on complaints. Supporters say the law makes officials accountable; critics say many offices still need more staff and better systems to meet the deadlines.</p>',
      },
      reefs: {
        title: 'Coral Reefs',
        html: '<p>Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all marine species. Corals are tiny animals that live together in colonies and build hard skeletons of limestone. They depend on algae that live inside their tissues and give them food and color. When the water becomes too warm, the corals expel these algae and turn white, a process called bleaching. If high temperatures last too long, the corals die. Protecting reefs therefore requires both local action, such as stopping destructive fishing, and global action against climate change.</p>',
      },
    },
    items: [
      q('What is the main idea of the selection?', ['The law aims to make government transactions faster and officials more accountable.', 'Government offices have too many employees.', 'The Anti-Red Tape Authority collects fees from offices.', 'Filipinos prefer private companies to government offices.'], { g: 'arta' }),
      q('Under the law, how many working days may a complex transaction take at most?', ['Seven', 'Three', 'Twenty', 'Fifteen'], { g: 'arta' }),
      q('What does a Citizen’s Charter contain?', ['The office’s requirements, fees and steps', 'The names of all employees', 'Complaints filed against the office', 'The office’s annual budget'], { g: 'arta' }),
      q('According to critics, what do many offices still need?', ['More staff and better systems', 'Longer processing times', 'Fewer requirements from the public', 'A new law to replace this one'], { g: 'arta' }),
      q('According to the selection, what causes coral bleaching?', ['Water that is too warm makes corals expel their algae.', 'Fishermen paint the corals white.', 'Corals run out of limestone.', 'Too many fish feed on the corals.'], { g: 'reefs' }),
      q('Corals are described in the selection as', ['tiny animals that live in colonies', 'a kind of seaweed', 'rocks formed by volcanoes', 'large fish that live near the shore'], { g: 'reefs' }),
      q('As used in the selection, “expel” most nearly means', ['force out', 'take in', 'feed', 'protect'], { g: 'reefs' }),
      q('What does the author conclude?', ['Reefs need both local and global action to survive.', 'Reefs cannot be saved.', 'Only local fishermen can protect reefs.', 'Bleaching makes reefs healthier.'], { g: 'reefs' }),
    ],
  },

  // ---- Verbal Ability (Filipino) ---------------------------------------------------------------
  {
    id: 'kasingkahulugan', cat: 'Verbal Ability', title: 'Kasingkahulugan',
    dir: 'Piliin ang salitang kasingkahulugan ng salitang nakadiin.',
    items: [
      q(`Si Ana ay ${w('masipag')} na kawani.`, ['masikap', 'tamad', 'mabagal', 'maingay']),
      q(`Hinangaan ng lahat ang kanyang ${w('mapagkumbaba')} na ugali.`, ['mababang-loob', 'mayabang', 'masungit', 'madaldal']),
      q(`${w('Nagalak')} ang mga magulang sa magandang balita.`, ['Natuwa', 'Nalungkot', 'Nagalit', 'Natakot']),
      q(`${w('Marikit')} ang dalagang taga-Batangas.`, ['Maganda', 'Pangit', 'Matangkad', 'Mataba']),
      q(`Tinulungan ng pamahalaan ang mga ${w('dukha')}.`, ['mahirap', 'mayaman', 'maysakit', 'matanda']),
      q(`${w('Batid')} niya ang problema ng opisina.`, ['Alam', 'Limot', 'Dala', 'Tago']),
      q(`Ramdam ang ${w('hinagpis')} ng ina sa pagkawala ng anak.`, ['matinding lungkot', 'tuwa', 'galit', 'pagod']),
      q(`${w('Matulin')} tumakbo ang kabayo.`, ['Mabilis', 'Mabagal', 'Mabigat', 'Mataas']),
      q(`${w('Sakim')} ang negosyanteng nagtago ng bigas.`, ['Gahaman', 'Mapagbigay', 'Masaya', 'Tamad']),
      q(`Kailangan nating ${w('pagyamanin')} ang ating kultura.`, ['paunlarin', 'kalimutan', 'ipagbili', 'itago']),
    ],
  },
  {
    id: 'kasalungat', cat: 'Verbal Ability', title: 'Kasalungat',
    dir: 'Piliin ang salitang kasalungat ng salitang nakadiin.',
    items: [
      q(`${w('Matayog')} ang kanyang pangarap.`, ['Mababa', 'Mataas', 'Malaki', 'Malawak']),
      q(`${w('Maluwag')} ang daan patungong bayan.`, ['Makitid', 'Malapad', 'Mahaba', 'Tuwid']),
      q(`${w('Mapagbigay')} ang aming kapitbahay.`, ['Maramot', 'Mabait', 'Masipag', 'Matulungin']),
      q(`${w('Masigla')} ang mga bata sa palaruan.`, ['Matamlay', 'Masaya', 'Malakas', 'Aktibo']),
      q(`${w('Malinis')} ang ilog noon.`, ['Marumi', 'Maayos', 'Makinis', 'Bago']),
      q(`${w('Tumanggi')} siya sa alok na trabaho.`, ['Pumayag', 'Umayaw', 'Tumutol', 'Umalis']),
      q(`${w('Matapang')} ang sundalong nagbantay sa hangganan.`, ['Duwag', 'Malakas', 'Matibay', 'Bayani']),
      q(`Nakaranas ng ${w('kasaganaan')} ang bayan matapos ang anihan.`, ['kasalatan', 'kayamanan', 'kasiyahan', 'kapayapaan']),
      q(`${w('Maaga')} siyang dumating sa opisina.`, ['Huli', 'Agad', 'Bago', 'Mabilis']),
      q(`${w('Magaan')} ang dala niyang kahon.`, ['Mabigat', 'Maliit', 'Malambot', 'Manipis']),
    ],
  },
  {
    id: 'wastong-gamit', cat: 'Verbal Ability', title: 'Wastong Gamit ng Salita',
    dir: 'Piliin ang salita o pariralang angkop sa patlang.',
    items: [
      q('Tumakbo siya ______ mabilis papunta sa terminal.', ['nang', 'ng', 'na', 'pang'], { note: 'Ginagamit ang “nang” bilang pang-abay na nagsasaad ng paraan ng kilos.' }),
      q('Bumili si Nanay ______ bigas sa palengke.', ['ng', 'nang', 'sa', 'si']),
      q('Ikaw ______ ay inanyayahan sa pulong.', ['rin', 'din', 'pa', 'man'], { note: 'Ginagamit ang “rin” at “raw” pagkatapos ng salitang nagtatapos sa patinig o sa w at y.' }),
      q('Aalis ______ siya bukas ng umaga.', ['daw', 'raw', 'rin', 'man'], { note: 'Ginagamit ang “daw” pagkatapos ng salitang nagtatapos sa katinig.' }),
      q('______ pera ka bang dala?', ['May', 'Mayroon', 'Meron', 'Mayron'], { note: 'Ginagamit ang “may” kapag sinusundan ng pangngalan, pandiwa o pang-uri.' }),
      q('______ siyang dalang payong.', ['Mayroon', 'May', 'Meron', 'Mayron'], { note: 'Ginagamit ang “mayroon” kapag sinusundan ng panghalip o ingklitik.' }),
      q('Isara mo ang ______ dahil malamig ang hangin.', ['pinto', 'pintuan', 'hagdanan', 'bakuran'], { note: 'Ang “pinto” ang binubuksan at isinasara; ang “pintuan” ay ang daanan.' }),
      q('Nagpunta kami ______ Baguio noong bakasyon.', ['sa', 'ng', 'kay', 'nang']),
      q('Ang regalong ito ay para ______ Maria.', ['kay', 'sa', 'ni', 'kina']),
      q('______ mo ang bagong lutong adobo kung masarap.', ['Subukin', 'Subukan', 'Sinubukan', 'Pagsubok'], { note: 'Ang “subukin” ay pagsubok o pagtikim; ang “subukan” ay palihim na pagmamasid.' }),
    ],
  },
  {
    id: 'pagkilala-sa-mali', cat: 'Verbal Ability', title: 'Pagkilala sa Mali',
    dir: 'Hanapin ang salita o pariralang may salungguhit na mali ang gamit. Kung walang mali, piliin ang titik e.',
    items: [
      err('[[Pumunta|a]] [[siya|b]] [[ng|c]] palengke [[kahapon|d]].', 'c', 'Walang mali'),
      err('[[Mabilis|a]] [[ng|b]] tumakbo [[ang|c]] [[kabayo|d]].', 'b', 'Walang mali'),
      err('[[Ikaw|a]] [[din|b]] ba ay [[sasama|c]] [[sa amin|d]]?', 'b', 'Walang mali'),
      err('[[Meron|a]] akong [[bagong|b]] sapatos [[na|c]] [[binili|d]] ni Tatay.', 'a', 'Walang mali'),
      err('[[Ang|a]] mga bata [[ay|b]] [[naglalaro|c]] [[sa|d]] parke.', 'e', 'Walang mali'),
      err('[[Sina|a]] Juan at Pedro [[ay|b]] [[nag-aaral|c]] [[ng|d]] mabuti.', 'd', 'Walang mali'),
      err('Binuksan niya ang [[pintuan|a]] [[gamit|b]] ang [[susi|c]] [[niya|d]].', 'a', 'Walang mali'),
      err('[[Bukas|a]] ay [[pumunta|b]] kami [[sa|c]] [[Maynila|d]].', 'b', 'Walang mali'),
    ],
  },
  {
    id: 'pag-unawa-sa-binasa', cat: 'Verbal Ability', title: 'Pag-unawa sa Binasa',
    dir: 'Basahing mabuti ang seleksiyon. Piliin ang wastong sagot ayon sa iyong binasa.',
    groups: {
      bayanihan: {
        title: 'Ang Bayanihan',
        html: '<p>Ang bayanihan ay isang matandang kaugalian ng mga Pilipino. Noong unang panahon, kapag lilipat ng tirahan ang isang pamilya, tinutulungan sila ng mga kapitbahay na buhatin ang buong bahay-kubo patungo sa bagong lugar. Walang hinihinging bayad ang mga tumutulong; sapat na sa kanila ang isang simpleng salu-salo pagkatapos ng gawain. Sa kasalukuyan, bihira na ang pagbubuhat ng bahay, ngunit buhay pa rin ang diwa ng bayanihan. Makikita ito tuwing may bagyo o sakuna, kapag nagtutulungan ang mga mamamayan sa pamimigay ng pagkain at paglilinis ng kanilang komunidad.</p>',
      },
    },
    items: [
      q('Ayon sa seleksiyon, ano ang bayanihan?', ['Pagtutulungan ng magkakapitbahay nang walang hinihinging bayad', 'Isang uri ng bahay-kubo', 'Isang pista tuwing anihan', 'Bayad na serbisyo sa paglilipat ng bahay'], { g: 'bayanihan' }),
      q('Ano ang ibinibigay sa mga tumulong noong unang panahon?', ['Isang simpleng salu-salo', 'Malaking halaga ng pera', 'Bagong bahay-kubo', 'Lupang sakahan'], { g: 'bayanihan' }),
      q('Saan makikita ang diwa ng bayanihan sa kasalukuyan?', ['Sa pagtutulungan ng mga tao tuwing may sakuna', 'Sa pagbubuhat ng bahay tuwing Linggo', 'Sa mga paligsahan sa paaralan', 'Sa pagbabayad ng buwis'], { g: 'bayanihan' }),
      q('Ang salitang “bihira” sa seleksiyon ay nangangahulugang', ['madalang', 'madalas', 'palagi', 'mabilis'], { g: 'bayanihan' }),
    ],
  },

  // ---- Analytical Ability: word analogy --------------------------------------------------------
  {
    id: 'word-analogy', cat: 'Analytical Ability', title: 'Word Analogy',
    dir: 'Choose the word that completes the analogy. Read “A : B :: C : D” as “A is to B as C is to D”.',
    items: [
      analogy('doctor', 'hospital', 'teacher', ['school', 'student', 'book', 'lesson']),
      analogy('pen', 'write', 'knife', ['cut', 'sharp', 'kitchen', 'steel']),
      analogy('hot', 'cold', 'day', ['night', 'sun', 'morning', 'light']),
      analogy('bird', 'flock', 'fish', ['school', 'herd', 'pack', 'pride']),
      analogy('puppy', 'dog', 'kitten', ['cat', 'mouse', 'pet', 'fur']),
      analogy('hand', 'glove', 'foot', ['sock', 'toe', 'leg', 'walk']),
      analogy('author', 'book', 'composer', ['song', 'painting', 'building', 'stage']),
      analogy('carpenter', 'hammer', 'surgeon', ['scalpel', 'hospital', 'patient', 'nurse']),
      analogy('water', 'thirst', 'food', ['hunger', 'kitchen', 'plate', 'taste']),
      analogy('Manila', 'Philippines', 'Tokyo', ['Japan', 'China', 'Asia', 'Osaka']),
      analogy('egg', 'chicken', 'seed', ['plant', 'soil', 'water', 'fruit']),
      analogy('minute', 'hour', 'month', ['year', 'week', 'day', 'season']),
      analogy('clock', 'time', 'thermometer', ['temperature', 'weather', 'fever', 'mercury']),
      analogy('drought', 'water', 'famine', ['food', 'rain', 'crop', 'farmer']),
      analogy('cow', 'calf', 'horse', ['foal', 'saddle', 'stable', 'mare']),
      analogy('brave', 'cowardly', 'generous', ['stingy', 'kind', 'rich', 'giving']),
      analogy('page', 'book', 'brick', ['wall', 'clay', 'mason', 'cement']),
      analogy('eye', 'see', 'ear', ['hear', 'sound', 'head', 'music']),
      analogy('ship', 'captain', 'airplane', ['pilot', 'passenger', 'airport', 'wing']),
      analogy('library', 'books', 'museum', ['artifacts', 'visitors', 'guards', 'tickets']),
    ],
  },

  // ---- Numerical Ability: basic operations -----------------------------------------------------
  {
    id: 'basic-operations', cat: 'Numerical Ability', title: 'Basic Operations',
    dir: 'Compute and choose the correct answer.',
    items: [
      q('1,250 + 3,875 − 2,460 = ?', ['2,665', '2,565', '2,765', '7,585'], { calc: () => (1250 + 3875 - 2460).toLocaleString('en-US') }),
      q('48 × 25 = ?', ['1,200', '1,000', '1,250', '960'], { calc: () => (48 * 25).toLocaleString('en-US') }),
      q('7,056 ÷ 84 = ?', ['84', '86', '74', '94'], { calc: () => 7056 / 84 }),
      q('3/4 + 2/3 = ?', ['1 5/12', '5/7', '1 1/12', '1 1/2'], { calc: () => (3 * 3 + 2 * 4 === 17 ? '1 5/12' : '?') }),
      q('2 1/2 × 1 1/5 = ?', ['3', '2 1/10', '3 1/2', '2 3/5'], { calc: () => (5 / 2) * (6 / 5) }),
      q('0.25 × 0.4 = ?', ['0.1', '0.01', '1', '0.65'], { calc: () => Math.round(0.25 * 0.4 * 1000) / 1000 }),
      q('What is 12.5% of 640?', ['80', '64', '75', '8'], { calc: () => 640 * 0.125 }),
      q('15 − 3 × 4 + 8 ÷ 2 = ?', ['7', '52', '28', '−1'], { calc: () => 15 - 3 * 4 + 8 / 2 }),
      q('(−8) × (−3) − 10 = ?', ['14', '−34', '34', '−14'], { calc: () => (-8) * (-3) - 10 }),
      q('2³ + 3² = ?', ['17', '12', '13', '36'], { calc: () => 2 ** 3 + 3 ** 2 }),
      q('√144 + √81 = ?', ['21', '15', '225', '25'], { calc: () => Math.sqrt(144) + Math.sqrt(81) }),
      q('Express 0.375 as a fraction in lowest terms.', ['3/8', '3/5', '37/100', '5/8'], { calc: () => (3 / 8 === 0.375 ? '3/8' : '?') }),
      q('What is the least common multiple (LCM) of 12 and 18?', ['36', '6', '72', '216'], { calc: () => { for (let n = 1; ; n++) if (n % 12 === 0 && n % 18 === 0) return n; } }),
      q('What is the greatest common factor (GCF) of 48 and 72?', ['24', '12', '8', '144'], { calc: () => { for (let n = 48; n > 0; n--) if (48 % n === 0 && 72 % n === 0) return n; } }),
      q('Round 3,476.528 to the nearest hundredth.', ['3,476.53', '3,476.52', '3,500', '3,476.5'], { calc: () => (Math.round(3476.528 * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 }) }),
    ],
  },

  // ---- Clerical Ability: filing ----------------------------------------------------------------
  {
    id: 'filing', cat: 'Clerical Ability', title: 'Filing',
    dir: 'Names are filed alphabetically by last name, then by first name. Choose the name that comes in the position asked.',
    items: [
      filing(['Santos, Maria', 'Santos, Mario', 'Santiago, Ana', 'Santos, Mark'], 'first'),
      filing(['Reyes, Juan', 'Reyes, Joan', 'Reyna, Carlo', 'Reyes, Jose'], 'first'),
      filing(['Cruz, Pedro', 'Cruzado, Liza', 'Cruz, Paolo', 'Cruz, Pablo'], 'first'),
      filing(['Garcia, Elena', 'Garcera, Rico', 'Garces, Tina', 'Garcia, Elmer'], 'first'),
      filing(['Villanueva, Ramon', 'Villamor, Grace', 'Villareal, Dan', 'Villafuerte, Joy'], 'first'),
      filing(['Bautista, Rosa', 'Batungbakal, Leo', 'Bautista, Rosalie', 'Bata, Nilo'], 'first'),
      filing(['Lim, Henry', 'Lim, Henrietta', 'Lima, Andres', 'Limson, Bea'], 'first'),
      filing(['Domingo, Carla', 'Dominguez, Ana', 'Domingo, Carlo', 'Domagas, Ed'], 'first'),
      filing(['Mendoza, Luz', 'Mendez, Ivy', 'Mendiola, Ray', 'Mendoza, Lucia'], 'first'),
      filing(['Ocampo, Teresa', 'Ocampo, Teodoro', 'Ocampo, Tess', 'Ocampos, Ben'], 'first'),
      filing(['Torres, Victor', 'Torre, Vic', 'Torres, Vicente', 'Torralba, Joy'], 'last'),
      filing(['Aquino, Benigno', 'Aquino, Benjamin', 'Aquino, Bernard', 'Aquilino, Rosa'], 'last'),
      filing(['Flores, Nina', 'Florencio, Mae', 'Flores, Nino', 'Florendo, Gil'], 'last'),
      filing(['Ramos, Fidel', 'Ramirez, Ana', 'Ramos, Fe', 'Ramon, Jun'], 'last'),
      filing(['Pascual, Gina', 'Pascua, Rey', 'Pascual, Gino', 'Pasco, Lito'], 'last'),
    ],
  },
];
