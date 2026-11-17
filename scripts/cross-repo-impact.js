import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
const backend=process.env.BACKEND_PATH||'../backend';
const read=p=>fs.readFileSync(p,'utf8'); const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const frontContract=read('contracts/submission.schema.json'); const backContract=read(`${backend}/contracts/submission.schema.json`);
const checks=[];checks.push({name:'shared-contract',ok:hash(frontContract)===hash(backContract),detail:'Frontend and backend JSON schemas must be identical'});
checks.push({name:'backend-route',ok:read(`${backend}/src/app.js`).includes("/api/submissions"),detail:'Backend must expose POST /api/submissions'});
const schema=read(`${backend}/db/schema.sql`);const required=JSON.parse(frontContract).required;checks.push({name:'database-columns',ok:required.every(k=>schema.includes(k.replace(/[A-Z]/g,m=>'_'+m.toLowerCase()))),detail:'SQLite table must contain every contract field'});
try{execFileSync('npm',['test'],{cwd:backend,stdio:'inherit'});checks.push({name:'backend-tests',ok:true,detail:'Backend tests pass'})}catch{checks.push({name:'backend-tests',ok:false,detail:'Backend tests failed'})}
const report={repository:'frontend',checkedRepository:backend,checks,severity:checks.some(x=>!x.ok)?'CRITICAL':'LOW',generatedAt:new Date().toISOString()};fs.writeFileSync('impact-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.severity==='CRITICAL')process.exit(1);
