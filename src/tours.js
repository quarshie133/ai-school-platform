import { Bell, Building2, CalendarCheck, CreditCard, GraduationCap, Hand, LayoutGrid, MousePointerClick, PenLine, Receipt, Search, ToggleLeft, Users, Wallet } from 'lucide-react'

// Each stop names a page and the data-tour element to light up there.
export const TOURS = {
  admin: [
    { path: '/admin', target: 'building', icon: Building2, title: 'This is your school', text: 'Each window is a class. Each dot is a student. Tap a window to look inside.' },
    { path: '/admin', target: 'mode', icon: ToggleLeft, title: 'Switch the view', text: 'See who is in school, or who has paid.' },
    { path: '/admin', target: 'money', icon: Wallet, title: 'Follow the money', text: 'Point at a colour to see how families paid.' },
    { path: '/admin', target: 'nav', icon: LayoutGrid, title: 'Everything is here', text: 'Students, fees, results and the rest are one tap away.' },
    { path: '/admin/students', target: 'search', icon: Search, title: 'Find any student', text: 'Type a name or a phone number. The list changes as you type.' },
    { path: '/admin/fees/record', target: 'pay', icon: Receipt, title: 'Take a payment', text: 'Type the amount and the receipt writes itself.' },
    { path: '/admin/announcements', target: 'message', icon: Bell, title: 'Tell parents', text: 'Write once. The phone shows what they will read.' },
  ],
  teacher: [
    { path: '/teacher', target: 'day', icon: CalendarCheck, title: 'Your day', text: 'Tap a lesson to see it.' },
    { path: '/teacher/attendance', target: 'register', icon: Hand, title: 'One tap', text: 'Everyone starts as present. Tap only the students who are away.' },
    { path: '/teacher/scores', target: 'scores', icon: PenLine, title: 'Type the marks', text: 'A mark that is too high turns red before you save.' },
    { path: '/teacher/report', target: 'heat', icon: GraduationCap, title: 'Spot who needs help', text: 'Yellow marks are the ones to look at first.' },
  ],
  parent: [
    { path: '/parent', target: 'child', icon: Users, title: 'Pick a child', text: 'The whole page changes to that child.' },
    { path: '/parent', target: 'fees', icon: CreditCard, title: 'See what is left', text: 'The ring fills up as you pay.' },
    { path: '/parent/fees', target: 'amount', icon: Wallet, title: 'Pay any amount', text: 'Slide to choose, then approve it on your phone.' },
    { path: '/parent', target: 'nav', icon: MousePointerClick, title: 'Four places', text: 'Home, fees, results and news. That is all.' },
  ],
}
