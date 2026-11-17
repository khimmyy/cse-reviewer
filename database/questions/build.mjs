// Builds the CSE question bank: ../data/questions.json and a printable review-sheet.md next to this file.
// Sections are defined below and in more-questions.mjs; extra-verbal.mjs and extra-other.mjs add more items to them. Each item is written with the correct choice FIRST; the
// build shuffles choices (seeded, so output is stable) and records the correct index in `ans`. Math items carry a
// `calc` value that the build checks against the key, so a wrong key stops the build.
//
//   node database/questions/build.mjs      (then: php artisan db:seed)

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const q = (stem, opts, extra = {}) => ({ stem, opts, ...extra });
const peso = (n) => '₱' + n.toLocaleString('en-US');

const sections = [
  {
    id: 'ra-6713', cat: 'General Information', title: 'Code of Conduct (R.A. 6713)',
    dir: 'Choose the best answer.',
    items: [
      q('R.A. 6713 is also known as the', ['Code of Conduct and Ethical Standards for Public Officials and Employees', 'Anti-Graft and Corrupt Practices Act', 'Government Procurement Reform Act', 'Civil Service Law'], { note: 'The Anti-Graft and Corrupt Practices Act is R.A. 3019; the procurement law is R.A. 9184.' }),
      q('R.A. 6713 was approved in', ['1989', '1987', '1991', '1960']),
      q('Under R.A. 6713, public officials and employees must respond to letters, telegrams and other requests from the public within how many working days from receipt?', ['15', '5', '10', '30'], { note: 'Section 5(a). Separate processing times for frontline transactions are set by the Ease of Doing Business Act (R.A. 11032).' }),
      q('The Statement of Assets, Liabilities and Net Worth (SALN) must be filed on or before', ['April 30 of every year', 'January 31 of every year', 'June 30 of every year', 'December 31 of every year']),
      q('SALN stands for', ['Statement of Assets, Liabilities and Net Worth', 'Summary of Assets, Loans and Net Income', 'Statement of Accounts, Liabilities and Net Income', 'Sworn Annual List of Net Worth']),
      q('Which of the following is NOT one of the norms of conduct listed in Section 4 of R.A. 6713?', ['Seniority', 'Simple living', 'Political neutrality', 'Responsiveness to the public'], { note: 'The eight norms: commitment to public interest, professionalism, justness and sincerity, political neutrality, responsiveness to the public, nationalism and patriotism, commitment to democracy, and simple living.' }),
      q('“Public officials and employees shall lead modest lives appropriate to their positions and income.” This describes the norm of', ['simple living', 'professionalism', 'justness and sincerity', 'commitment to public interest']),
      q('Providing service to everyone without unfair discrimination, regardless of party affiliation or preference, is the norm of', ['political neutrality', 'nationalism and patriotism', 'commitment to democracy', 'responsiveness to the public']),
      q('“Public officials and employees shall always uphold the public interest over and above personal interest.” This is the norm of', ['commitment to public interest', 'justness and sincerity', 'professionalism', 'simple living']),
      q('Which norm requires public officials to discourage wrong perceptions of their roles as dispensers or peddlers of undue patronage?', ['Professionalism', 'Simple living', 'Political neutrality', 'Nationalism and patriotism']),
      q('Under the rules implementing R.A. 6713, which gift may a public employee accept?', ['An unsolicited gift of nominal value not given in anticipation of a favor', 'Cash from a client whose application is still pending', 'A gift from a supplier bidding for a contract with the office', 'Any gift worth less than one month’s salary']),
      q('Prohibitions on private practice related to one’s former office continue to apply for how long after resignation, retirement or separation?', ['One year', 'Six months', 'Two years', 'Five years'], { note: 'Section 7(b).' }),
      q('An official with a conflict of interest must divest themselves of their shareholdings or interest within how many days from assumption of office?', ['60', '30', '90', '15'], { note: 'Section 9.' }),
      q('Which agency has the primary responsibility for the administration and enforcement of R.A. 6713?', ['Civil Service Commission', 'Office of the Ombudsman', 'Commission on Audit', 'Department of Justice'], { note: 'Section 12.' }),
      q('Under R.A. 6713, the “family” of a public official means their', ['spouse and unmarried children under 18 years of age', 'relatives within the fourth civil degree', 'spouse, parents and siblings', 'children of any age and their spouses']),
      q('Official papers and documents should contain, as far as practicable, not more than how many signatories?', ['Three', 'Two', 'Five', 'Seven'], { note: 'Section 5(c).' }),
      q('Using or divulging confidential information officially known to an employee in order to further their private interests is', ['prohibited by R.A. 6713', 'allowed if done after office hours', 'allowed with the supervisor’s verbal consent', 'allowed once the employee has resigned']),
      q('An administrative violation of R.A. 6713 may be penalized with a fine not exceeding the equivalent of how many months’ salary?', ['Six', 'Three', 'Twelve', 'One'], { note: 'Section 11(a): a fine of up to six months’ salary, suspension of up to one year, or removal, depending on gravity.' }),
    ],
  },
  {
    id: 'constitution', cat: 'General Information', title: 'Philippine Constitution',
    dir: 'Choose the answer that makes each statement correct.',
    items: [
      q('The 1987 Constitution was ratified in a plebiscite held on', ['February 2, 1987', 'February 25, 1986', 'June 12, 1987', 'October 15, 1986']),
      q('The 1987 Constitution has how many articles?', ['18', '17', '16', '22']),
      q('The Bill of Rights is found in Article', ['III', 'II', 'IV', 'XIII']),
      q('The President of the Philippines is elected for', ['a single six-year term without reelection', 'a four-year term with one reelection', 'a six-year term with one reelection', 'a five-year term without reelection']),
      q('A Senator must be at least how many years old on the day of the election?', ['35', '40', '30', '25']),
      q('A Member of the House of Representatives must be at least how many years old on the day of the election?', ['25', '21', '30', '35']),
      q('The Senate is composed of how many Senators?', ['24', '12', '30', '48']),
      q('Members of the House of Representatives may serve no more than', ['three consecutive terms', 'two consecutive terms', 'one term', 'four consecutive terms']),
      q('The Supreme Court is composed of', ['a Chief Justice and fourteen Associate Justices', 'a Chief Justice and twelve Associate Justices', 'fifteen Associate Justices', 'a Chief Justice and ten Associate Justices']),
      q('A proclamation of martial law or suspension of the privilege of the writ of habeas corpus may last for a period not exceeding', ['60 days', '30 days', '90 days', '6 months']),
      q('The sole power to initiate all cases of impeachment belongs to the', ['House of Representatives', 'Senate', 'Supreme Court', 'Office of the Ombudsman']),
      q('No person shall be convicted in an impeachment trial without the concurrence of', ['two-thirds of all the Members of the Senate', 'a majority of all the Members of the Senate', 'three-fourths of all the Members of the Senate', 'two-thirds of all the Members of Congress']),
      q('The three independent Constitutional Commissions are the', ['Civil Service Commission, Commission on Elections and Commission on Audit', 'Civil Service Commission, Commission on Human Rights and Commission on Audit', 'Commission on Elections, Office of the Ombudsman and Commission on Audit', 'Commission on Human Rights, Commission on Elections and Civil Service Commission']),
      q('The Chairman and Commissioners of the Civil Service Commission serve a term of', ['seven years without reappointment', 'six years with one reappointment', 'five years without reappointment', 'seven years with one reappointment']),
      q('To vote, a Filipino citizen must be at least 18 years old and must have resided in the Philippines for at least one year and in the place where they propose to vote for at least', ['six months', 'one year', 'three months', 'two years']),
      q('Congress may override a presidential veto by a vote of', ['two-thirds of all the Members of each House', 'a majority of all the Members of each House', 'three-fourths of the Members present', 'two-thirds of the Senate only']),
      q('Which of the following is prohibited for officers and employees in the civil service?', ['Engaging in any electioneering or partisan political campaign', 'Joining a union or employees’ association', 'Voting in national elections', 'Joining a professional organization'], { note: 'Article IX-B, Section 2(4). The right to self-organization is guaranteed by Section 2(5).' }),
      q('“Public office is a public trust” is the opening statement of the article on', ['Accountability of Public Officers', 'the Executive Department', 'the Civil Service Commission', 'Declaration of Principles and State Policies']),
      q('Amendments through people’s initiative require a petition of at least 12% of all registered voters, with every legislative district represented by at least', ['3% of its registered voters', '5% of its registered voters', '10% of its registered voters', '1% of its registered voters']),
      q('The national language of the Philippines is', ['Filipino', 'Tagalog', 'English', 'Pilipino']),
    ],
  },
  {
    id: 'peace-human-rights', cat: 'General Information', title: 'Peace and Human Rights',
    dir: 'Choose the best answer.',
    items: [
      q('The Universal Declaration of Human Rights was adopted by the UN General Assembly on', ['December 10, 1948', 'October 24, 1945', 'June 26, 1945', 'December 16, 1966'], { note: 'December 10 is observed as Human Rights Day. December 16, 1966 is when the two international covenants (ICCPR and ICESCR) were adopted.' }),
      q('The independent office created by the 1987 Constitution to investigate human rights violations is the', ['Commission on Human Rights', 'National Bureau of Investigation', 'Department of Justice', 'Office of the Solicitor General']),
      q('Human rights are said to be inalienable because they', ['cannot be taken away or given up', 'apply only to citizens', 'are granted by the government', 'can be bought and sold']),
      q('Freedom of speech and the right to vote are examples of', ['civil and political rights', 'economic, social and cultural rights', 'collective or solidarity rights', 'property rights only']),
      q('The rights to education, work and health are classified as', ['economic, social and cultural rights', 'civil and political rights', 'solidarity rights', 'procedural rights']),
      q('The right to development and the right to a healthy environment, held by peoples as a group, are often called', ['third-generation (solidarity) rights', 'first-generation rights', 'second-generation rights', 'statutory rights']),
      q('In peace studies, the mere absence of direct violence such as war is called', ['negative peace', 'positive peace', 'structural peace', 'cultural peace']),
      q('Harm caused by unjust social systems, such as poverty and discrimination built into institutions, is called', ['structural violence', 'direct violence', 'negative peace', 'civil disobedience']),
      q('Positive peace refers to', ['the presence of justice, equality and conditions that meet people’s needs', 'a ceasefire between armed groups', 'the absence of war only', 'military strength that deters attacks']),
      q('R.A. 9262 is the', ['Anti-Violence Against Women and Their Children Act of 2004', 'Magna Carta of Women', 'Safe Spaces Act', 'Anti-Torture Act of 2009']),
      q('R.A. 9745 is the', ['Anti-Torture Act of 2009', 'Anti-Trafficking in Persons Act', 'Human Security Act', 'Magna Carta for Disabled Persons']),
      q('The law that penalizes gender-based sexual harassment in streets, public spaces, online and workplaces is the', ['Safe Spaces Act (R.A. 11313)', 'Magna Carta of Women (R.A. 9710)', 'Anti-Torture Act (R.A. 9745)', 'Indigenous Peoples’ Rights Act (R.A. 8371)']),
      q('The law that provides reparation and recognition to victims of human rights violations during the Marcos martial law regime is', ['R.A. 10368', 'R.A. 9745', 'R.A. 7610', 'R.A. 9262']),
      q('The law that created the Bangsamoro Autonomous Region in Muslim Mindanao (BARMM) is', ['R.A. 11054', 'R.A. 6734', 'R.A. 9054', 'R.A. 10121'], { note: 'R.A. 6734 and R.A. 9054 were the organic acts of the former ARMM.' }),
      q('The law that recognizes and protects the rights of indigenous cultural communities to their ancestral domains is', ['R.A. 8371', 'R.A. 7160', 'R.A. 9710', 'R.A. 7277']),
      q('The international treaty that sets out the civil, political, economic, social and cultural rights of children is the', ['UN Convention on the Rights of the Child', 'Convention on the Elimination of All Forms of Discrimination Against Women', 'Geneva Conventions', 'Rome Statute']),
      q('The body of law that limits the effects of armed conflict and protects people who are not taking part in the fighting is', ['international humanitarian law', 'international trade law', 'criminal procedure', 'administrative law']),
      q('The remedy available to a person whose right to life, liberty or security is violated or threatened by an unlawful act of a public official or private individual is the writ of', ['amparo', 'kalikasan', 'certiorari', 'mandamus']),
    ],
  },
  {
    id: 'environment', cat: 'General Information', title: 'Environment Management and Protection',
    dir: 'Choose the best answer.',
    items: [
      q('R.A. 9003 is the', ['Ecological Solid Waste Management Act of 2000', 'Philippine Clean Air Act of 1999', 'Philippine Clean Water Act of 2004', 'Climate Change Act of 2009']),
      q('R.A. 8749 is the', ['Philippine Clean Air Act of 1999', 'Philippine Clean Water Act of 2004', 'Ecological Solid Waste Management Act of 2000', 'Wildlife Resources Conservation and Protection Act']),
      q('R.A. 9275 is the', ['Philippine Clean Water Act of 2004', 'Philippine Clean Air Act of 1999', 'Toxic Substances and Hazardous Wastes Control Act', 'Philippine Fisheries Code']),
      q('The Climate Change Act of 2009 (R.A. 9729) created the', ['Climate Change Commission', 'Department of Environment and Natural Resources', 'National Disaster Risk Reduction and Management Council', 'Environmental Management Bureau']),
      q('The lead government agency for the conservation and management of the environment and natural resources is the', ['DENR', 'DILG', 'DOST', 'DA']),
      q('Under R.A. 9003, the barangay facility where recyclable and compostable wastes are sorted and processed is the', ['Materials Recovery Facility', 'Sanitary Landfill', 'Sewage Treatment Plant', 'Transfer Station for Hazardous Waste']),
      q('Which of the following is prohibited under R.A. 9003?', ['Open burning of solid waste', 'Composting kitchen scraps', 'Segregating waste at the source', 'Selling recyclable bottles']),
      q('The legal remedy for environmental damage serious enough to harm the life, health or property of people in two or more cities or provinces is the writ of', ['kalikasan', 'amparo', 'habeas data', 'habeas corpus']),
      q('The Supreme Court case Oposa v. Factoran is known for recognizing', ['intergenerational responsibility for a balanced and healthful ecology', 'the right to information on public concern', 'the ban on open-pit mining', 'the right of fisherfolk to municipal waters']),
      q('Under Article II, Section 16 of the 1987 Constitution, the State shall protect and advance the right of the people to', ['a balanced and healthful ecology', 'free electricity', 'own forest land', 'unlimited use of natural resources']),
      q('The Montreal Protocol aims to protect the', ['ozone layer, by phasing out ozone-depleting substances', 'coral reefs, by banning dynamite fishing', 'tropical forests, by banning logging', 'oceans, by banning oil tankers']),
      q('The Paris Agreement aims to limit global warming to', ['well below 2 °C above pre-industrial levels', 'exactly 0 °C above pre-industrial levels', '5 °C above present levels', '3 °C above pre-industrial levels']),
      q('The main greenhouse gas released by burning coal, oil and gas is', ['carbon dioxide', 'oxygen', 'nitrogen', 'argon']),
      q('Excess fertilizer runoff that causes algal blooms and lowers oxygen in lakes and seas is called', ['eutrophication', 'desertification', 'sedimentation', 'acidification']),
      q('Tubbataha Reefs Natural Park, a UNESCO World Heritage Site, is located in the', ['Sulu Sea', 'Celebes Sea', 'Sibuyan Sea', 'Philippine Sea']),
      q('Before an environmentally critical project may proceed under the Environmental Impact Statement System (P.D. 1586), it must secure a(n)', ['Environmental Compliance Certificate', 'Mayor’s Permit only', 'Certificate of Eligibility', 'Building Permit only']),
      q('Mangrove forests are important mainly because they', ['protect coastlines from storm surges and serve as fish nurseries', 'are the main source of timber for export', 'prevent rain from reaching the shore', 'increase the salt content of rice fields']),
      q('The Philippine Disaster Risk Reduction and Management Act of 2010 is', ['R.A. 10121', 'R.A. 9729', 'R.A. 7586', 'R.A. 9147']),
    ],
  },
  {
    id: 'assumptions-conclusions', cat: 'Analytical Ability', title: 'Assumptions and Conclusions',
    dir: 'Read each statement carefully and choose the best answer based only on the information given.',
    items: [
      q('All clerks in the office passed the Career Service Examination. Ana is a clerk in the office. Which must be true?', ['Ana passed the Career Service Examination.', 'Ana is a supervisor.', 'Everyone who passed the examination is a clerk.', 'Ana took the Professional level.']),
      q('Some engineers are artists. All artists are creative. Which must be true?', ['Some engineers are creative.', 'All engineers are creative.', 'No engineer is creative.', 'All creative people are artists.']),
      q('No reptile has fur. All snakes are reptiles. Which must be true?', ['No snake has fur.', 'Some snakes have fur.', 'All animals without fur are snakes.', 'Some reptiles are not snakes.']),
      q('If it rains, the program will be moved indoors. The program was not moved indoors. Which must be true?', ['It did not rain.', 'It rained.', 'The program was cancelled.', 'Nothing can be concluded about the rain.']),
      q('If the budget is approved, the road will be repaired. The road was repaired. What can be concluded?', ['Nothing definite can be concluded about the budget.', 'The budget was approved.', 'The budget was not approved.', 'The road will be repaired again.'], { note: 'The road could have been repaired for another reason. Concluding that the budget was approved is the fallacy of affirming the consequent.' }),
      q('Either Ben or Carla will lead the team. Ben will not lead the team. Which must be true?', ['Carla will lead the team.', 'Neither will lead the team.', 'Both will lead the team.', 'Ben will lead a different team.']),
      q('All managers attend the Monday meeting. Rico attends the Monday meeting. Which is true?', ['It cannot be determined whether Rico is a manager.', 'Rico is a manager.', 'Rico is not a manager.', 'Only managers attend the Monday meeting.']),
      q('Only registered voters may vote. Maria voted. Which must be true?', ['Maria is a registered voter.', 'Maria is a first-time voter.', 'All registered voters voted.', 'Maria is a government employee.']),
      q('“Use the new online filing system so your application is processed faster.” This statement assumes that', ['the online system processes applications faster than the old method', 'everyone owns a computer', 'the old system will be abolished', 'all applications will be approved']),
      q('“The mayor ordered more streetlights on Rizal Street to reduce crimes at night.” This decision assumes that', ['better lighting helps reduce crimes at night', 'crimes happen only at night', 'streetlights are inexpensive', 'the police are inefficient']),
      q('Reading scores in a town rose after a public library opened, so someone concludes that the library caused the rise. Which statement most WEAKENS this conclusion?', ['That same year, the schools hired more reading teachers.', 'The library is open on weekends.', 'Many students borrow books from the library.', 'The library was built with public funds.']),
      q('“Employees who take short breaks are more productive, so the office should allow short breaks.” Which statement most STRENGTHENS this argument?', ['Offices that introduced short breaks recorded higher output.', 'Some employees dislike taking breaks.', 'Breaks reduce the hours spent on work.', 'The office already has a lounge.']),
      q('Every applicant who submitted complete documents was interviewed. Leo was not interviewed. Which must be true?', ['Leo did not submit complete documents.', 'Leo submitted complete documents.', 'Leo was hired.', 'Leo will be interviewed next week.']),
    ],
  },
  {
    id: 'data-interpretation', cat: 'Analytical Ability', title: 'Data Interpretation',
    dir: 'Study each table, then answer the questions that follow it. The figures are made up for practice.',
    groups: {
      t1: {
        title: 'Table 1. Applicants and passers in a municipal hiring exam',
        html: '<div class="tw"><table><thead><tr><th>Year</th><th>Applicants</th><th>Passers</th></tr></thead><tbody><tr><td>2022</td><td>400</td><td>60</td></tr><tr><td>2023</td><td>500</td><td>80</td></tr><tr><td>2024</td><td>640</td><td>96</td></tr><tr><td>2025</td><td>800</td><td>136</td></tr></tbody></table></div>',
      },
      t2: {
        title: 'Table 2. Allocation of a barangay’s ₱2,400,000 annual budget',
        html: '<div class="tw"><table><thead><tr><th>Item</th><th>Share</th></tr></thead><tbody><tr><td>Health</td><td>25%</td></tr><tr><td>Education</td><td>20%</td></tr><tr><td>Infrastructure</td><td>30%</td></tr><tr><td>Peace and order</td><td>15%</td></tr><tr><td>Others</td><td>10%</td></tr></tbody></table></div>',
      },
    },
    items: [
      q('In which year was the passing rate highest?', ['2025', '2022', '2023', '2024'], { g: 't1', calc: () => { const d = { 2022: [400, 60], 2023: [500, 80], 2024: [640, 96], 2025: [800, 136] }; return Object.entries(d).sort((a, b) => b[1][1] / b[1][0] - a[1][1] / a[1][0])[0][0]; } }),
      q('How many applicants passed from 2022 to 2025 in all?', ['372', '336', '412', '360'], { g: 't1', calc: () => 60 + 80 + 96 + 136 }),
      q('By what percent did the number of applicants increase from 2022 to 2025?', ['100%', '50%', '80%', '200%'], { g: 't1', calc: () => (800 - 400) / 400 * 100 + '%' }),
      q('What was the passing rate in 2024?', ['15%', '16%', '17%', '96%'], { g: 't1', calc: () => 96 / 640 * 100 + '%' }),
      q('What was the average number of applicants per year?', ['585', '560', '600', '620'], { g: 't1', calc: () => (400 + 500 + 640 + 800) / 4 }),
      q('How much is allotted to infrastructure?', [peso(720000), peso(600000), peso(480000), peso(750000)], { g: 't2', calc: () => peso(2400000 * 0.30) }),
      q('How much more is allotted to health than to peace and order?', [peso(240000), peso(120000), peso(360000), peso(600000)], { g: 't2', calc: () => peso(2400000 * (0.25 - 0.15)) }),
      q('If the total budget increases by 10% and the shares stay the same, how much will education receive?', [peso(528000), peso(480000), peso(500000), peso(576000)], { g: 't2', calc: () => peso(Math.round(2400000 * 1.1 * 0.20)) }),
      q('What is the ratio of the education share to the “others” share?', ['2 : 1', '1 : 2', '4 : 1', '3 : 2'], { g: 't2' }),
      q('If the budget were shown as a pie chart, how many degrees would health and education together cover?', ['162°', '135°', '180°', '144°'], { g: 't2', calc: () => Math.round(360 * 0.45) + '°' }),
    ],
  },
  {
    id: 'number-series', cat: 'Numerical Ability', title: 'Number Series',
    dir: 'Find the pattern in each series, then choose the number that comes next.',
    items: [
      // seq: the given terms; next: the rule's next term (the build checks it against the key)
      q('2, 6, 18, 54, ___', ['162', '108', '72', '216'], { seq: [2, 6, 18, 54], next: (s) => s.at(-1) * 3 }),
      q('3, 7, 15, 31, ___', ['63', '62', '47', '64'], { seq: [3, 7, 15, 31], next: (s) => s.at(-1) * 2 + 1 }),
      q('1, 4, 9, 16, 25, ___', ['36', '30', '35', '49'], { seq: [1, 4, 9, 16, 25], next: (s) => (s.length + 1) ** 2 }),
      q('1, 1, 2, 3, 5, 8, ___', ['13', '11', '12', '16'], { seq: [1, 1, 2, 3, 5, 8], next: (s) => s.at(-1) + s.at(-2) }),
      q('100, 95, 85, 70, ___', ['50', '55', '45', '60'], { seq: [100, 95, 85, 70], next: (s) => s.at(-1) - 5 * s.length }),
      q('2, 3, 5, 7, 11, 13, ___', ['17', '15', '19', '16'], { note: 'These are the prime numbers.', seq: [2, 3, 5, 7, 11, 13], next: () => 17 }),
      q('1, 8, 27, 64, ___', ['125', '100', '81', '216'], { seq: [1, 8, 27, 64], next: (s) => (s.length + 1) ** 3 }),
      q('4, 9, 7, 12, 10, ___', ['15', '13', '8', '14'], { note: 'The pattern alternates +5 and −2.', seq: [4, 9, 7, 12, 10], next: (s) => s.at(-1) + 5 }),
      q('81, 27, 9, 3, ___', ['1', '0', '2', '1/3'], { seq: [81, 27, 9, 3], next: (s) => s.at(-1) / 3 }),
      q('2, 4, 12, 48, ___', ['240', '96', '192', '144'], { note: 'Multiply by 2, 3, 4, then 5.', seq: [2, 4, 12, 48], next: (s) => s.at(-1) * (s.length + 1) }),
      q('1, 3, 6, 10, 15, ___', ['21', '20', '18', '25'], { seq: [1, 3, 6, 10, 15], next: (s) => s.at(-1) + s.length + 1 }),
      q('7, 10, 8, 11, 9, ___', ['12', '10', '7', '13'], { note: 'The pattern alternates +3 and −2.', seq: [7, 10, 8, 11, 9], next: (s) => s.at(-1) + 3 }),
      q('0, 3, 8, 15, 24, ___', ['35', '33', '32', '36'], { note: 'Each term is n² − 1.', seq: [0, 3, 8, 15, 24], next: (s) => (s.length + 1) ** 2 - 1 }),
      q('3, 6, 11, 18, 27, ___', ['38', '36', '35', '40'], { note: 'The differences are 3, 5, 7, 9, then 11.', seq: [3, 6, 11, 18, 27], next: (s) => s.at(-1) + 2 * s.length + 1 }),
      q('120, 60, 20, 5, ___', ['1', '2', '0', '5/2'], { note: 'Divide by 2, 3, 4, then 5.', seq: [120, 60, 20, 5], next: (s) => s.at(-1) / (s.length + 1) }),
    ],
  },
  {
    id: 'word-problems', cat: 'Numerical Ability', title: 'Word Problems',
    dir: 'Solve each problem and choose the correct answer.',
    items: [
      q('A worker earns ₱650 a day. After a 5% deduction, how much is the take-home pay for 22 working days?', [peso(13585), peso(14300), peso(13000), peso(13650)], { calc: () => peso(650 * 22 * 0.95) }),
      q('Ana can finish a report in 6 days and Ben can finish it in 3 days. Working together, how many days will they need?', ['2', '4.5', '3', '9'], { calc: () => Math.round(1 / (1 / 6 + 1 / 3)) }),
      q('A bag priced at ₱1,200 is sold at a 25% discount. What is the sale price?', [peso(900), peso(950), peso(300), peso(1175)], { calc: () => peso(1200 * 0.75) }),
      q('A shirt was sold for ₱780 after a 35% discount. What was the original price?', [peso(1200), peso(1053), peso(1100), peso(1150)], { calc: () => peso(Math.round(780 / 0.65)) }),
      q('The ratio of boys to girls in a class of 40 is 3 : 5. How many girls are there?', ['25', '15', '24', '30'], { calc: () => 40 * 5 / 8 }),
      q('A car travels 240 km in 4 hours. At the same speed, how far will it go in 6.5 hours?', ['390 km', '360 km', '400 km', '420 km'], { calc: () => 240 / 4 * 6.5 + ' km' }),
      q('How much simple interest does ₱50,000 earn at 6% a year for 3 years?', [peso(9000), peso(3000), peso(9550), peso(18000)], { calc: () => peso(50000 * 0.06 * 3) }),
      q('The average of five numbers is 18. Four of them are 12, 15, 20 and 25. What is the fifth number?', ['18', '16', '20', '22'], { calc: () => 18 * 5 - (12 + 15 + 20 + 25) }),
      q('One pipe fills a tank in 4 hours. A drain empties it in 6 hours. If both are open, how many hours will it take to fill the empty tank?', ['12', '10', '5', '2.4'], { calc: () => Math.round(1 / (1 / 4 - 1 / 6)) }),
      q('A father is three times as old as his son. In 12 years, he will be twice as old as his son. How old is the son now?', ['12', '10', '14', '18'], { calc: () => { for (let s = 1; s < 100; s++) if (3 * s + 12 === 2 * (s + 12)) return s; } }),
      q('The sum of three consecutive even integers is 78. What is the largest?', ['28', '26', '30', '24'], { calc: () => 78 / 3 + 2 }),
      q('15% of what number is 45?', ['300', '675', '250', '450'], { calc: () => 45 / 0.15 }),
      q('How many liters of water must be added to 10 liters of a 30% salt solution to make it a 20% solution?', ['5', '10', '3', '15'], { calc: () => Math.round(10 * 0.30 / 0.20 - 10) }),
      q('A rectangle has a perimeter of 56 m. Its length is 4 m more than its width. What is its area?', ['192 m²', '180 m²', '196 m²', '208 m²'], { calc: () => { const w = (56 / 2 - 4) / 2; return w * (w + 4) + ' m²'; } }),
      q('A clerk types 45 words per minute. How long will it take to type a 2,700-word report?', ['1 hour', '45 minutes', '1 hour 15 minutes', '1 hour 30 minutes'], { calc: () => (2700 / 45 === 60 ? '1 hour' : '?') }),
      q('A jar has 25 coins, all ₱5 and ₱10 coins, worth ₱180 in all. How many ₱10 coins are there?', ['11', '14', '10', '12'], { calc: () => (180 - 5 * 25) / 5 }),
    ],
  },
  {
    id: 'spelling', cat: 'Clerical Ability', title: 'Spelling',
    dir: 'Choose the word that is spelled correctly.',
    items: [
      ['accommodate', 'acommodate', 'accomodate', 'acomodate'],
      ['occurrence', 'occurence', 'ocurrence', 'occurrance'],
      ['separate', 'seperate', 'separete', 'seperete'],
      ['necessary', 'neccessary', 'necesary', 'neccesary'],
      ['embarrass', 'embarass', 'embbarass', 'embarras'],
      ['maintenance', 'maintainance', 'maintenence', 'maintanance'],
      ['privilege', 'priviledge', 'privelege', 'privilage'],
      ['receive', 'recieve', 'receeve', 'receve'],
      ['conscientious', 'consciencious', 'conscientous', 'consientious'],
      ['bureaucracy', 'beaurocracy', 'bureacracy', 'burocracy'],
      ['questionnaire', 'questionaire', 'questionnair', 'quessionnaire'],
      ['liaison', 'liason', 'laison', 'liasion'],
      ['commitment', 'committment', 'comitment', 'commitmant'],
      ['miscellaneous', 'miscelaneous', 'miscellanous', 'misellaneous'],
      ['millennium', 'millenium', 'milennium', 'milenium'],
      ['definitely', 'definately', 'definitly', 'defenitely'],
    ].map((opts) => q('', opts)),
  },
];

