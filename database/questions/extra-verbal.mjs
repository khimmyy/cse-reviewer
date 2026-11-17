// Extra Verbal Ability questions, appended to the sections of the same id. Conventions as in more-questions.mjs.

const q = (stem, opts, extra = {}) => ({ stem, opts, ...extra });
const w = (word) => `<span class="tw">${word}</span>`;
const err = (stem, ans, noError = 'No error') => ({ err: true, stem, ans, noError });
const order = (sentences, opts) => q(
  'Arrange the sentences to form a well-organized paragraph.<ol class="st">' + sentences.map((s) => `<li>${s}</li>`).join('') + '</ol>',
  opts,
);

export default {
  synonyms: {
    items: [
      q(`The storm began to ${w('abate')} by evening.`, ['lessen', 'increase', 'begin', 'spread']),
      q(`The trainer gave a ${w('lucid')} explanation of the new system.`, ['clear', 'confusing', 'long', 'loud']),
      q(`It is ${w('prudent')} to save part of your salary every month.`, ['wise', 'reckless', 'proud', 'useless']),
      q(`Encoding the old records by hand was ${w('tedious')}.`, ['tiresome', 'exciting', 'short', 'easy']),
      q(`A ${w('benevolent')} donor paid for the new classrooms.`, ['kind', 'cruel', 'wealthy', 'strict']),
      q(`All offices must ${w('comply')} with the new memorandum.`, ['obey', 'refuse', 'complain', 'delay']),
      q(`Clean water is ${w('vital')} to public health.`, ['essential', 'minor', 'costly', 'rare']),
      q(`The rescuers had to ${w('hasten')} before the river rose further.`, ['hurry', 'delay', 'stop', 'rest']),
      q(`She is ${w('adept')} at handling difficult clients.`, ['skilled', 'clumsy', 'new', 'lazy']),
      q(`A judge must remain ${w('impartial')}.`, ['fair', 'biased', 'silent', 'careless']),
      q(`Late payments may ${w('jeopardize')} the project.`, ['endanger', 'protect', 'improve', 'ignore']),
      q(`The members ${w('concur')} with the chairman’s proposal.`, ['agree', 'argue', 'compete', 'finish']),
    ],
  },
  antonyms: {
    items: [
      q(`The new supervisor is ${w('lenient')} with late employees.`, ['strict', 'kind', 'easy', 'patient']),
      q(`Clean water is ${w('scarce')} in some islands.`, ['plentiful', 'rare', 'small', 'costly']),
      q(`He is a ${w('novice')} in computer programming.`, ['expert', 'beginner', 'student', 'worker']),
      q(`The ordinance will ${w('prohibit')} smoking in parks.`, ['allow', 'forbid', 'prevent', 'stop']),
      q(`The instructions were too ${w('vague')} to follow.`, ['precise', 'unclear', 'short', 'simple']),
      q(`The city plans to ${w('increase')} the number of buses.`, ['decrease', 'grow', 'raise', 'add']),
      q(`The climbers began to ${w('ascend')} the mountain at dawn.`, ['descend', 'climb', 'rise', 'circle']),
      q(`The report gave only a ${w('superficial')} analysis of the problem.`, ['deep', 'shallow', 'quick', 'careless']),
      q(`The ${w('reckless')} driver was fined by the traffic enforcer.`, ['cautious', 'careless', 'fast', 'bold']),
      q(`The two nations were ${w('allies')} during the war.`, ['enemies', 'friends', 'partners', 'neighbors']),
      q(`Attendance at the seminar is ${w('voluntary')}.`, ['compulsory', 'free', 'willing', 'optional']),
      q(`She was ${w('elated')} when she saw her exam rating.`, ['dejected', 'happy', 'tired', 'excited']),
    ],
  },
  'sentence-completion': {
    items: [
      q('Mathematics ______ my favorite subject in high school.', ['was', 'were', 'are', 'have been'], { note: 'Subjects ending in -s, such as mathematics, take a singular verb.' }),
      q('The jury ______ reached its verdict.', ['has', 'have', 'are', 'were'], { note: 'A collective noun acting as one unit takes a singular verb; “its” confirms this.' }),
      q('One of my friends ______ working at City Hall.', ['is', 'are', 'were', 'have been']),
      q('She insisted ______ paying for the meal.', ['on', 'in', 'at', 'for']),
      q('He is very good ______ mathematics.', ['at', 'in', 'on', 'with']),
      q('The meeting was postponed ______ the typhoon.', ['because of', 'because', 'since', 'although']),
      q('______ it was raining hard, the employees reported for work.', ['Although', 'Because', 'Unless', 'Since']),
      q('I look forward to ______ you at the seminar.', ['seeing', 'see', 'saw', 'have seen']),
      q('The new clerk is ______ than the one who resigned.', ['more efficient', 'efficienter', 'most efficient', 'more efficienter']),
      q('Neither Ana nor her sisters ______ coming to the reunion.', ['are', 'is', 'was', 'has']),
      q('The witness’s account was so ______ that the judge believed her.', ['credible', 'incredible', 'vague', 'hostile']),
      q('Because the budget was cut, the office had to ______ its spending.', ['curtail', 'expand', 'ignore', 'double']),
    ],
  },
  'error-recognition': {
    items: [
      err('The [[number|a]] of employees [[who|b]] [[attends|c]] the training [[has grown|d]].', 'c'),
      err('[[Every|a]] morning, the guard [[check|b]] the [[gates|c]] [[before|d]] opening the office.', 'b'),
      err('The documents [[were|a]] [[sent|b]] to the [[wrong|c]] [[adress|d]].', 'd'),
      err('Maria [[and|a]] [[myself|b]] [[prepared|c]] the [[report|d]].', 'b'),
      err('The office [[will be|a]] closed [[on|b]] Monday [[because of|c]] the [[holiday|d]].', 'e'),
      err('[[Despite of|a]] the rain, the [[parade|b]] [[went|c]] [[on|d]] as planned.', 'a'),
    ],
  },
  'paragraph-organization': {
    items: [
      order(['However, he was too shy to speak in public.', 'Paolo was the best student in his class.', 'His teacher encouraged him to join the debate club.', 'After a year, he became the club’s top speaker.'], ['2-1-3-4', '2-3-1-4', '1-2-3-4', '2-1-4-3']),
      order(['The water is then filtered and treated with chlorine.', 'Finally, clean water flows to homes through pipes.', 'Water is first collected from rivers or dams.', 'Next, it is stored in large tanks.'], ['3-1-4-2', '3-4-1-2', '1-3-4-2', '3-1-2-4']),
      order(['Rizal was arrested and exiled to Dapitan.', 'His novels exposed abuses of the Spanish colonial government.', 'José Rizal wrote Noli Me Tangere and El Filibusterismo.', 'In 1896, he was executed in Bagumbayan.'], ['3-2-1-4', '3-1-2-4', '2-3-1-4', '3-2-4-1']),
      order(['Then they wrote the report.', 'The team first gathered data from 20 barangays.', 'Next, they analyzed the results.', 'Finally, they presented their findings to the council.'], ['2-3-1-4', '2-1-3-4', '3-2-1-4', '2-3-4-1']),
      order(['Because of this, the town has fewer floods today.', 'The town also built better drainage canals.', 'For years, the town flooded every rainy season.', 'Officials began planting trees along the river.'], ['3-4-2-1', '3-2-4-1', '4-3-2-1', '3-4-1-2']),
      order(['She now runs a small bakery in her town.', 'Lorna lost her job during the pandemic.', 'She started baking bread to sell to her neighbors.', 'Orders grew as word spread online.'], ['2-3-4-1', '2-4-3-1', '3-2-4-1', '2-3-1-4']),
    ],
  },
  'reading-comprehension': {
    groups: {
      volunteering: {
        title: 'Why Volunteer?',
        html: '<p>Volunteering benefits both communities and volunteers. Groups that rely on volunteers, such as disaster relief organizations and literacy programs, can serve more people without large budgets. Volunteers, in turn, gain practical skills, meet people outside their usual circles and often report feeling more satisfied with their lives. Employers also value volunteer experience because it shows initiative and teamwork. Still, volunteering works best when organizations train and support their volunteers; without guidance, even willing helpers may lose interest.</p>',
      },
      jeepney: {
        title: 'The Jeepney',
        html: '<p>The jeepney is the most familiar vehicle on Philippine roads. The first jeepneys were made from military jeeps left behind by American forces after World War II. Filipinos lengthened the vehicles, added benches and decorated them with bright colors and ornaments. For decades, jeepneys carried millions of passengers at low fares. In recent years, the government has pushed to replace old units with modern vehicles that pollute less, a plan that has divided drivers, operators and commuters.</p>',
      },
      sleep: {
        title: 'Sleep and Learning',
        html: '<p>Many students stay up late to study before an exam, but research suggests this habit can backfire. During sleep, the brain sorts and stores what was learned during the day. Students who sleep well after studying usually remember more than those who study the same material through the night. Lack of sleep also slows reaction time and makes it harder to concentrate. For these reasons, experts recommend spreading study sessions over several days and getting seven to nine hours of sleep.</p>',
      },
    },
    items: [
      q('What is the main idea of the selection?', ['Volunteering helps both communities and volunteers, especially when volunteers are supported.', 'Volunteers should be paid for their work.', 'Only large organizations need volunteers.', 'Employers dislike hiring former volunteers.'], { g: 'volunteering' }),
      q('Why do employers value volunteer experience?', ['It shows initiative and teamwork.', 'It proves the person needs no salary.', 'It replaces a college degree.', 'It means the person has no other job.'], { g: 'volunteering' }),
      q('According to the selection, what may happen when volunteers get no guidance?', ['They may lose interest.', 'They may ask for higher pay.', 'They may start their own groups.', 'They may serve more people.'], { g: 'volunteering' }),
      q('As used in the selection, “initiative” most nearly means', ['readiness to act on one’s own', 'laziness', 'salary', 'obedience'], { g: 'volunteering' }),
      q('According to the selection, the first jeepneys were made from', ['military jeeps left by American forces after World War II', 'old buses imported from Japan', 'tricycles joined together', 'cars made in local factories'], { g: 'jeepney' }),
      q('Why does the government want to replace old jeepneys?', ['Modern vehicles pollute less.', 'Jeepneys are too colorful.', 'Fares are too low.', 'Passengers prefer trains.'], { g: 'jeepney' }),
      q('How have drivers, operators and commuters responded to the plan?', ['They are divided about it.', 'They all support it.', 'They all reject it.', 'They have not heard of it.'], { g: 'jeepney' }),
      q('Which is the best title for the selection?', ['From War Surplus to Street Icon', 'How to Drive a Jeepney', 'The End of Public Transport', 'Fares in Manila'], { g: 'jeepney' }),
      q('According to the selection, what does the brain do during sleep?', ['It sorts and stores what was learned.', 'It forgets the day’s lessons.', 'It stops working completely.', 'It speeds up reaction time.'], { g: 'sleep' }),
      q('What do experts recommend?', ['Spreading study over several days and sleeping seven to nine hours', 'Studying all night before the exam', 'Sleeping only after the exam', 'Studying only in the morning'], { g: 'sleep' }),
      q('As used in the selection, “backfire” most nearly means', ['have the opposite of the intended effect', 'succeed easily', 'catch fire', 'repeat itself'], { g: 'sleep' }),
      q('Which statement is supported by the selection?', ['Students who sleep well after studying usually remember more.', 'Sleep has no effect on learning.', 'Studying all night improves concentration.', 'Reaction time improves without sleep.'], { g: 'sleep' }),
    ],
  },

  kasingkahulugan: {
    items: [
      q(`${w('Maalam')} sa batas ang abogadong kinuha nila.`, ['Marunong', 'Mangmang', 'Masaya', 'Malakas']),
      q(`Dahil sa kanyang ${w('pagpupunyagi')}, natapos niya ang kurso.`, ['pagsisikap', 'pagpapabaya', 'pagtulog', 'pag-iyak']),
      q(`${w('Hikahos')} sa buhay ang pamilyang tinulungan ng barangay.`, ['Naghihirap', 'Nakaririwasa', 'Masaya', 'Malusog']),
      q(`Ang kanyang ${w('lunggati')} ay maging isang guro.`, ['mithiin', 'takot', 'galit', 'sakit']),
      q(`Nag-alay sila ng ${w('taimtim')} na panalangin.`, ['buong-pusong', 'mabilis na', 'malakas na', 'maikling']),
      q(`${w('Mahinahon')} siyang nagpaliwanag sa nagagalit na kliyente.`, ['Kalmado', 'Magagalitin', 'Maingay', 'Mabilis']),
      q(`${w('Pinagtibay')} ng Senado ang panukalang batas.`, ['Inaprubahan', 'Ibinasura', 'Binasa', 'Isinulat']),
      q(`Masayang naglalaro ang mga ${w('paslit')} sa plaza.`, ['bata', 'matanda', 'binata', 'dalaga']),
    ],
  },
  kasalungat: {
    items: [
      q(`${w('Payak')} ang pamumuhay ng pamilya ni Mang Ben.`, ['Marangya', 'Simple', 'Tahimik', 'Mahirap']),
      q(`${w('Malamig')} ang pagtanggap sa kanila ng mga taga-nayon.`, ['Mainit', 'Matamlay', 'Tahimik', 'Mabagal']),
      q(`${w('Nagwagi')} ang aming koponan sa paligsahan.`, ['Natalo', 'Nanalo', 'Naglaro', 'Umuwi']),
      q(`${w('Malusog')} ang sanggol na isinilang kahapon.`, ['Masakitin', 'Malakas', 'Masigla', 'Mataba']),
      q(`${w('Mababaw')} ang ilog sa tag-araw.`, ['Malalim', 'Makitid', 'Mahaba', 'Malinaw']),
      q(`${w('Bumaba')} ang presyo ng bigas ngayong buwan.`, ['Tumaas', 'Bumagsak', 'Lumiit', 'Nanatili']),
      q(`Itinuring niyang ${w('kaibigan')} ang bagong kapitbahay.`, ['kaaway', 'kasama', 'kapatid', 'kakilala']),
      q(`${w('Masalimuot')} ang problemang hinarap ng konseho.`, ['Simple', 'Magulo', 'Mahirap', 'Malaki']),
    ],
  },
  'wastong-gamit': {
    items: [
      q('Kumain ka ______ gulay araw-araw.', ['ng', 'nang', 'sa', 'na']),
      q('Pumunta sila ______ Lola Rosa noong Linggo.', ['kay', 'sa', 'ni', 'kina'], { note: 'Ginagamit ang “kay” sa isang tiyak na tao; “kina” kung higit sa isa.' }),
      q('Masaya ______ ang mga bata sa bagong palaruan.', ['raw', 'daw', 'din', 'man']),
      q('Nag-aral siya ______ mabuti kaya siya pumasa.', ['nang', 'ng', 'na', 'pang']),
    ],
  },
  'pagkilala-sa-mali': {
    items: [
      err('[[Ang|a]] mga [[estudyante|b]] ay [[nagbasa|c]] [[nang|d]] aklat.', 'd', 'Walang mali'),
      err('[[Kumain|a]] [[kami|b]] [[sa|c]] [[restawran|d]] kagabi.', 'e', 'Walang mali'),
      err('[[Si|a]] Ben [[raw|b]] ang [[nanalo|c]] [[sa|d]] paligsahan.', 'b', 'Walang mali'),
      err('[[Kahapon|a]] [[ay|b]] [[pupunta|c]] ako [[sa|d]] Cebu.', 'c', 'Walang mali'),
    ],
  },
  'pag-unawa-sa-binasa': {
    groups: {
      wika: {
        title: 'Ang Wikang Filipino',
        html: '<p>Itinatadhana ng Saligang Batas ng 1987 na Filipino ang wikang pambansa ng Pilipinas. Habang ito ay nalilinang, ito ay dapat payabungin at pagyamanin salig sa umiiral na mga wika ng bansa at iba pang mga wika. Dahil dito, patuloy na tumatanggap ang Filipino ng mga salita mula sa iba’t ibang wikang katutubo gaya ng Cebuano, Ilokano at Hiligaynon, gayundin mula sa Ingles at Espanyol. Tuwing Agosto ay ipinagdiriwang ang Buwan ng Wikang Pambansa upang ipaalala sa mamamayan ang halaga ng sariling wika sa pagkakaisa ng bansa.</p>',
      },
      basura: {
        title: 'Basura sa Lungsod',
        html: '<p>Araw-araw, libu-libong tonelada ng basura ang nalilikha sa mga lungsod ng bansa. Malaking bahagi nito ay nabubulok, gaya ng tirang pagkain at dahon, na maaari sanang gawing compost. Ang iba naman ay maaaring i-recycle, tulad ng papel, bote at lata. Ngunit kapag hindi pinaghihiwalay ang basura sa pinagmulan nito, napupunta ang lahat sa tambakan at mabilis itong napupuno. Kaya mahalaga ang disiplina ng bawat sambahayan sa paghihiwalay ng basura.</p>',
      },
    },
    items: [
      q('Ayon sa seleksiyon, ano ang wikang pambansa ng Pilipinas?', ['Filipino', 'Tagalog', 'Ingles', 'Cebuano'], { g: 'wika' }),
      q('Saan nagmumula ang mga salitang idinaragdag sa Filipino?', ['Sa mga wikang katutubo at iba pang wika', 'Sa wikang Ingles lamang', 'Sa wikang Espanyol lamang', 'Sa mga diksiyonaryong banyaga lamang'], { g: 'wika' }),
      q('Kailan ipinagdiriwang ang Buwan ng Wikang Pambansa?', ['Agosto', 'Hunyo', 'Disyembre', 'Marso'], { g: 'wika' }),
      q('Ang salitang “payabungin” ay nangangahulugang', ['paunlarin', 'kalimutan', 'baguhin ang baybay', 'ipagbawal'], { g: 'wika' }),
      q('Ano ang pangunahing mensahe ng seleksiyon?', ['Mahalaga ang paghihiwalay ng basura sa bawat tahanan.', 'Dapat magtayo ng mas maraming tambakan.', 'Hindi na maaaring i-recycle ang papel.', 'Ang pagkain ay hindi nabubulok.'], { g: 'basura' }),
      q('Alin sa mga sumusunod ang maaaring gawing compost?', ['Tirang pagkain at dahon', 'Bote at lata', 'Plastik na supot', 'Baterya'], { g: 'basura' }),
      q('Ano ang nangyayari kapag hindi pinaghihiwalay ang basura?', ['Napupunta ang lahat sa tambakan at mabilis itong napupuno.', 'Lumiliit ang dami ng basura.', 'Nagiging compost ang lahat ng basura.', 'Tumataas ang presyo ng papel.'], { g: 'basura' }),
      q('Ang salitang “sambahayan” ay tumutukoy sa', ['isang tahanan o pamilyang magkakasama sa bahay', 'isang paaralan', 'isang pamilihan', 'isang tanggapan ng gobyerno'], { g: 'basura' }),
    ],
  },
};
