# Sample data

Sample data for the AIS pitch. The people and numbers are invented. Use these exact values on every screen.

- Write money as GH₵ on screens. SMS texts say GHS, because the ₵ sign makes SMS messages cost more.
- The school year has two semesters of two quarters each. Classes run from Pre-K2 to 12th Grade.

## What comes from AIS, and what is invented

| From AIS's own website and published PDFs | Invented for this pitch |
|---|---|
| Grade names and divisions: Pre-school, Elementary, Middle School, High School | Every person and phone number |
| The three grading scales (Parent & Student Handbook, 2025-2026) | Every mark, attendance figure and class size. AIS says it has about 287 students; the sample has 364 |
| Semesters, quarters, holidays and event dates (2026-2027 calendar) | Every fee amount |
| Fees as tuition and a capital levy; semester fees due by the end of the semester's first quarter | The PTO meeting date and the Ghana Day dress note |
| Chapel, Bible and French, homeroom, PTO, IB and AP | Lesson times and which teacher takes what |

To confirm with the school: the 2026-2027 handbook, real fees, class sizes, and how it weighs elementary marks.

## The fixed date

**Friday 19 February 2027, 8:20 am.** Semester 2, Quarter 3, Week 6, 2026/2027 school year.

- Every screen shows this date.
- Balances are the **balances at 8:20 am**, after both of the family's payments that morning.
- **One demo clock** (`src/clock.js`) runs for every role. It starts at 8:20 am, and each action moves it on one minute: a payment, a bank slip, a check-in, a message, homework, saved attendance and so on. Nothing on a screen is later than the clock. "Start the demo over" puts it back to 8:20 am.
- The app opens on those balances. Payments taken in the demo come after them: the first is receipt AIS-R-0646, stamped with the clock. They change the totals on every role's screens until the browser tab is closed.
- Semester 2 runs from Tuesday 12 January to Thursday 3 June 2027. The last 30 school days are 17 and 18 December, then 12 January to 19 February without Friday 5 February, a staff training day.

## School

| Field | Value |
|---|---|
| Name | American International School, Ghana (AIS) |
| Tagline on their website | Empowering Students Through Excellence, Faith, and Inspiration |
| Address | No. 1 Jungle Road, East Legon, Accra |
| Email | info@aisghana.org |
| Students | 364 (187 girls, 177 boys) |
| Staff | 34 (24 teaching, 10 non-teaching); 33 present today |

The school is real, and its name, address and email come from its website. Every person, number and payment below is invented. Photos come from its website; ask the school before using them beyond this pitch, and do not use the logo on its own.

## People

| Role | Name | Notes |
|---|---|---|
| Head of School | Mr. Samuel Nii Laryea | Uses the Admin screens, signs reports |
| Board chair | Mrs. Comfort Adwoa Boateng | |
| Head of Finance | Mr. Daniel Tetteh Quaye | Uses the Finance screens, records payments, checks bank slips |
| Gate and security | Mr. Alhassan Yakubu | Uses the Gate screens |
| Teacher | Ms. Abena Serwaa Owusu | 4th Grade homeroom teacher; uses the Teacher screens, signs Ama's report |
| Parent | Mrs. Akosua Frimpong | Mother of Ama and Kofi; phone 024 000 0142 (placeholder) |

### The two children

| Field | Ama Frimpong | Kofi Frimpong |
|---|---|---|
| Class | 4th Grade | 8th Grade |
| Admission number | AIS/2020/0147 | AIS/2017/0082 |
| Card number | AIS-27-0147 | AIS-27-0082 |
| QR code content | AIS-DEMO-0147 | AIS-DEMO-0082 |
| Date of birth | 3 June 2017 | 15 March 2013 |
| Age today | 9 | 13 |
| Gate check-in today | 7:08 am | 7:09 am |
| Homeroom teacher | Ms. Abena Serwaa Owusu | Mr. Selorm Agbeko |
| Semester 1 average | 88.1%, B+ | 86.9%, B+ |
| Home | Adenta, Accra | Adenta, Accra |
| Joined AIS | September 2020 | September 2017 |
| Second guardian | Mr. Yaw Frimpong, father, 055 000 0176 | Mr. Yaw Frimpong, father, 055 000 0176 |

ID cards are valid until July 2027.

## Fees

### Semester 2 fee per student (GH₵)

| Level | Tuition | Capital levy | Total |
|---|---:|---:|---:|
| Pre-school | 1,000 | 150 | 1,150 |
| Elementary | 1,350 | 200 | 1,550 |
| Middle School | 1,650 | 250 | 1,900 |
| High School | 2,000 | 300 | 2,300 |

- **Pre-school** is Pre-K2 to Pre-K4, **Elementary** is Kindergarten to 5th Grade, **Middle School** is 6th to 8th Grade and **High School** is 9th to 12th Grade.
- The school charges tuition and a capital levy for the year. These invented amounts are the Semester 2 half.
- Nothing was carried over from Semester 1, and there are no discounts. Fees are due in full by Friday 19 March 2027, the last day of Quarter 3. "Debtor" means any student with a balance above zero.

### Classes, attendance today and fees (GH₵)

