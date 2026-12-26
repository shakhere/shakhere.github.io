const sections=/^(?:(?:technical|relevant|personal|selected|work|professional|additional|internship|customer service) )?(education|skills|projects|experience|certifications|summary|awards|leadership|activities|languages|employment|volunteering|interests|coursework|publications):?$/i
const bullet=/^[•*▪–-]\s*/, action=/^(built|created|led|reduced|wrote|automated|developed|implemented|verified|validated|designed|deployed|managed|tested|improved|configured|optimized|analyzed|delivered|maintained|integrated|launched|engineered|resolved|debugged|refactored|trained|supported|documented|increased|decreased|processed|streamlined|collaborated|facilitated|established|organized|troubleshoot|help|assist|support|manage|build|design|run|monitor)\b/i
const terms=['Python','JavaScript','TypeScript','C++','Java','C#','Go','Rust','Kotlin','Swift','React','Angular','Vue','HTML','CSS','Next.js','Node.js','SQL','PostgreSQL','MySQL','MongoDB','Excel','Power BI','Tableau','Linux','Git','GitHub Actions','Terraform','AWS','GCP','Azure','Docker','Kubernetes','Spring Boot','Django','Flask','FastAPI','CI/CD','machine learning','PyTorch','TensorFlow','data structures','algorithms','dynamic programming','unit testing','REST','API','automation','cybersecurity','networking','Agile','Figma','Jira','Bash','PowerShell','Redis','Kafka','GraphQL']
function has(t,k){return new RegExp('(?:^|[^a-z0-9])'+k.replace(/[+.]/g,'\\$&')+(k==='API'?'s?':'')+'(?=$|[^a-z0-9])','i').test(t)}
function analyze(t){
 const lines=t.split(/\n/).map(x=>x.trim()).filter(Boolean),b=lines.filter(x=>bullet.test(x)).map(x=>x.replace(bullet,'')),g=t.match(/\b(?:c?gpa)\s*[:=]?\s*(\d(?:\.\d+)?)/i)
 let project=false,ps=[]
 for(const l of lines)if(sections.test(l))project=/projects/i.test(l);else if(project)ps.push(l)
 const words=t.trim().split(/\s+/).length, strong=b.filter(l=>action.test(l)).length,nums=b.filter(l=>/\d/.test(l)).length
 const rows=[
 ['Contact details',/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)&&!/@example\./i.test(t),'Use an email you check. Replace the example address before exporting.'],
 ['Project links',/(github\.com\/[^\s]+|https?:\/\/[^\s]+)/i.test(t),'Link a public repository or live demo. Open it signed out and check that the README explains how to run it.'],
 ['Section structure',lines.filter(l=>sections.test(l)).length>=3,'Use clear headings such as Education, Projects and Skills on separate lines.'],
 ['Education & GPA',/education/i.test(t)&&(!g||+g[1]>=3),g?'Detected GPA '+g[1]+'. On a 4.0 scale, consider keeping a GPA of 3.0 or higher. Follow employer requirements.':'GPA is optional. Include your degree, school and expected graduation under Education.'],
 ['Technical depth',ps.length>0&&terms.some(k=>has(ps.join(' '),k)),'In Projects, name the technology you used and explain a design decision. For DALE, explain why travel time depends on the previous stop.'],
 ['Measurable evidence',nums>=2,nums+' bullets contain numbers. Give the scope and outcome of a test, or time saved. Verify every number.'],
 ['Action verbs',b.length>0&&strong/b.length>=.7,strong+' of '+b.length+' bullets start with a recognized action verb. Aim for 70% or more. Try “Built”, “Verified” or “Automated” when accurate.'],
 ['Concise bullets',b.length>0&&b.every(l=>l.split(/\s+/).length<=35),'Use • or - to start bullets. Keep each to 35 words or fewer, with one main point.'],
 ['Skills section',lines.some(l=>sections.test(l)&&/skills/i.test(l))&&terms.filter(k=>has(t,k)).length>=2,'Include a Skills heading and at least two recognizable tools or languages you can demonstrate.'],
 ['Length & focus',words>=140&&words<=550,words+' words. This student template targets 140–550. Check page count in print preview.']]
 return {rows,lines,score:rows.filter(r=>r[1]).length*10}
}

if(typeof module!=="undefined") module.exports={analyze,has}