// ---- build -------------------------------------------------------------------------------------
import more from './more-questions.mjs';
import extraVerbal from './extra-verbal.mjs';
import extraOther from './extra-other.mjs';
import abstract from './abstract.mjs';

const CATEGORY_ORDER = ['Verbal Ability', 'Analytical Ability', 'Numerical Ability', 'Clerical Ability', 'General Information'];
const SECTION_ORDER = ['synonyms', 'antonyms', 'sentence-completion', 'error-recognition', 'paragraph-organization', 'reading-comprehension',
  'kasingkahulugan', 'kasalungat', 'wastong-gamit', 'pagkilala-sa-mali', 'pag-unawa-sa-binasa',
  'word-analogy', 'assumptions-conclusions', 'data-interpretation', 'abstract-reasoning',
  'basic-operations', 'number-series', 'word-problems',
  'filing', 'spelling',
  'constitution', 'ra-6713', 'peace-human-rights', 'environment'];
const all = [...sections, ...more, abstract];
// Append the extra questions (and any extra passages or tables) to their sections.
for (const extra of [extraVerbal, extraOther]) {
  for (const [id, add] of Object.entries(extra)) {
    const s = all.find((x) => x.id === id);
    if (!s) throw new Error(`extra questions for unknown section ${id}`);
    for (const k of Object.keys(add.groups || {})) if (s.groups?.[k]) throw new Error(`${id}: passage key ${k} already used`);
    s.groups = { ...(s.groups || {}), ...(add.groups || {}) };
    if (!Object.keys(s.groups).length) delete s.groups;
    s.items = [...s.items, ...add.items];
  }
}
all.forEach((s) => {
  if (!CATEGORY_ORDER.includes(s.cat)) throw new Error(`unknown category ${s.cat}`);
  if (!SECTION_ORDER.includes(s.id)) throw new Error(`section ${s.id} missing from SECTION_ORDER`);
});
all.sort((a, b) => SECTION_ORDER.indexOf(a.id) - SECTION_ORDER.indexOf(b.id));

