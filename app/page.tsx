import fs from 'fs'
import path from 'path'
import AsciiAnimation from './AsciiAnimation'

export default function Home() {
  // Read the ASCII art file
  const asciiContent = fs.readFileSync(
    path.join(process.cwd(), 'ascii.txt'),
    'utf-8'
  )

  return <AsciiAnimation asciiContent={asciiContent} />
}
