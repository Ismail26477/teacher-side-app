export const students = [
  { id: 1, rollNo: "CSE2024001", name: "Aarav Sharma", branch: "CSE BTech", year: "3rd", semester: "5th", attendance: 92, internalMarks: 78 },
  { id: 2, rollNo: "CSE2024002", name: "Priya Patel", branch: "CSE BTech", year: "3rd", semester: "5th", attendance: 88, internalMarks: 85 },
  { id: 3, rollNo: "CSE2024003", name: "Rohan Gupta", branch: "CSE BTech", year: "3rd", semester: "5th", attendance: 76, internalMarks: 62 },
  { id: 4, rollNo: "CSE2024004", name: "Sneha Reddy", branch: "CSE BTech", year: "2nd", semester: "3rd", attendance: 95, internalMarks: 91 },
  { id: 5, rollNo: "CSE2024005", name: "Vikram Singh", branch: "CSE BTech", year: "2nd", semester: "3rd", attendance: 70, internalMarks: 55 },
  { id: 6, rollNo: "CSE2024006", name: "Ananya Mishra", branch: "CSE BTech", year: "4th", semester: "7th", attendance: 89, internalMarks: 82 },
  { id: 7, rollNo: "CSE2024007", name: "Karthik Nair", branch: "CSE BTech", year: "4th", semester: "7th", attendance: 93, internalMarks: 88 },
  { id: 8, rollNo: "CSE2024008", name: "Divya Joshi", branch: "CSE BTech", year: "1st", semester: "1st", attendance: 85, internalMarks: 72 },
  { id: 9, rollNo: "CSE2024009", name: "Arjun Kumar", branch: "CSE BTech", year: "1st", semester: "1st", attendance: 78, internalMarks: 68 },
  { id: 10, rollNo: "CSE2024010", name: "Meera Iyer", branch: "CSE BTech", year: "3rd", semester: "5th", attendance: 91, internalMarks: 86 },
  { id: 11, rollNo: "CSE2024011", name: "Rahul Verma", branch: "CSE BTech", year: "2nd", semester: "3rd", attendance: 82, internalMarks: 74 },
  { id: 12, rollNo: "CSE2024012", name: "Pooja Deshmukh", branch: "CSE BTech", year: "4th", semester: "7th", attendance: 96, internalMarks: 93 },
];

export const subjects = [
  "Data Structures", "Algorithm Design", "Database Management", "Operating Systems",
  "Computer Networks", "Software Engineering", "Artificial Intelligence", "Web Development"
];

export const assignments = [
  { id: 1, title: "Data Structures Lab Assignment 3", subject: "Data Structures", dueDate: "2026-03-15", submissions: 38, total: 45, status: "Active" },
  { id: 2, title: "DBMS ER Diagram Project", subject: "Database Management", dueDate: "2026-03-10", submissions: 45, total: 45, status: "Completed" },
  { id: 3, title: "OS Process Scheduling Simulation", subject: "Operating Systems", dueDate: "2026-03-20", submissions: 12, total: 45, status: "Active" },
  { id: 4, title: "CN Socket Programming Lab", subject: "Computer Networks", dueDate: "2026-03-25", submissions: 0, total: 45, status: "Upcoming" },
];

export const exams = [
  { id: 1, name: "Mid Semester Examination", subject: "Data Structures", date: "2026-03-18", time: "10:00 AM", room: "Hall A", status: "Upcoming" },
  { id: 2, name: "Internal Assessment 2", subject: "Database Management", date: "2026-03-12", time: "2:00 PM", room: "Room 301", status: "Upcoming" },
  { id: 3, name: "Lab Practical", subject: "Operating Systems", date: "2026-03-08", time: "9:00 AM", room: "Lab 5", status: "Completed" },
  { id: 4, name: "End Semester Examination", subject: "Computer Networks", date: "2026-04-15", time: "10:00 AM", room: "Hall B", status: "Scheduled" },
];

export const notices = [
  { id: 1, title: "Faculty Meeting - March 5th", content: "All faculty members are requested to attend the departmental meeting at 3:00 PM in Conference Room.", date: "2026-03-01", priority: "High" },
  { id: 2, title: "Mid-Semester Exam Schedule Released", content: "The mid-semester examination schedule for all departments has been published on the college portal.", date: "2026-02-28", priority: "Medium" },
  { id: 3, title: "Workshop on AI in Education", content: "A two-day workshop on Artificial Intelligence in Education will be held on March 10-11 in the seminar hall.", date: "2026-02-25", priority: "Low" },
  { id: 4, title: "Annual Sports Day Registration", content: "Registration for the annual sports day events is now open. Last date: March 8th.", date: "2026-02-24", priority: "Medium" },
];

export const messages = [
  { id: 1, from: "Dr. Rajesh Kumar", subject: "Department Meeting Update", preview: "The agenda for tomorrow's meeting has been updated...", date: "2026-03-01", read: false },
  { id: 2, from: "Admin Office", subject: "Salary Slip - February 2026", preview: "Your salary slip for February 2026 is now available...", date: "2026-02-28", read: true },
  { id: 3, from: "Aarav Sharma (Student)", subject: "Doubt regarding Assignment 3", preview: "Sir, I had a doubt regarding the linked list implementation...", date: "2026-02-27", read: false },
  { id: 4, from: "HOD - CSE", subject: "Course Completion Report", preview: "Please submit the course completion report by March 5th...", date: "2026-02-26", read: true },
  { id: 5, from: "Library", subject: "Book Return Reminder", preview: "You have 2 books pending for return. Please return them...", date: "2026-02-25", read: true },
];

export const performanceData = [
  { month: "Aug", avg: 65 },
  { month: "Sep", avg: 70 },
  { month: "Oct", avg: 68 },
  { month: "Nov", avg: 75 },
  { month: "Dec", avg: 72 },
  { month: "Jan", avg: 78 },
  { month: "Feb", avg: 80 },
];

export const classAttendance = [
  { name: "CSE-5A", rollNo: "CSE2024001", student: "Aarav Sharma", present: true },
  { name: "CSE-5A", rollNo: "CSE2024002", student: "Priya Patel", present: true },
  { name: "CSE-5A", rollNo: "CSE2024003", student: "Rohan Gupta", present: false },
  { name: "CSE-5A", rollNo: "CSE2024010", student: "Meera Iyer", present: true },
  { name: "CSE-5A", rollNo: "CSE2024011", student: "Rahul Verma", present: true },
  { name: "CSE-3A", rollNo: "CSE2024004", student: "Sneha Reddy", present: true },
  { name: "CSE-3A", rollNo: "CSE2024005", student: "Vikram Singh", present: false },
  { name: "CSE-7A", rollNo: "CSE2024006", student: "Ananya Mishra", present: true },
  { name: "CSE-7A", rollNo: "CSE2024007", student: "Karthik Nair", present: true },
  { name: "CSE-7A", rollNo: "CSE2024012", student: "Pooja Deshmukh", present: true },
  { name: "CSE-1A", rollNo: "CSE2024008", student: "Divya Joshi", present: true },
  { name: "CSE-1A", rollNo: "CSE2024009", student: "Arjun Kumar", present: false },
];