let seed = 20261118;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const errors = [];
const out = { sections: [] };
const letters = 'abcde';
const fileKey = (name) => name.toLowerCase();
const seenFigures = new Map();

// Plain-text version of a stem or passage for the Markdown review sheet.
const plain = (html) => html
  .replace(/<span class="tw">(.*?)<\/span>/g, '**$1**')
  .replace(/<u>(.*?)<\/u><sub>(.)<\/sub>/g, '__$1__ ($2)')
  .replace(/<ol class="st">/g, '\n').replace(/<li>/g, '\n   - ').replace(/<\/?[^>]+>/g, '');

let md = '# CSE Practice Questions\n\nWritten to cover the CSC Career Service Examination scope: Verbal, Analytical, Numerical and Clerical Ability, and General Information. Answers are at the end of each section.\n';

for (const s of all) {
  const items = s.items.map((it, i) => {
    let stem, opts, ans, figure = null;
    if (it.figure) {
      // The option pictures are shuffled together; the text choices are just labels.
      if (new Set(it.options).size !== it.options.length) errors.push(`${s.id} #${i + 1}: two figure choices look the same`);
      const fingerprint = (it.img || '') + [...it.options].sort().join('');
      if (seenFigures.has(fingerprint)) errors.push(`${s.id} #${i + 1}: same figures as #${seenFigures.get(fingerprint)}`);
      seenFigures.set(fingerprint, i + 1);
      const order = shuffle(it.options.map((_, k) => k));
      figure = { oimg: order.map((k) => it.options[k]), oimgw: order.map(() => 100) };
      if (it.img) Object.assign(figure, { img: it.img, imgw: it.imgw });
      stem = it.stem;
      opts = order.map((_, k) => `Figure ${letters[k]}`);
      ans = order.indexOf(0);
    } else if (it.err) {
      // [[text|a]] -> underlined text with its letter; choices keep a-e order, e = no error.
      const parts = [...it.stem.matchAll(/\[\[(.+?)\|([a-d])\]\]/g)];
      if (parts.map((p) => p[2]).join('') !== 'abcd') errors.push(`${s.id} #${i + 1}: underlines must be a, b, c, d in order`);
      stem = it.stem.replace(/\[\[(.+?)\|([a-d])\]\]/g, '<u>$1</u><sub>$2</sub>');
      opts = [...parts.map((p) => p[1]), it.noError];
      ans = letters.indexOf(it.ans);
    } else if (it.filing) {
      const sorted = [...it.names].sort((a, b) => (fileKey(a) < fileKey(b) ? -1 : 1));
      const key = it.pick === 'first' ? sorted[0] : sorted.at(-1);
      stem = `Which name should be filed ${it.pick.toUpperCase()}?`;
      opts = shuffle([...it.names]);
      ans = opts.indexOf(key);
    } else {
      const key = it.opts[0];
      if (it.calc) { const v = String(it.calc()); if (v !== key) errors.push(`${s.id} #${i + 1}: key "${key}" but computed "${v}"`); }
      if (it.seq) { const v = String(it.next(it.seq)); if (v !== key) errors.push(`${s.id} #${i + 1}: key "${key}" but series gives "${v}"`); }
      stem = it.stem || 'Which word is spelled correctly?';
      opts = shuffle([...it.opts]);
      ans = opts.indexOf(key);
    }
    if (new Set(opts).size !== opts.length) errors.push(`${s.id} #${i + 1}: duplicate choices`);
    if (!(ans >= 0)) errors.push(`${s.id} #${i + 1}: no answer`);
    if (it.g && !s.groups?.[it.g]) errors.push(`${s.id} #${i + 1}: unknown passage ${it.g}`);
    const item = { n: i + 1, stem, opts, ans };
    if (it.g) item.g = it.g;
    if (it.note) item.note = it.note;
    if (figure) Object.assign(item, figure);
    return item;
  });
  out.sections.push({ id: s.id, cat: s.cat, title: s.title, dir: s.dir, ...(s.groups ? { groups: s.groups } : {}), items });

  md += `\n## ${s.title} (${s.cat})\n\n*${s.dir}*\n`;
  let lastG = null;
  for (const it of items) {
    if (it.g && it.g !== lastG) {
      const g = s.groups[it.g];
      const rows = [...g.html.matchAll(/<tr>(.*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<t[hd]>(.*?)<\/t[hd]>/g)].map((c) => c[1]));
      md += `\n**${g.title}**\n\n` + (rows.length
        ? `| ${rows[0].join(' | ')} |\n|${rows[0].map(() => '---').join('|')}|\n` + rows.slice(1).map((r) => `| ${r.join(' | ')} |`).join('\n') + '\n'
        : `> ${plain(g.html)}\n`);
      lastG = it.g;
    }
    md += `\n${it.n}. ${plain(it.stem)}\n` + (it.oimg
      ? '   *(Figure question: open it in the app to see the figures.)*'
      : it.opts.map((o, k) => `   ${letters[k]}. ${o}`).join('\n')) + '\n';
  }
  md += `\n<details><summary>Answer key</summary>\n\n` + items.map((it) => `${it.n}. **${letters[it.ans]}**` + (it.note ? ` — ${it.note}` : '')).join('  \n') + '\n\n</details>\n';
}

if (errors.length) { console.error('Build stopped:\n' + errors.join('\n')); process.exit(1); }

// questions.json in the app is the complete question bank (kept minified, like the original).
writeFileSync(join(here, '../data/questions.json'), JSON.stringify(out));
writeFileSync(join(here, 'review-sheet.md'), md);
const byCat = {};
out.sections.forEach((s) => { byCat[s.cat] = (byCat[s.cat] || 0) + s.items.length; });
const dist = [0, 0, 0, 0, 0]; out.sections.forEach((s) => s.items.forEach((i) => dist[i.ans]++));
console.log(out.sections.map((s) => `${s.cat} | ${s.id}: ${s.items.length}`).join('\n'));
console.log(byCat);
console.log('total:', out.sections.reduce((a, s) => a + s.items.length, 0), '| answer positions a-e:', dist.join(' '));