| Class | Students | Present today | Absent today | Billed | Collected | Outstanding | Debtors |
|---|---:|---:|---:|---:|---:|---:|---:|
| Pre-K2 | 14 | 13 | 1 | 16,100 | 14,950 | 1,150 | 2 |
| Pre-K3 | 18 | 17 | 1 | 20,700 | 18,400 | 2,300 | 3 |
| Pre-K4 | 20 | 19 | 1 | 23,000 | 20,300 | 2,700 | 4 |
| Kindergarten | 24 | 22 | 2 | 37,200 | 33,450 | 3,750 | 6 |
| 1st Grade | 26 | 25 | 1 | 40,300 | 36,050 | 4,250 | 7 |
| 2nd Grade | 28 | 27 | 1 | 43,400 | 37,800 | 5,600 | 8 |
| 3rd Grade | 29 | 28 | 1 | 44,950 | 40,050 | 4,900 | 7 |
| 4th Grade | 31 | 30 | 1 | 48,050 | 40,700 | 7,350 | 10 |
| 5th Grade | 28 | 26 | 2 | 43,400 | 37,950 | 5,450 | 8 |
| 6th Grade | 25 | 25 | 0 | 47,500 | 41,300 | 6,200 | 8 |
| 7th Grade | 24 | 22 | 2 | 45,600 | 38,700 | 6,900 | 8 |
| 8th Grade | 24 | 23 | 1 | 45,600 | 36,950 | 8,650 | 9 |
| 9th Grade | 21 | 20 | 1 | 48,300 | 42,700 | 5,600 | 6 |
| 10th Grade | 18 | 17 | 1 | 41,400 | 38,100 | 3,300 | 4 |
| 11th Grade | 17 | 17 | 0 | 39,100 | 36,700 | 2,400 | 3 |
| 12th Grade | 17 | 16 | 1 | 39,100 | 36,800 | 2,300 | 3 |
| **Total** | **364** | **347** | **17** | **623,700** | **550,900** | **72,800** | **96** |

Collected is 88.3% of billed. 268 students have paid in full.

### Homeroom teachers

| Class | Homeroom teacher |
|---|---|
| Pre-K2 | Mrs. Gladys Ofori |
| Pre-K3 | Ms. Patience Adzo Kumah |
| Pre-K4 | Mrs. Salamatu Fuseini |
| Kindergarten | Ms. Rebecca Naa Odoi |
| 1st Grade | Mrs. Victoria Asamoah |
| 2nd Grade | Mr. Isaac Donkor |
| 3rd Grade | Mrs. Hannah Boakye |
| 4th Grade | Ms. Abena Serwaa Owusu |
| 5th Grade | Mr. Felix Kwabena Sarfo |
| 6th Grade | Mrs. Regina Ampofo |
| 7th Grade | Mr. Ibrahim Yakubu |
| 8th Grade | Mr. Selorm Agbeko |
| 9th Grade | Mrs. Gifty Amankwah |
| 10th Grade | Ms. Yayra Tsikata |
| 11th Grade | Mr. Emmanuel Kwofie |
| 12th Grade | Mrs. Josephine Adu-Poku |

### Collected by method, semester to date (GH₵)

| Method | Amount |
|---|---:|
| MoMo | 278,500 |
| Bank | 142,000 |
| Cash | 88,400 |
| Card | 42,000 |
| **Total** | **550,900** |

### Largest debtors (GH₵)

These are the eight largest balances. No other student owes more than 1,250.

| Student | Class | Billed | Paid | Balance |
|---|---|---:|---:|---:|
| Nana Yaw Asiedu | 7th Grade | 1,900 | 0 | 1,900 |
| Edem Kpodo | 8th Grade | 1,900 | 0 | 1,900 |
| Naa Korkor Lamptey | 7th Grade | 1,900 | 200 | 1,700 |
| Yaa Asantewaa Badu | 5th Grade | 1,550 | 0 | 1,550 |
| Fuseini Alhassan | 2nd Grade | 1,550 | 150 | 1,400 |
| Esinam Dzokoto | 9th Grade | 2,300 | 1,000 | 1,300 |
| Kwabena Amoah | 4th Grade | 1,550 | 300 | 1,250 |
| Nii Armah Sowah | 1st Grade | 1,550 | 300 | 1,250 |
| **Total** |  | **14,200** | **1,950** | **12,250** |

### Payments today, 19 February 2027 (GH₵)

| Receipt | Time | Student | Class | Method | Amount |
|---|---|---|---|---|---:|
| AIS-R-0638 | 7:36 am | Ama Frimpong | 4th Grade | Cash | 500 |
| AIS-R-0639 | 7:41 am | Kwesi Ansah | 2nd Grade | MoMo | 700 |
| AIS-R-0640 | 7:50 am | Rahinatu Iddrisu | 7th Grade | Bank | 1,900 |
| AIS-R-0641 | 7:54 am | Dela Agbenyega | Kindergarten | MoMo | 450 |
| AIS-R-0642 | 7:58 am | Maame Esi Quansah | 9th Grade | Card | 1,000 |
| AIS-R-0643 | 8:02 am | Kojo Antwi-Danso | 5th Grade | Cash | 300 |
| AIS-R-0644 | 8:09 am | Adjoa Nyarko | 6th Grade | MoMo | 650 |
| AIS-R-0645 | 8:16 am | Kofi Frimpong | 8th Grade | MoMo | 600 |
| **Total** | | | | | **6,100** |

