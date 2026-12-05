import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';

const targetPath = process.argv[2] || path.resolve('../client/public/resume/Dnyandip_Nehete_Resume.pdf');

async function inspectResume() {
  console.log(`Checking resume file at: ${targetPath}`);
  if (!fs.existsSync(targetPath)) {
    console.log('File does not exist yet. Please place your Resume PDF inside client/public/resume/');
    return;
  }

  try {
    const dataBuffer = fs.readFileSync(targetPath);
    const data = await pdfParse(dataBuffer);
    console.log('==================================================');
    console.log('Resume Parsed Successfully:');
    console.log(`Pages: ${data.numpages}`);
    console.log(`Text Length: ${data.text.length} characters`);
    console.log('==================================================');
    console.log(data.text.substring(0, 500) + '...');
  } catch (err) {
    console.error('Error parsing PDF:', err.message);
  }
}

inspectResume();
