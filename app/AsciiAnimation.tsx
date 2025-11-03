'use client'

import { useState, useEffect, useRef } from 'react'
import styles from './page.module.css'

interface Props {
  asciiContent: string
}

const RANDOM_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'

const SYSTEM_LINES = [
  { text: '┌──────────────────────────────────────────────┐', delay: 0, color: 'cyan' },
  { text: '│  fstar* SYSTEM SCAN UTILITY — v2.3.1         │', delay: 50, color: 'cyan' },
  { text: '│  Operation: NATIONAL STRUCTURE DEFRAGMENT     │', delay: 50, color: 'cyan' },
  { text: '└──────────────────────────────────────────────┘', delay: 50, color: 'cyan' },
  { text: '', delay: 100, color: 'white' },
  { text: '[INIT] Loading core modules...', delay: 200, color: 'yellow' },
  { text: '        boot/justice.kernel       [OK]', delay: 300, color: 'green' },
  { text: '        boot/equality.sys         [OK]', delay: 300, color: 'green' },
  { text: '        boot/hope_driver          [OK]', delay: 300, color: 'green' },
  { text: '[SYS] Detected System: GOVT v1984.09.13', delay: 200, color: 'white' },
  { text: '[WARN] Integrity check: FAILED', delay: 200, color: 'red' },
  { text: '[INFO] Starting full scan of social filesystem...', delay: 400, color: 'yellow' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'SCAN SUMMARY (Stage 1/4): FILE SYSTEM', delay: 100, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: '[  3%] Scanning /root/politics ...', delay: 400, color: 'white' },
  { text: '        corruption_flagged → 132 entries', delay: 200, color: 'red' },
  { text: '        privilege_links     → 47 hardlinks', delay: 200, color: 'red' },
  { text: '        shadow_accounts     → 19 hidden users', delay: 200, color: 'red' },
  { text: '[ 12%] Repairing political.index ...', delay: 400, color: 'white' },
  { text: '        removing lobby_data.bin', delay: 200, color: 'yellow' },
  { text: '        rewriting fairvote.cfg ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '[ 24%] Scanning /security/police ...', delay: 400, color: 'white' },
  { text: '        found 9 instances of excessive_force.log', delay: 200, color: 'red' },
  { text: '        removing suppression_cache/', delay: 200, color: 'yellow' },
  { text: '        rewriting protection_protocols ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '[ 37%] Scanning /military ...', delay: 400, color: 'white' },
  { text: '        detaching override.kernel', delay: 200, color: 'yellow' },
  { text: '        uninstalling war_asset.pkg', delay: 200, color: 'yellow' },
  { text: '        rewriting peace_operations.dll ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'DEFRAG (Stage 2/4): POWER DISTRIBUTION', delay: 100, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: '[ 44%] Analyzing resource fragmentation...', delay: 400, color: 'white' },
  { text: '        energy.flow   → centralized', delay: 200, color: 'red' },
  { text: '        media.control → restricted', delay: 200, color: 'red' },
  { text: '        wealth.index  → unequal', delay: 200, color: 'red' },
  { text: '[ 51%] Redistributing nodes...', delay: 400, color: 'white' },
  { text: '        shifting resources → citizen_groups/', delay: 200, color: 'yellow' },
  { text: '        assigning write access → public_initiatives/', delay: 200, color: 'yellow' },
  { text: '        recalculating power map ... done', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'OPTIMIZE (Stage 3/4): PUBLIC TRUST CACHE', delay: 100, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: '[ 59%] Scanning /media ...', delay: 400, color: 'white' },
  { text: '        propaganda.sys detected (corruption level: 82%)', delay: 200, color: 'red' },
  { text: '        removing echo_chamber.dll', delay: 200, color: 'yellow' },
  { text: '        injecting transparency.api ... [OK]', delay: 300, color: 'green' },
  { text: '[ 66%] Validating communication channels...', delay: 400, color: 'white' },
  { text: '        Restoring independent_voice.db', delay: 200, color: 'yellow' },
  { text: '        Encrypting disinfo_streams ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '[ 73%] Scanning /economy ...', delay: 400, color: 'white' },
  { text: '        removing tax_evasion.tmp', delay: 200, color: 'yellow' },
  { text: '        cleaning foreign_asset_table ...', delay: 200, color: 'yellow' },
  { text: '        merging community_fund.db ... done', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'REBUILD (Stage 4/4): SOCIAL CORE', delay: 100, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: '[ 81%] Checking empathy registry...', delay: 400, color: 'white' },
  { text: '        installing empathy_core.pkg', delay: 200, color: 'yellow' },
  { text: '        initializing unity_driver ... [OK]', delay: 300, color: 'green' },
  { text: '[ 88%] Rebuilding education.cluster ...', delay: 400, color: 'white' },
  { text: '        linking truth_module', delay: 200, color: 'yellow' },
  { text: '        optimizing creative_thought.dll ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '[ 95%] Re-indexing moral_database ...', delay: 400, color: 'white' },
  { text: '        updating human_values.conf', delay: 200, color: 'yellow' },
  { text: '        compiling compassion_engine ... [OK]', delay: 300, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'FINALIZATION', delay: 100, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: '[ 99%] Defragmentation completed successfully.', delay: 400, color: 'white' },
  { text: '        Total corruption removed: 98.3%', delay: 200, color: 'green' },
  { text: '        Total system recovery:    99.7%', delay: 200, color: 'green' },
  { text: '[100%] System stability: RESTORED', delay: 400, color: 'green' },
  { text: '', delay: 100, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 100, color: 'cyan' },
  { text: 'Reboot required to apply new configuration.', delay: 200, color: 'yellow' },
  { text: 'Execute:', delay: 100, color: 'white' },
  { text: '   $ reboot --clean', delay: 200, color: 'green' },
  { text: '   $ echo "System integrity restored under fstar* protocol."', delay: 200, color: 'green' },
  { text: '──────────────────────────────────────────────', delay: 300, color: 'cyan' },
]

export default function AsciiAnimation({ asciiContent }: Props) {
  const [displayText, setDisplayText] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(true)
  const [systemLines, setSystemLines] = useState<Array<{ text: string; color: string }>>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const terminalRef = useRef<HTMLDivElement>(null)

  // Scatter animation effect for ASCII
  useEffect(() => {
    if (!isAnimating) return

    const chars = asciiContent.split('')
    const animationDuration = 2000 // 2 seconds total
    const updates = 60
    const totalFrames = (animationDuration / 1000) * updates
    
    const randomChars = chars.map(char => 
      char === ' ' || char === '\n' ? char : RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)]
    )
    setDisplayText(randomChars)

    const revealOrder = chars.map((_, idx) => idx)
      .filter(idx => chars[idx] !== ' ' && chars[idx] !== '\n')
    
    for (let i = revealOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [revealOrder[i], revealOrder[j]] = [revealOrder[j], revealOrder[i]]
    }

    let frameCount = 0
    const interval = setInterval(() => {
      frameCount++
      const progress = frameCount / totalFrames
      const charsToReveal = Math.floor(progress * revealOrder.length)

      setDisplayText((prev) => {
        const newText = [...prev]
        for (let i = 0; i < charsToReveal; i++) {
          const idx = revealOrder[i]
          newText[idx] = chars[idx]
        }
        for (let i = charsToReveal; i < Math.min(charsToReveal + 20, revealOrder.length); i++) {
          const idx = revealOrder[i]
          if (Math.random() > 0.7) {
            newText[idx] = RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)]
          }
        }
        return newText
      })

      if (frameCount >= totalFrames) {
        setDisplayText(chars)
        setIsAnimating(false)
        clearInterval(interval)
      }
    }, 1000 / updates)

    return () => clearInterval(interval)
  }, [asciiContent, isAnimating])

  // System terminal animation
  useEffect(() => {
    if (isAnimating) return

    let lineIndex = 0
    let totalDelay = 0

    const scheduleNextLine = () => {
      if (lineIndex >= SYSTEM_LINES.length) return

      const line = SYSTEM_LINES[lineIndex]
      totalDelay += line.delay

      setTimeout(() => {
        setSystemLines(prev => [...prev, { text: line.text, color: line.color }])
        setCurrentLineIndex(lineIndex + 1)
        lineIndex++
        scheduleNextLine()
      }, totalDelay)
    }

    scheduleNextLine()
  }, [isAnimating])

  // Auto-scroll to bottom when new lines are added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [systemLines])

  // Blinking cursor effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  const getLineClass = (color: string) => {
    switch (color) {
      case 'green': return styles.green
      case 'red': return styles.red
      case 'yellow': return styles.yellow
      case 'cyan': return styles.cyan
      default: return styles.white
    }
  }

  return (
    <main className={styles.main}>
      <div style={{ display: 'flex', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
        {/* Left: ASCII animation and GOVT UPDATE */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 0 }}>
          <pre className={styles.ascii} style={{ background: 'none', boxShadow: 'none', padding: '0 32px', marginBottom: '32px' }}>
            {displayText.join('')}
          </pre>
           <pre className={styles.ascii} style={{ background: 'none', boxShadow: 'none', padding: '0 32px', fontSize: '13px', letterSpacing: '1px', margin: 0 }}>
  {`
     ___   ___  __ _  __  ___ _____  _   __   __       
    / o | / _/ / // |/ /,' _//_  _/.' \\ / /  / /       
   /  ,' / _/ / // || /_\\ `.  / / / o // /_ / /_       
  /__/`_\\/___//_//_/|_//___,' /_/ /_n_//___//___/       
                                                     
   _____ _ __ ___    __   _   _ __ _____               
  / _  _//// // _/  ,'_/ ,' \\ /// //_  _/               
   / / / ` // _/  / /_n/ o || V /  / /                 
  /__/ _n_//___/  |__,'|_,' |_,'  /_/                  
  `}
           </pre>
        </div>
        {/* Right: Terminal output */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', minWidth: 0 }}>
          {!isAnimating && (
            <div className={styles.systemOutput} style={{ background: 'none', boxShadow: 'none', padding: '0 32px', width: '100%' }}>
              {systemLines.map((line, idx) => (
                <div key={idx} className={`${styles.line} ${getLineClass(line.color)}`} style={{ padding: '0 16px' }}>
                  {line.text}
                </div>
              ))}
              {currentLineIndex < SYSTEM_LINES.length && showCursor && (
                <span className={styles.cursor} style={{ paddingLeft: '8px' }}>▋</span>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