By method today: MoMo 2,400, Bank 1,900, Card 1,000, Cash 800. The day opened with 544,800 collected and 78,900 outstanding.

## The Frimpong family's fees

### Invoices (GH₵)

| Item | Ama | Kofi | Family |
|---|---:|---:|---:|
| Tuition | 1,350 | 1,650 | 3,000 |
| Capital levy | 200 | 250 | 450 |
| **Total billed** | **1,550** | **1,900** | **3,450** |

Invoice numbers: Ama AIS-INV-S2-0147, Kofi AIS-INV-S2-0082. Both issued 12 January 2027.

### Payments and balances (GH₵)

| Date | Receipt | Child | Method | Balance before | Paid | Balance after |
|---|---|---|---|---:|---:|---:|
| 14 Jan 2027 | AIS-R-0096 | Ama | MoMo | 1,550 | 800 | 750 |
| 14 Jan 2027 | AIS-R-0097 | Kofi | MoMo | 1,900 | 1,000 | 900 |
| 19 Feb 2027 | AIS-R-0638 | Ama | Cash | 750 | 500 | 250 |
| 19 Feb 2027 | AIS-R-0645 | Kofi | MoMo | 900 | 600 | 300 |

**Balances now: Ama 250, Kofi 300, family 550.** Paid by the family so far: 2,900.

- **At the desk:** Mrs. Frimpong pays 500 cash for Ama at the finance desk at 7:36 am. Received by Mr. Daniel Tetteh Quaye.
- **On her phone:** she pays 600 for Kofi by MoMo at 8:16 am. No transaction fee is shown.

### SMS texts

- **Ama's payment:** "AIS: GHS 500.00 received for Ama Frimpong (4th Grade). Receipt AIS-R-0638. Balance: GHS 250.00. Thank you."
- **Kofi's payment:** "AIS: GHS 600.00 received for Kofi Frimpong (8th Grade). Receipt AIS-R-0645. Balance: GHS 300.00. Thank you."
- **Gate:** "AIS: Ama Frimpong arrived at school at 7:08 am on Fri 19 Feb 2027."

## Student list

Twelve students for the Students screen, most recently updated first. Phone numbers are placeholders in the 024 000 and 055 000 ranges.

| Admission number | Student | Class | Guardian | Phone | Present, last 30 days | Balance |
|---|---|---|---|---|---:|---:|
| AIS/2017/0082 | Kofi Frimpong | 8th Grade | Mrs. Akosua Frimpong | 024 000 0142 | 28 | 300 |
| AIS/2019/0118 | Adjoa Nyarko | 6th Grade | Mr. Prince Nyarko | 024 000 0171 | 29 | 0 |
| AIS/2019/0131 | Kojo Antwi-Danso | 5th Grade | Mrs. Linda Antwi-Danso | 055 000 0139 | 28 | 450 |
| AIS/2016/0064 | Maame Esi Quansah | 9th Grade | Mr. Ebo Quansah | 024 000 0155 | 30 | 0 |
| AIS/2023/0211 | Dela Agbenyega | Kindergarten | Mrs. Edith Agbenyega | 055 000 0127 | 26 | 400 |
| AIS/2018/0097 | Rahinatu Iddrisu | 7th Grade | Hajia Memuna Iddrisu | 024 000 0163 | 30 | 0 |
| AIS/2022/0189 | Kwesi Ansah | 2nd Grade | Mr. Joseph Ansah | 055 000 0118 | 27 | 700 |
| AIS/2020/0147 | Ama Frimpong | 4th Grade | Mrs. Akosua Frimpong | 024 000 0142 | 29 | 250 |
| AIS/2024/0236 | Zainab Mohammed | Pre-K4 | Mrs. Amina Mohammed | 055 000 0205 | 27 | 0 |
| AIS/2018/0103 | Nana Yaw Asiedu | 7th Grade | Mr. Kwaku Asiedu | 055 000 0184 | 22 | 1,900 |
| AIS/2017/0088 | Edem Kpodo | 8th Grade | Mrs. Mawusi Kpodo | 024 000 0196 | 24 | 1,900 |
| AIS/2026/0268 | Nhyira Osei-Tutu | Pre-K2 | Mrs. Abigail Osei-Tutu | 024 000 0213 | 25 | 575 |

## Recent activity, 19 February 2027

| Time | What happened | By |
|---|---|---|
| 8:16 am | Kofi Frimpong, 8th Grade: GH₵ 600.00 received by MoMo | Mrs. Akosua Frimpong |
| 8:12 am | Ghana Day SMS sent to all guardians | Mr. Samuel Nii Laryea |
| 8:09 am | Adjoa Nyarko, 6th Grade: GH₵ 650.00 received by MoMo | Mr. Prince Nyarko |
| 8:05 am | 4th Grade attendance taken: 30 of 31 present | Ms. Abena Serwaa Owusu |
| 7:45 am | New application: Nana Akua Sarpong, Kindergarten | Admissions |

Two applications are waiting for a decision.

## Attendance

### Whole school, last 30 school days (students present out of 364)

