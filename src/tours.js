import { Bell, BookOpenCheck, Building2, CalendarCheck, CreditCard, FileCheck, GraduationCap, Hand, LayoutGrid, MessageCircle, MousePointerClick, PenLine, NotebookPen, Receipt, RotateCcw, ScanLine, ScrollText, Search, Sparkles, ToggleLeft, Users, Wallet, Wifi } from 'lucide-react'

// Each stop names a page and the data-tour element to light up there.
export const TOURS = {
  admin: [
    { path: '/admin', target: 'building', icon: Building2, title: 'This is your school', text: 'Each window is a class. Each dot is a student. Tap a window to look inside.' },
    { path: '/admin', target: 'needs', icon: Hand, title: 'What needs you', text: 'Start here each morning. Tap one to deal with it.' },
    { path: '/admin', target: 'mode', icon: ToggleLeft, title: 'Switch the view', text: 'See who is in school, or who has paid.' },
    { path: '/admin', target: 'money', icon: Wallet, title: 'Follow the money', text: 'Point at a colour to see how families paid.' },
    { path: '/admin', target: 'nav', icon: LayoutGrid, title: 'Everything is here', text: 'Students, fees, results and the rest are one tap away.' },
    { path: '/admin', target: 'find', icon: Search, title: 'Jump anywhere', text: 'Type a name, a class or a page. Ctrl K opens it too.' },
    { path: '/admin/students', target: 'search', icon: Search, title: 'Find any student', text: 'Type a name or a phone number. The list changes as you type.' },
    { path: '/admin/fees/record', target: 'pay', icon: Receipt, title: 'Take a payment', text: 'Type the amount and the receipt writes itself.' },
    { path: '/admin/results', target: 'layout', icon: ScrollText, title: 'Pick a layout', text: 'Classic, Modern or Compact. Parents print the same one.' },
    { path: '/admin/announcements', target: 'message', icon: Bell, title: 'Tell parents', text: 'Write once. The phone shows what they will read.' },
  ],
  finance: [
    { path: '/finance', target: 'money', icon: Wallet, title: 'Where the money is', text: 'Point at a colour to see how families paid.' },
    { path: '/finance/record', target: 'pay', icon: Receipt, title: 'Take a payment', text: 'Type the amount. The parent and the Head of School see it at once.' },
    { path: '/finance', target: 'nav', icon: FileCheck, title: 'Check bank slips', text: 'A bank payment counts only after you confirm the slip.' },
  ],
  gate: [
    { path: '/gate', target: 'scan', icon: ScanLine, title: 'Scan a card', text: 'Tap a face to hold up that card.' },
    { path: '/gate', target: 'replay', icon: RotateCcw, title: 'Start the morning again', text: 'Then check Ama in and look at the parent’s screen.' },
    { path: '/gate', target: 'net', icon: Wifi, title: 'No internet? Carry on', text: 'Check-ins wait here and go out when you are back online.' },
  ],
  teacher: [
    { path: '/teacher', target: 'day', icon: CalendarCheck, title: 'Your day', text: 'Tap a lesson to see it.' },
    { path: '/teacher/attendance', target: 'register', icon: Hand, title: 'One tap', text: 'Everyone starts as present. Tap only the students who are away.' },
    { path: '/teacher/scores', target: 'scores', icon: PenLine, title: 'Type the marks', text: 'A mark that is too high turns red before you save.' },
    { path: '/teacher/notes', target: 'note', icon: NotebookPen, title: 'Plan a lesson', text: 'Pick a week and a subject, then change the draft as you like.' },
    { path: '/teacher/homework', target: 'homework', icon: BookOpenCheck, title: 'Set homework', text: 'Parents see it at once. The bar shows how much has come in.' },
    { path: '/teacher/report', target: 'heat', icon: GraduationCap, title: 'Spot who needs help', text: 'Yellow marks are the ones to look at first.' },
    { path: '/teacher/messages', target: 'nav', icon: MessageCircle, title: 'Talk to parents', text: 'Messages from home arrive here, not on your own phone.' },
  ],
  parent: [
    { path: '/parent', target: 'child', icon: Users, title: 'Pick a child', text: 'The whole page changes to that child.' },
    { path: '/parent', target: 'fees', icon: CreditCard, title: 'See what is left', text: 'The ring fills up as you pay.' },
    { path: '/parent', target: 'ask', icon: MessageCircle, title: 'Ask the teacher', text: 'Say your child is sick, late, or that you want to meet.' },
    { path: '/parent/fees', target: 'amount', icon: Wallet, title: 'Pay any amount', text: 'Slide to choose, then approve it on your phone.' },
    { path: '/parent/fees', target: 'ways', icon: CreditCard, title: 'Pay your way', text: 'MoMo, card, or a photo of your bank slip.' },
    { path: '/parent', target: 'nav', icon: MousePointerClick, title: 'Five places', text: 'Home, fees, results, news and messages. That is all.' },
  ],
  student: [
    { path: '/student', target: 'homework', icon: Hand, title: 'Tick it off', text: 'Tap homework when it’s done. Your parents see it too.' },
    { path: '/student/helper', target: 'helper', icon: Sparkles, title: 'Stuck?', text: 'Ask for a hint, or try a quick quiz.' },
    { path: '/student', target: 'nav', icon: MousePointerClick, title: 'Five places', text: 'Today, results, helper, card and news.' },
  ],
}
