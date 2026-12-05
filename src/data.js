// EDIT YOUR TEXT HERE. Everything on the website comes from this file.
export const profile = {
  name: 'Soumya Korukoppula',
  title: 'Software Developer | Data Science & Machine Learning',
  location: 'Hyderabad, India',
  email: 'soumyakorukoppula@gmail.com',
  phone: '+91 77805 57243',
  github: 'https://github.com/soumya2819',
  linkedin: 'https://www.linkedin.com/in/soumya-korukoppula-51036b355',
  photo: '/profile/soumya.jpg',
  resume: '/resume/Soumya-Korukoppula-Resume.pdf',
  intro: 'I build applications, solve problems and keep learning new technologies, with hands-on experience in Python, SQL, machine learning and full-stack web development.',
  about: 'I am a Computer Science (Data Science) graduate with hands-on experience in Python, SQL, machine learning and full-stack web development through an industry internship and academic projects. I enjoy developing applications, solving problems and learning new technologies.',
  objective: 'I am looking for entry-level Software Developer opportunities where I can apply my technical knowledge and continue growing.',
  interests: ['Machine learning models', 'Full-stack MERN applications', 'Data visualization', 'Internet of Things'],
}
export const skills = [
  { group: 'Programming Languages', icon: 'Code2', items: ['Python', 'JavaScript', 'SQL'] },
  { group: 'Web Development', icon: 'Globe', items: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MERN Stack', 'REST APIs', 'Responsive UI'] },
  { group: 'Data Science and Machine Learning', icon: 'BarChart3', items: ['Machine Learning', 'Random Forest', 'Support Vector Machines (SVM)', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Data Preprocessing', 'Data Visualization'] },
  { group: 'Databases', icon: 'Database', items: ['MongoDB', 'Oracle Database (SQL*Plus)', 'Relational Databases'] },
  { group: 'Tools and Concepts', icon: 'Wrench', items: ['Git', 'GitHub', 'Version Control', 'Tkinter', 'Internet of Things (IoT)'] },
]
export const projects = [
  { title: 'Urban Air Quality Prediction & Health Impact Analysis', type: 'Major Academic Project, 2026',
    short: 'Machine learning models that classify Air Quality Index into six categories, with a desktop app for real-time predictions.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Tkinter', 'Random Forest', 'SVM', 'Matplotlib', 'Seaborn', 'Joblib'],
    points: ['Built Random Forest and Support Vector Machine models to classify Air Quality Index (AQI) into six categories, from Good to Hazardous.',
      'Used 13 environmental and pollutant features.',
      'Worked with approximately 10,000 dataset records: 8,000 for training and 2,000 for testing.',
      'Developed a Python Tkinter desktop application for data loading, visualization and real-time AQI category prediction.',
      'Implemented data preprocessing, label encoding, model training, evaluation and model persistence.'],
    repo: 'https://github.com/soumya2819/Urban-air-quality-index' },
  { title: 'SnackBuddy: Full-Stack Food Ordering App', type: 'Personal Project, 2025',
    short: 'A MERN food-ordering web app with menu browsing, search, ordering and secure sign-up and sign-in.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Bootstrap'],
    points: ['Developed a full-stack MERN food-ordering web application.',
      'Built a responsive React interface for browsing food menus, searching items and placing orders.',
      'Created an Express and MongoDB backend.',
      'Implemented six REST API endpoints.',
      'Added user sign-up and sign-in authentication using bcrypt password hashing.',
      'Used Mongoose data models and GitHub for version control.'],
    repo: 'https://github.com/soumya2819/finalproject' },
]
export const internship = {
  role: 'Web Development Intern', org: 'ET Global & AICTE', dates: 'March 2025 to April 2025',
  program: 'Next Gen Employability Program: Full-Stack MERN Development',
  points: ['Completed an industry program covering MongoDB, Express.js, React.js and Node.js.',
    'Built a full-stack food-ordering application called SnackBuddy.',
    'Developed a React frontend and Express/MongoDB backend.',
    'Implemented six REST API endpoints for user and data management.',
    'Developed sign-up and sign-in authentication using bcrypt password hashing.',
    'Applied responsive UI design and Git-based version control using GitHub.'],
}
export const education = [
  { degree: 'B.Tech, Computer Science (Data Science)', school: 'Jayamukhi Institute of Technological Sciences, Narsampet', when: 'November 2022 to June 2026', score: 'CGPA: 7.92' },
  { degree: 'Intermediate, MPC', school: 'SRM Junior College, Hanamkonda', when: '2022', score: '78%' },
  { degree: 'SSC, High School', school: 'Sri Vivekavardhini High School', when: '2020', score: 'GPA: 10.0' },
]
export const certs = [
  { org: 'Cisco Networking Academy', items: ['HTML Essentials', 'Python Essentials 1', 'Python Essentials 2', 'Introduction to Data Science'] },
  { org: 'Infosys Springboard', items: ['Internet of Things (IoT)', 'Introduction to R Programming'] },
  { org: 'ET Global & AICTE', items: ['Internship and Project Completion Certificate'] },
]