| Week | Dates | Mon | Tue | Wed | Thu | Fri | Total |
|---|---|---:|---:|---:|---:|---:|---:|
| Dec | 17–18 Dec | – | – | – | 344 | 331 | 675 |
| 1 | 12–15 Jan | – | 337 | 341 | 343 | 339 | 1,360 |
| 2 | 18–22 Jan | 342 | 346 | 347 | 344 | 340 | 1,719 |
| 3 | 25–29 Jan | 343 | 348 | 345 | 346 | 342 | 1,724 |
| 4 | 1–4 Feb | 339 | 342 | 347 | 350 | – | 1,378 |
| 5 | 8–12 Feb | 346 | 349 | 351 | 347 | 343 | 1,736 |
| 6 | 15–19 Feb | 347 | 350 | 353 | 349 | 347 | 1,746 |
| **Total** |  |  |  |  |  |  | **10,338** |

30-day average: 94.7% (10,338 of 10,920). Today: 95.3% (347 of 364). School was closed to students on Monday 11 January and Friday 5 February.

### The two children

| Child | Today | Last 30 days | Days absent | Semester 1 |
|---|---|---|---|---|
| Ama | Present | 29 of 30 (96.7%) | Tue 2 Feb | 84 of 87 |
| Kofi | Present | 28 of 30 (93.3%) | Wed 27 Jan, Thu 11 Feb | 83 of 87 |

### Gate at 7:08 am

- Ama's scan is number 96 of the morning.
- The internet was down from 6:58 to 7:06 am. The tablet saved 14 scans while offline.
- At 7:08 am it is back online: 9 of the 14 have synced and 5 are waiting. So 91 of the 96 scans are synced.
- Ama's scan went through live. The SMS to her mother was sent at 7:08 am.

### Gate cards today

The twelve students on the Students list, plus Kwabena Amoah, who is at home with a cold. "Away" students are part of today's 17 absent. A dash means no arrival.

| Student | Arrived |
|---|---|
| Ama Frimpong | 7:08 am |
| Kofi Frimpong | 7:09 am |
| Adjoa Nyarko | 6:52 am |
| Kojo Antwi-Danso | 7:14 am |
| Maame Esi Quansah | 6:47 am |
| Rahinatu Iddrisu | 6:55 am |
| Kwesi Ansah | 7:21 am |
| Edem Kpodo | 7:26 am |
| Dela Agbenyega | – |
| Zainab Mohammed | – |
| Nana Yaw Asiedu | – |
| Nhyira Osei-Tutu | – |
| Kwabena Amoah | – |

- **Checking in late:** a late arrival is stamped with the demo clock, which starts at 8:20 am.
- **Replay 7:08 am:** a demo button that sets Ama and Kofi back to not arrived, so their check-in can be shown. The school then has 345 in and 19 away until they are scanned.
- **Offline:** scans made offline wait on the tablet. Other screens and the SMS change only once the tablet is back online.
- **SMS:** "AIS: [Student] arrived at school at [time] on Fri 19 Feb 2027." Nothing is really sent.

### ID cards

- The card number is AIS-27- and the last four digits of the admission number. The QR code holds AIS-DEMO- and the same digits. A replacement card adds -2, then -3.
- A stopped card no longer checks a student in. The gate can still check the student in by hand.
- **Pictures are drawings, not photos.** No real child's photo sits beside an invented name.

## Latest results: Semester 1, 2026/2027

Semester 2 is still running, so the latest results are from Semester 1. The semester mark is the average of the two quarters. All marks are percentages.

### Ama Frimpong, 4th Grade

| Subject | Quarter 1 | Quarter 2 | Semester 1 | Grade |
|---|---:|---:|---:|---|
| English Language Arts | 90 | 92 | 91 | A- |
| Mathematics | 84 | 88 | 86 | B |
| Science | 88 | 88 | 88 | B+ |
| Social Studies | 91 | 93 | 92 | A- |
| Bible | 92 | 94 | 93 | A |
| Art | 91 | 89 | 90 | A- |
| Technology | 82 | 86 | 84 | B |
| French | 80 | 82 | 81 | B- |
| **Total** | **698** | **712** | **705** |  |

Average: 88.1% (705 of 800), B+. Every grade is B- or higher, so she is on track for the A/B Honor Roll.

- **Homeroom teacher's remark:** "Ama reads widely and takes part in every lesson. She should practice speaking French at home."
- **Head of School's remark:** "A strong semester. Keep it up."
- **Conduct:** E, excellent
- **Signed by:** Ms. Abena Serwaa Owusu (homeroom teacher), Mr. Samuel Nii Laryea (Head of School)

The report card screens use Ama's report.

### Kofi Frimpong, 8th Grade

| Subject | Quarter 1 | Quarter 2 | Semester 1 | Grade |
|---|---:|---:|---:|---|
| English Language Arts | 83 | 85 | 84 | B |
| Mathematics | 91 | 95 | 93 | A |
| Science | 91 | 91 | 91 | A- |
| Social Studies | 84 | 86 | 85 | B |
| Technology | 93 | 95 | 94 | A |
| Bible | 87 | 85 | 86 | B |
| Art | 80 | 84 | 82 | B- |
| Physical Education | 87 | 89 | 88 | B+ |
| French | 78 | 80 | 79 | C+ |
| **Total** | **774** | **790** | **782** |  |

Average: 86.9% (782 of 900), B+. His C+ in French keeps him off the A/B Honor Roll.

