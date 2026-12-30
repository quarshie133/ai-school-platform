"""Turns docs/sample-data.md into src/data.json. Run after editing the sample data:  python -X utf8 scripts/data.py"""
import json, re
doc = open('docs/sample-data.md', encoding='utf-8').read()
def table(heading):
    part = doc[doc.index('\n' + heading) + 1:]
    part = re.split(r'\n#{2,3} ', part[4:])[0]
    rows = [[c.strip().replace('**', '') for c in l.strip('|').split('|')] for l in part.splitlines() if l.startswith('|')]
    return [[int(c.replace(',', '')) if re.fullmatch(r'[\d,]+', c) else c for c in r] for r in rows[2:] if r[0] != 'Total']
keys = {'levels': '### Semester 2 fee', 'classes': '### Classes, attendance', 'teachers': '### Homeroom teachers', 'methods': '### Collected by method',
        'debtors': '### Largest debtors', 'payments': '### Payments today', 'students': '## Student list', 'activity': '## Recent activity',
        'days': '### Whole school, last 30', 'ama': '### Ama Frimpong, 4th Grade', 'kofi': '### Kofi Frimpong, 8th Grade', 'news': '## Announcements',
        'register': '## 4th Grade register', 'maths': '## Quarter 3 math', 'subjects': '## 4th Grade subjects', 'timetable': '## 4th Grade timetable',
        'staff': '## Staff list', 'sms': '## SMS history', 'scale': '### Letter grades and GPA', 'terms': '## Semesters and quarters',
        'kofiDay': '### Timetable, Friday 19', 'homework': '### Homework\n', 'amaHomework': '### Homework for Ama', 'setHomework': '### Homework Ms. Owusu', 'messages': '## Messages between', 'gate': '### Gate cards today'}
data = {k: table(h) for k, h in keys.items()}
json.dump(data, open('src/data.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    for k, v in data.items(): print(k, len(v), v[0])
