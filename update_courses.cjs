const fs = require('fs');

const courses = [
  { file: 'MernStackCourse.jsx', component: 'MernStackCourse', title: 'MERN Stack Development', img: 'mern_stack.png' },
  { file: 'GraphicDesignCourse.jsx', component: 'GraphicDesignCourse', title: 'Creative Graphic Design', img: 'graphic_design.png' },
  { file: 'AiContentCourse.jsx', component: 'AiContentCourse', title: 'AI Content Creation', img: 'ai_content.png' },
  { file: 'MsOfficeCourse.jsx', component: 'MsOfficeCourse', title: 'MS Office 365 Professional', img: 'ms_office.png' },
  { file: 'FundamentalsAiCourse.jsx', component: 'FundamentalsAiCourse', title: 'Fundamentals of AI', img: 'fundamentals_ai.png' },
  { file: 'ComputerFundamentals.jsx', component: 'ComputerFundamentals', title: 'Fundamentals of Computer', img: 'computer_fundamentals.png' }
];

courses.forEach(c => {
  const path = 'src/components/' + c.file;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/export default function GoogleWorkspaceCourse\(\)/g, 'export default function ' + c.component + '()');
  content = content.replace(/<h1 className="hero-title">Google Workspace Mastery<\/h1>/g, '<h1 className="hero-title">' + c.title + '</h1>');
  content = content.replace(/src="\/images\/google_workspace.png"/g, 'src="/images/' + c.img + '"');
  fs.writeFileSync(path, content, 'utf8');
});
console.log("Done updating courses.");