- **Homeroom teacher's remark:** "Kofi is strong in Math and Technology. He should read more in French."
- **Head of School's remark:** "Good work. Aim higher next quarter."
- **Signed by:** Mr. Selorm Agbeko (homeroom teacher), Mr. Samuel Nii Laryea (Head of School)

### Grading scales

These are AIS's own scales, from its Parent & Student Handbook, 2025-2026.

- **Pre-K2 to 2nd Grade, skills:** 1 beginning, 2 developing, 3 developing satisfactorily, 4 independent and consistent.
- **3rd to 5th Grade:** letter grades from A+ to F. A: understands the content. B: mostly understands. C: understands some. D: understands very little. F: does not understand yet.
- **6th to 12th Grade:** the same letters, with GPA points.
- **Conduct, elementary:** E excellent, G good, S satisfactory, N needs improvement, U unsatisfactory.
- **A Honor Roll:** no grade below A-. **A/B Honor Roll:** no grade below B-.
- The handbook also gives higher GPA points for Honors, IB Higher Level and AP courses. No sample student needs them, so they are left out here.

### Letter grades and GPA points

| Grade | Percent | GPA points |
|---|---|---:|
| A+ | 97–100 | 4.00 |
| A | 93–96 | 4.00 |
| A- | 90–92 | 3.70 |
| B+ | 87–89 | 3.35 |
| B | 83–86 | 3.00 |
| B- | 80–82 | 2.70 |
| C+ | 77–79 | 2.35 |
| C | 73–76 | 2.00 |
| C- | 70–72 | 1.70 |
| D+ | 67–69 | 1.35 |
| D | 63–66 | 1.00 |
| D- | 60–62 | 0.70 |
| F | 0–59 | 0.00 |

The handbook's table stops at D-. F as 0.00 is assumed.

## Announcements

| Posted | Title | Text |
|---|---|---|
| 19 Feb 2027 | Ghana Day | We celebrate Ghana Day on Friday 5 March. Students may wear traditional dress. School is closed on Monday 8 March. |
| 17 Feb 2027 | IB assessments | Midsemester assessments for 11th and 12th Grade IB students run from 1 to 11 March. |
| 15 Feb 2027 | Semester 2 fees | Please clear all balances by Friday 19 March. |

## Events

| Date | Event |
|---|---|
| Mon 1 – Thu 11 Mar 2027 | IB assessments, 11th and 12th Grade |
| Fri 5 Mar 2027 | Ghana Day |
| Mon 8 Mar 2027 | Independence Day holiday, no school |
| Tue 16 – Fri 19 Mar 2027 | Quarter exams |
| Sat 20 Mar 2027 | PTO meeting, 9:00 am |
| Thu 25 Mar 2027 | Parent-teacher conferences, no classes |
| Fri 26 Mar – Fri 2 Apr 2027 | Easter and spring break |
| Thu 3 Jun 2027 | Last day of school |

The app shows IB assessments, Ghana Day, quarter exams and the PTO meeting.

## Lesson note

This is the full sample, for Quarter 3, Week 7. It is a simulated AI draft that Ms. Abena Serwaa Owusu edits. The layout below is the sample's own; **confirm it against the lesson note template AIS uses.** Drafts for other weeks and subjects use the topics in `src/notes.js`.

| Field | Value |
|---|---|
| Quarter and week | Quarter 3, Week 7 |
| Lesson date | Monday 22 February 2027 |
| Class and class size | 4th Grade, 31 students |
| Subject | Mathematics |
| Duration | 60 minutes |
| Strand | Number |
| Sub-strand | Fractions |
| Content standard and indicator codes | To confirm: copy from the math standards AIS uses |
| Performance indicator | Learners can find fractions equal to one half and one third using paper strips |
| Core competencies | Critical thinking and problem solving; communication and collaboration |
| Keywords | fraction, equivalent, numerator, denominator |
| Resources | Paper strips, crayons, fraction chart |
| Phase 1: Starter (10 min) | Learners fold a paper strip into two equal parts and name each part. |
| Phase 2: Main (40 min) | In groups of four or five, learners fold equal strips into halves, quarters and eighths, line them up, and record which parts match: 1/2 = 2/4 = 4/8. They repeat with thirds and sixths: 1/3 = 2/6. |
| Phase 3: Reflection (10 min) | Learners tell a partner one pair of equal fractions and how they know. |
| Assessment | Complete: 1/2 = ?/4, 1/2 = ?/8, 1/3 = ?/6. Answers: 2, 4, 2. |

## Student view

The student is Kofi Frimpong, 8th Grade. He signs in with his admission number.

### Timetable, Friday 19 February 2027

| Time | Subject | Teacher |
|---|---|---|
| 8:00–9:00 | Mathematics | Mr. Selorm Agbeko |
| 9:00–10:00 | English Language Arts | Mrs. Gifty Amankwah |
| 10:00–10:30 | Break | |
| 10:30–11:30 | Science | Mr. Ibrahim Yakubu |
| 11:30–12:30 | Social Studies | Ms. Dzifa Mawuli |
| 12:30–1:15 | Lunch | |
| 1:15–2:15 | Technology | Mr. Paa Kwesi Eshun |
| 2:15–3:00 | French | Mrs. Afia Konadu |

### Homework

