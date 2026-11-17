import fs from 'node:fs';
const schema=JSON.parse(fs.readFileSync('contracts/submission.schema.json','utf8'));
const expected=['fullName','email','phone','dateOfBirth','address','city','state','postalCode','occupation','annualIncome'];
if(JSON.stringify(schema.required)!==JSON.stringify(expected)) throw new Error('Frontend contract required fields changed unexpectedly');
console.log('Frontend contract check passed');