| Subject | Task | Due | Status |
|---|---|---|---|
| Mathematics | Solve 5 linear equations | Mon 22 Feb 2027 | Not started |
| Science | Label a diagram of the human heart | Tue 23 Feb 2027 | In progress |
| English Language Arts | Write a one-page letter to a friend | Fri 19 Feb 2027 | Handed in |

### Homework for Ama

| Subject | Task | Due | Status |
|---|---|---|---|
| English Language Arts | Read chapter 4 and write five sentences | Mon 22 Feb 2027 | Not started |
| French | Practice ten greetings out loud | Wed 24 Feb 2027 | Not started |
| Science | Draw the parts of a plant | Fri 19 Feb 2027 | Handed in |

### Homework Ms. Owusu has set

Her Homework page opens with these. Ama's page shows the 4th Grade ones, and the French from Mrs. Konadu. Homework set in the demo starts at 0 handed in. Any file is a sample name only.

| Class | Subject | Title | Due | Handed in |
|---|---|---|---|---:|
| 4th Grade | English Language Arts | Read chapter 4 and write five sentences | Mon 22 Feb 2027 | 6 |
| 4th Grade | Science | Draw the parts of a plant | Fri 19 Feb 2027 | 27 |

### Next lesson

The study helper reads the demo clock. At 8:20 am Kofi's next lesson is English Language Arts with Mrs. Gifty Amankwah at 9:00 am. After the last lesson has started at 2:15 pm, it is Monday 22 February, 8:00 am: Mathematics with Mr. Selorm Agbeko.

### AI study helper

All answers are written in advance in `src/helper.js` and labelled "Simulated". It gives hints, not finished homework.

- **Kofi:** "How do I solve 3x + 5 = 20?"
- **Helper:** "Start by getting 3x on its own. What can you take away from both sides?"
- **Kofi:** "5, so 3x = 15?"
- **Helper:** "Yes. Now divide both sides by 3. What is x?"
- **Kofi:** "x = 5"
- **Helper:** "Correct. Check it: 3 × 5 + 5 = 20."

## 4th Grade register and Semester 1 marks

Homeroom teacher Ms. Abena Serwaa Owusu. Kwabena Amoah is absent today; the other 30 are present. Marks are percentages.

| Student | ELA | Math | Science | Social Studies | Bible | Art | Technology | French | Total | Average | Grade |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Kwabena Amoah | 86 | 83 | 86 | 86 | 85 | 82 | 82 | 83 | 673 | 84.1 | B |
| Nana Ama Ansong | 82 | 82 | 87 | 85 | 85 | 86 | 86 | 87 | 680 | 85.0 | B |
| Yaw Appiah-Kubi | 73 | 76 | 74 | 73 | 73 | 76 | 79 | 80 | 604 | 75.5 | C |
| Selasi Avornyo | 93 | 92 | 87 | 92 | 90 | 91 | 92 | 93 | 730 | 91.3 | A- |
| Abdul-Rahman Baba | 86 | 82 | 86 | 81 | 88 | 85 | 81 | 81 | 670 | 83.8 | B |
| Akua Baidoo | 68 | 74 | 68 | 71 | 66 | 73 | 70 | 69 | 559 | 69.9 | C- |
| Papa Kwesi Blankson | 84 | 86 | 80 | 83 | 80 | 84 | 81 | 82 | 660 | 82.5 | B |
| Efe Dogbe | 72 | 67 | 70 | 72 | 69 | 70 | 71 | 74 | 565 | 70.6 | C- |
| Kwadwo Fosu | 76 | 72 | 73 | 76 | 71 | 74 | 72 | 70 | 584 | 73.0 | C |
| Ama Frimpong | 91 | 86 | 88 | 92 | 93 | 90 | 84 | 81 | 705 | 88.1 | B+ |
| Elinam Gakpo | 75 | 76 | 70 | 73 | 70 | 77 | 72 | 73 | 586 | 73.3 | C |
| Naa Dei Hammond | 70 | 77 | 75 | 70 | 71 | 71 | 77 | 77 | 588 | 73.5 | C |
| Fatima Issah | 86 | 90 | 89 | 92 | 89 | 89 | 86 | 91 | 712 | 89.0 | B+ |
| Kobina Jackson | 84 | 88 | 87 | 84 | 85 | 82 | 84 | 85 | 679 | 84.9 | B |
| Adwoa Kissi | 70 | 73 | 74 | 67 | 68 | 68 | 73 | 67 | 560 | 70.0 | C- |
| Senam Klutse | 66 | 70 | 73 | 70 | 68 | 72 | 71 | 68 | 558 | 69.8 | C- |
| Nii Ayi Kotey | 83 | 80 | 85 | 85 | 80 | 82 | 84 | 82 | 661 | 82.6 | B |
| Afua Larbi | 73 | 73 | 71 | 70 | 72 | 77 | 76 | 75 | 587 | 73.4 | C |
| Kwaku Manu | 83 | 75 | 77 | 76 | 79 | 82 | 80 | 81 | 633 | 79.1 | C+ |
| Araba Mensah | 93 | 89 | 88 | 90 | 90 | 92 | 91 | 88 | 721 | 90.1 | A- |
| Mawuli Nutsugah | 84 | 88 | 83 | 84 | 81 | 81 | 81 | 82 | 664 | 83.0 | B |
| Yaa Obeng | 86 | 82 | 81 | 86 | 84 | 84 | 86 | 85 | 674 | 84.3 | B |
| Kwame Ofosu | 77 | 76 | 79 | 77 | 73 | 79 | 75 | 73 | 609 | 76.1 | C |
| Serwaa Opoku | 83 | 84 | 90 | 84 | 89 | 87 | 84 | 88 | 689 | 86.1 | B |
| Hakeem Osman | 75 | 80 | 79 | 78 | 75 | 79 | 77 | 81 | 624 | 78.0 | C+ |
| Esi Otoo | 84 | 79 | 82 | 79 | 79 | 79 | 79 | 83 | 644 | 80.5 | B- |
| Kofi Owusu-Ansah | 77 | 81 | 81 | 79 | 77 | 79 | 82 | 83 | 639 | 79.9 | B- |
| Abena Quaye | 85 | 83 | 85 | 82 | 88 | 87 | 81 | 82 | 673 | 84.1 | B |
| Nana Kojo Sam | 77 | 78 | 79 | 81 | 79 | 79 | 74 | 76 | 623 | 77.9 | C+ |
| Rashida Seidu | 81 | 81 | 75 | 80 | 74 | 74 | 76 | 77 | 618 | 77.3 | C+ |
| Edinam Tamakloe | 80 | 79 | 79 | 80 | 81 | 81 | 83 | 84 | 647 | 80.9 | B- |

Class average: 79.9%.

## Quarter 3 math marks so far

Out of 20, 20, 15 and 15, making 70. The quarter exam is out of 30 and starts on Tuesday 16 March 2027, so it is still blank. The split follows the limits in the AIS handbook, which are written for secondary classes; confirm what elementary uses.

| Student | Classwork | Homework | Quiz | Project | Total so far |
|---|---:|---:|---:|---:|---:|
| Kwabena Amoah | 17 | 16 | 13 | 12 | 58 |
| Nana Ama Ansong | 16 | 17 | 12 | 13 | 58 |
| Yaw Appiah-Kubi | 15 | 16 | 11 | 12 | 54 |
| Selasi Avornyo | 19 | 18 | 14 | 14 | 65 |
| Abdul-Rahman Baba | 16 | 17 | 12 | 13 | 58 |
| Akua Baidoo | 15 | 15 | 11 | 11 | 52 |
| Papa Kwesi Blankson | 18 | 17 | 13 | 13 | 61 |
| Efe Dogbe | 13 | 14 | 10 | 10 | 47 |
| Kwadwo Fosu | 15 | 15 | 10 | 11 | 51 |
| Ama Frimpong | 18 | 17 | 13 | 13 | 61 |
| Elinam Gakpo | 15 | 16 | 11 | 12 | 54 |
| Naa Dei Hammond | 16 | 16 | 11 | 12 | 55 |

## 4th Grade subjects

| Subject | Teacher | Lessons a week |
|---|---|---:|
| English Language Arts | Ms. Abena Serwaa Owusu | 7 |
| Mathematics | Ms. Abena Serwaa Owusu | 7 |
| Science | Ms. Abena Serwaa Owusu | 4 |
| Social Studies | Ms. Abena Serwaa Owusu | 3 |
| Bible | Ms. Abena Serwaa Owusu | 2 |
| Art | Mr. Kwabena Osei | 2 |
| Technology | Mr. Paa Kwesi Eshun | 2 |
| French | Mrs. Afia Konadu | 3 |
| **Total** | | **30** |

Ms. Owusu also teaches 5th Grade Social Studies: Tuesday 10:30, Wednesday 11:30 and Thursday 1:15. That makes 26 lessons a week.

## 4th Grade timetable

Recess is 10:00 to 10:30. Lunch is 12:30 to 1:15.

| Time | Monday | Tuesday | Wednesday | Thursday | Friday |
|---|---|---|---|---|---|
| 8:00–9:00 | ELA | Math | ELA | Math | ELA |
| 9:00–10:00 | Math | ELA | Math | ELA | Math |
| 10:30–11:30 | Science | Technology | Science | Science | Bible |
| 11:30–12:30 | Social Studies | Bible | French | Social Studies | ELA |
| 1:15–2:15 | French | ELA | Math | Technology | Science |
| 2:15–3:00 | Art | Social Studies | Art | French | Math |

## Staff list

Twelve of the 34 staff. One is on leave today.

| Staff number | Name | Role | Works with | Phone | Today |
|---|---|---|---|---|---|
| AIS/S/003 | Mr. Samuel Nii Laryea | Head of School | Whole school | 024 000 0108 | In |
| AIS/S/005 | Mr. Daniel Tetteh Quaye | Head of Finance | Finance office | 055 000 0112 | In |
| AIS/S/014 | Ms. Abena Serwaa Owusu | Homeroom teacher | 4th Grade | 024 000 0121 | In |
| AIS/S/009 | Mr. Isaac Donkor | Homeroom teacher | 2nd Grade | 055 000 0124 | On leave |
| AIS/S/017 | Mr. Selorm Agbeko | Homeroom teacher | 8th Grade | 024 000 0128 | In |
| AIS/S/011 | Mrs. Gifty Amankwah | Homeroom teacher | 9th Grade | 055 000 0133 | In |
| AIS/S/021 | Mr. Paa Kwesi Eshun | Subject teacher | Technology | 024 000 0137 | In |
| AIS/S/022 | Mrs. Afia Konadu | Subject teacher | French | 055 000 0145 | In |
| AIS/S/024 | Mr. Kwabena Osei | Subject teacher | Art | 024 000 0149 | In |
| AIS/S/002 | Mrs. Gladys Ofori | Homeroom teacher | Pre-K2 | 055 000 0153 | In |
| AIS/S/029 | Ms. Joyce Lamptey | School nurse | Whole school | 024 000 0158 | In |
| AIS/S/031 | Mr. Alhassan Yakubu | Gate and security | Whole school | 055 000 0166 | In |

Ms. Owusu: joined September 2019, B.Ed. Elementary Education, present 30 of the last 30 days, 3 of 15 leave days used. Emergency contact: Mr. Kwaku Owusu, brother, 055 000 0190.

## Applications waiting

| Child | Class | Date of birth | Guardian | Phone | Received |
|---|---|---|---|---|---|
| Nana Akua Sarpong | Kindergarten | 12 March 2022 | Mrs. Doris Sarpong | 024 000 0221 | 19 Feb 2027 |
| Fiifi Hayford | 2nd Grade | 8 July 2020 | Mr. Joseph Hayford | 055 000 0228 | 17 Feb 2027 |

## Messages between parents and teachers

One conversation per child. Mrs. Esi Amoah is Kwabena Amoah's mother.

| Child | From | Sent | Text |
|---|---|---|---|
| Ama Frimpong | Ms. Abena Serwaa Owusu | Thu 18 Feb, 3:20 pm | Ama read to the whole class today. Everyone could hear her. |
| Ama Frimpong | Mrs. Akosua Frimpong | Thu 18 Feb, 5:05 pm | Thank you! She practiced all week. |
| Ama Frimpong | Ms. Abena Serwaa Owusu | Fri 19 Feb, 7:55 am | Please help her practice ten French greetings before Wednesday. |
| Kofi Frimpong | Mr. Selorm Agbeko | Wed 17 Feb, 4:10 pm | Kofi helped two classmates with their equations today. |
| Kofi Frimpong | Mrs. Akosua Frimpong | Wed 17 Feb, 6:30 pm | That is good news. Thank you. |
| Kwabena Amoah | Mrs. Esi Amoah | Fri 19 Feb, 7:15 am | Kwabena has a cold. He is staying home today. |
| Kwabena Amoah | Ms. Abena Serwaa Owusu | Fri 19 Feb, 7:40 am | Thank you for telling me. I hope he feels better soon. |

## SMS history

The school has 298 guardians on its list; some have more than one child here.

| Sent | Message | To | Guardians | Delivered |
|---|---|---|---:|---:|
| 19 Feb, 8:12 am | Ghana Day | All guardians | 298 | 294 |
| 17 Feb, 9:15 am | IB assessments | 11th and 12th Grade guardians | 34 | 34 |
| 15 Feb, 8:30 am | Semester 2 fees | Guardians with a balance | 104 | 102 |

Draft on the screen: "AIS: PTO meeting on Saturday 20 March 2027 at 9:00 am at school. We will discuss plans for Quarter 4. Please attend."

## Semesters and quarters, 2026/2027

| Semester | Quarter | Starts | Ends | School days |
|---|---|---|---|---:|
| Semester 1 | Quarter 1 | Mon 10 August 2026 | Wed 14 October 2026 | 46 |
| Semester 1 | Quarter 2 | Mon 19 October 2026 | Fri 18 December 2026 | 41 |
| Semester 2 | Quarter 3 | Tue 12 January 2027 | Fri 19 March 2027 | 45 |
| Semester 2 | Quarter 4 | Mon 22 March 2027 | Thu 3 June 2027 | 45 |

Dates come from the 2026-2027 calendar on the AIS website. School days are counted from it, leaving out the days marked "No School".

## Clearing the balance from the phone

If Mrs. Frimpong pays the family's last GH₵ 550 first, this is the result. The money goes to Ama's balance first, then Kofi's.

| Receipt | Time | Student | Balance before | Paid | Balance after |
|---|---|---|---:|---:|---:|
| AIS-R-0646 | 8:20 am | Ama | 250 | 250 | 0 |
| AIS-R-0647 | 8:20 am | Kofi | 300 | 300 | 0 |

- **SMS:** "AIS: GHS 550.00 received for Ama and Kofi Frimpong. Receipts AIS-R-0646 and AIS-R-0647. Balance: GHS 0.00. Thank you."
- **Whole school after it:** 551,450 collected, 72,250 outstanding, 94 debtors, 6,650 received today.
- **MoMo and card** count at once. **A bank slip** counts only when Mr. Quaye confirms it; until then the balance stays the same and the parent sees "waiting".
- **Card on the screen:** "Sample card, ending 4242". No card details are ever asked for.
- **Bank details on the screen:** Sample Bank, account 000 000 0000, reference FRIMPONG-0142. Real ones to come from the school.

## Mathematics scores being typed in

On the Enter scores screen 12 of 31 students are done. Ms. Owusu is on the 13th, Fatima Issah, and has typed 27 for Classwork, which is out of 20, so the screen shows an error.

