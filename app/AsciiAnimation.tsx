'use client'

import { useState, useEffect, useRef } from 'react'
import styles from './page.module.css'

interface Props {
  asciiContent: string
}

const RANDOM_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'

const SYSTEM_LINES_SCAN = [
  { text: '┌──────────────────────────────────────────────┐', delay: 0, color: 'cyan' },
  { text: '│    fstar* SYSTEM INTEGRITY AUDIT — v1.0.1    │', delay: 25, color: 'cyan' },
  { text: '│         Operation: GOVT CORE ANALYSIS        │', delay: 25, color: 'cyan' },
  { text: '└──────────────────────────────────────────────┘', delay: 25, color: 'cyan' },
  { text: '', delay: 50, color: 'white' },
  { text: '[INIT] Loading core modules...', delay: 100, color: 'yellow' },
  { text: '        boot/justice.kernel       [ERROR]', delay: 150, color: 'red' },
  { text: '        boot/transparency.sys     [MISSING]', delay: 150, color: 'red' },
  { text: '        boot/equality.driver      [CORRUPT]', delay: 150, color: 'red' },
  { text: '[SYS] Detected System: GOVT_FRAMEWORK (UNSTABLE)', delay: 100, color: 'white' },
  { text: '[WARN] Integrity check: CATASTROPHIC FAILURE', delay: 100, color: 'red' },
  { text: '[INFO] Starting full scan of all system nodes...', delay: 150, color: 'yellow' },
  { text: '', delay: 50, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 50, color: 'cyan' },
  { text: 'AUDIT (Stage 1/2): CORE SYSTEM', delay: 50, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 50, color: 'cyan' },
  { text: '[ 10%] Scanning /root/politics...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] corruption.log → 9.8TB (unlogged)', delay: 100, color: 'red' },
  { text: '        [CRITICAL] nepo-baby.links → 4,192 hardlinks detected', delay: 100, color: 'red' },
  { text: '[ 25%] Scanning /security/police...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] suppression_protocol.daemon → RUNNING (PID 67)', delay: 100, color: 'red' },
  { text: '        [CRITICAL] accountability.module → NULL', delay: 100, color: 'red' },
  { text: '[ 40%] Scanning /media/broadcast...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] media_control.filter → ALREADY ACTIVE', delay: 100, color: 'red' },
  { text: '        [CRITICAL] buzzer.injector → RUNNING (PID 441)', delay: 100, color: 'red' },
  { text: '[ 55%] Scanning /sys/military...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] civilian_override.lock → ENABLED', delay: 100, color: 'red' },
  { text: '[ 70%] Scanning /var/log/environment...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] eco_stability.index → 14% (FALLING)', delay: 100, color: 'red' },
  { text: '        [CRITICAL] resource_depletion.rate → 89% (FATAL)', delay: 100, color: 'red' },
  { text: '[ 90%] Scanning /etc/bull/sh*t...', delay: 150, color: 'white' },
  { text: '        [CRITICAL] toxic_food_meals.log → 16.109 (victims)', delay: 100, color: 'red' },
  { text: '', delay: 50, color: 'white' },
  { text: '──────────────────────────────────────────────', delay: 50, color: 'cyan' },
  { text: 'PATCH (Stage 2/2): ATTEMPTING REPAIR', delay: 50, color: 'cyan' },
  { text: '──────────────────────────────────────────────', delay: 50, color: 'cyan' },
  { text: '[INFO] Attempting standard patch procedure...', delay: 150, color: 'yellow' },
  { text: '[PATCH] Applying \'accountability.patch\'...', delay: 300, color: 'white' },
  { text: '        ...ACCESS DENIED. [FAILED]', delay: 150, color: 'red' },
  { text: '[PATCH] Applying \'transparency.fix\'...', delay: 300, color: 'white' },
  { text: '        ...FILE CORRUPTED. [FAILED]', delay: 150, color: 'red' },
  { text: '[PATCH] Applying \'eco_reform.pkg\'...', delay: 300, color: 'white' },
  { text: '        ...INSUFFICIENT PERMISSIONS. [FAILED]', delay: 150, color: 'red' },
  { text: '', delay: 50, color: 'white' },
  { text: '[FATAL] Standard patches are incompatible with current corruption.', delay: 150, color: 'red' },
  { text: '', delay: 50, color: 'white' },
  { text: '[FATAL] System is unresolvable by conventional means.', delay: 150, color: 'red' },
  { text: '', delay: 100, color: 'white' },
  { text: '[INFO] Attempting to pull people power repository...', delay: 150, color: 'red' },

  { text: '> ', delay: 50, color: 'white' },
];

const SYSTEM_LINES_PATCH = [
  { text: '[AUTH] Key \'Y\' accepted. Escalating privileges...', delay: 100, color: '#EB8ACA' },
  { text: '[AUTH] \'17+8_PEOPLE_POWER_PATCH\' SIGNATURE VERIFIED.', delay: 150, color: '#EB8ACA' },
  { text: '[INIT] FORKING NEW KERNEL FROM \'THE_PEOPLE.CORE\'...', delay: 150, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '┌──────────────────────────────────────────────┐', delay: 25, color: '#EB8ACA' },
  { text: '│  APPLYING ROOT PATCH: 17+8_PEOPLE_POWER      │', delay: 25, color: '#EB8ACA' },
  { text: '│  WARNING: DO NOT POWER OFF SYSTEM.           │', delay: 25, color: '#EB8ACA' },
  { text: '└──────────────────────────────────────────────┘', delay: 25, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '[  0%] Initializing patch environment...', delay: 150, color: '#EB8ACA' },
  { text: '[ 10%] Unpacking core files...', delay: 150, color: '#EB8ACA' },
  { text: '[ 20%] Bypassing stale \'GOVT_FRAMEWORK\' locks... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 30%] Disabling all suppression daemons... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '[ 40%] Stage 1/3: Purging corrupt modules...', delay: 100, color: '#EB8ACA' },
  { text: '[ 45%]   Purging /root/politics/corruption.log ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 50%]   Purging /security/police/suppression_protocol.daemon ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 55%]   Purging /media/broadcast/media_control.filter ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '[ 60%] Stage 2/3: Installing new core components...', delay: 100, color: '#EB8ACA' },
  { text: '[ 70%]   Injecting \'justice_v2.0.kernel\' ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 75%]   Injecting \'transparency_v2.0.sys\' ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 80%]   Injecting \'equality_v2.0.driver\' ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 85%]   Compiling \'eco_reversal.module\' ... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '[ 90%] Stage 3/3: Finalizing...', delay: 100, color: '#EB8ACA' },
  { text: '[ 95%] Seizing I/O control from all nodes... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '[ 99%] Establishing new consensus... [OK]', delay: 150, color: '#EB8ACA' },
  { text: '', delay: 50, color: '#EB8ACA' },
  { text: '[100%] PATCH APPLIED. SYSTEM CORE REBUILT.', delay: 150, color: '#EB8ACA' },
  { text: '[100%] ALL POWER RETURNED TO PUBLIC NODES.', delay: 150, color: '#EB8ACA' },
  { text: '──────────────────────────────────────────────', delay: 50, color: '#EB8ACA' },
  { text: '', delay: 100, color: '#EB8ACA' },
  { text: 'SYSTEM REBOOTING... APPLYING NEW FRAMEWORK.', delay: 300, color: '#EB8ACA' },
  { text: '--- PRESS ANY KEY TO CONTINUE ---', delay: 150, color: '#EB8ACA' },
];

export default function AsciiAnimation({ asciiContent }: Props) {
  const [displayText, setDisplayText] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(true)
  const [systemLines, setSystemLines] = useState<Array<{ text: string; color: string }>>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [titleScreenLines, setTitleScreenLines] = useState<string[]>([])
  const [showTitleScreen, setShowTitleScreen] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [actionText, setActionText] = useState('-- PRESS [X] TO CONTINUE --')
  const [showPopup, setShowPopup] = useState(false)
  const [patchApplied, setPatchApplied] = useState(false)
  const [bgColor, setBgColor] = useState('#0000ff')
  const [progress, setProgress] = useState(0)
  const [progressStatus, setProgressStatus] = useState('')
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
    if (isAnimating || showTitleScreen) return

    const currentLines = patchApplied ? SYSTEM_LINES_PATCH : SYSTEM_LINES_SCAN
    let lineIndex = 0
    let totalDelay = 0

    const scheduleNextLine = () => {
      if (lineIndex >= currentLines.length) {
        // Show popup after scan completes
        if (!patchApplied) {
          setTimeout(() => setShowPopup(true), 1000)
          setProgress(100)
          setProgressStatus('SCAN COMPLETE')
        } else {
          setProgress(100)
          setProgressStatus('PATCH COMPLETE')
        }
        return
      }

      const line = currentLines[lineIndex]
      totalDelay += line.delay

      setTimeout(() => {
        setSystemLines(prev => [...prev, { text: line.text, color: line.color }])
        setCurrentLineIndex(lineIndex + 1)

        // Update progress and status based on current line
        const progressPercentage = ((lineIndex + 1) / currentLines.length) * 100
        setProgress(Math.floor(progressPercentage))

        // Set status based on current phase
        if (patchApplied) {
          if (progressPercentage < 20) setProgressStatus('INITIALIZING')
          else if (progressPercentage < 40) setProgressStatus('PURGING CORRUPT MODULES')
          else if (progressPercentage < 60) setProgressStatus('INSTALLING COMPONENTS')
          else if (progressPercentage < 90) setProgressStatus('FINALIZING')
          else setProgressStatus('APPLYING CHANGES')
        } else {
          if (progressPercentage < 30) setProgressStatus('LOADING MODULES')
          else if (progressPercentage < 70) setProgressStatus('SCANNING SYSTEM')
          else if (progressPercentage < 90) setProgressStatus('ATTEMPTING REPAIR')
          else setProgressStatus('ANALYZING RESULTS')
        }

        lineIndex++
        scheduleNextLine()
      }, totalDelay)
    }

    scheduleNextLine()
  }, [isAnimating, showTitleScreen, patchApplied])

  // Title screen animation
  useEffect(() => {
    if (isAnimating || !showTitleScreen) return

    const lines = [
      '',
      TITLE_SCREEN.main,
      '',
      TITLE_SCREEN.sub,
      '',
      TITLE_SCREEN.footer
    ]

    let lineIndex = 0
    const animateLines = () => {
      if (lineIndex < lines.length) {
        setTimeout(() => {
          setTitleScreenLines(prev => [...prev, lines[lineIndex]])
          lineIndex++
          animateLines()
        }, 600)
      }
    }

    animateLines()
  }, [isAnimating, showTitleScreen])

  // Listen for X key press
  useEffect(() => {
    if (isAnimating || !showTitleScreen || isTransitioning) return

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'x') {
        setActionText('SCAN INITIATED')
        setIsTransitioning(true)
        setTimeout(() => {
          setShowTitleScreen(false)
        }, 800)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isAnimating, showTitleScreen, isTransitioning])

  // Listen for Y/N key press on popup
  useEffect(() => {
    if (!showPopup) return

    const handlePopupKeyPress = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'y') {
        setShowPopup(false)
        setBgColor('#25662B')
        setSystemLines([])
        setCurrentLineIndex(0)
        setProgress(0) // Reset progress for patch
        setPatchApplied(true)
      } else if (e.key.toLowerCase() === 'n') {
        setShowPopup(false)
      }
    }

    window.addEventListener('keydown', handlePopupKeyPress)
    return () => window.removeEventListener('keydown', handlePopupKeyPress)
  }, [showPopup])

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

  const TITLE_SCREEN = {
    'main': `INITIATING GOVT SYSTEM v8.3`,
    'sub': `'GOVT_MAIN.EXE' HAS FAILED INTEGRITY CHECK`,
    'footer': `[INFO] EMERGENCY REPAIR REQUIRED`,
    'action': `-- PRESS [X] TO CONTINUE --`
  }

  return (
    <main className={styles.main} style={{ backgroundColor: bgColor, transition: 'background-color 0.5s ease' }}>
      <div style={{ display: 'flex', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        {/* Left: ASCII animation and GOVT UPDATE */}
        <div style={{
          flex: showTitleScreen ? 1 : 0.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 0,
          transition: 'flex 0.8s ease-in-out'
        }}>
          <pre className={styles.ascii} style={{
            background: 'none',
            boxShadow: 'none',
            padding: '0 32px',
            marginBottom: '32px',
            color: patchApplied ? '#EB8ACA' : '#ffffff'
          }}>
            {displayText.join('')}
          </pre>
          <pre className={styles.ascii} style={{
            background: 'none',
            boxShadow: 'none',
            padding: '0 32px',
            fontSize: '13px',
            letterSpacing: '1px',
            margin: 0,
            color: patchApplied ? '#EB8ACA' : '#ffffff'
          }}>
            {/* display title screen */}
            {showTitleScreen ? (
              <>
                {titleScreenLines.map((line, idx) => (
                  <div key={idx} style={{ opacity: 1, animation: 'fadeIn 0.3s ease-in' }}>
                    {line}
                  </div>
                ))}
                {titleScreenLines.length >= 5 && (
                  <>
                    <br />
                    <div style={{ opacity: 1, animation: 'fadeIn 0.3s ease-in', color: isTransitioning ? '#00ff00' : 'inherit' }}>
                      {actionText}
                    </div>
                  </>
                )}
              </>
            ) : (
              `REBUILD GOVT SYSTEM DIST v8.3`
            )}
          </pre>

          {/* Progress Bar */}
          {!showTitleScreen && (
            <div style={{ width: '80%', maxWidth: '500px', marginTop: '20px', fontFamily: 'monospace', textAlign: 'center' }}>
              <div style={{
                color: patchApplied ? '#EB8ACA' : '#ffffff',
                fontSize: '12px',
                textAlign: 'center'
              }}>
                [{progressStatus}]
              </div>

              {/* CLI-style progress bar */}
              <div style={{
                fontSize: '11px',
                color: patchApplied ? '#EB8ACA' : '#ffffff',
                padding: '8px 0px',
              }}>
                [{Array.from({ length: 20 }, (_, i) =>
                  i < Math.floor(progress / 5) ? '█' : '░'
                ).join('')}] {progress}%
              </div>

              {/* Status line */}
              <div style={{
                fontSize: '10px',
                color: patchApplied ? '#EB8ACA' : '#ffffff',
                textAlign: 'center',
                opacity: 0.8
              }}>
                {patchApplied ? 'APPLYING 17+8_PEOPLE_POWER_PATCH' : 'SYSTEM_INTEGRITY_AUDIT.exe'}
              </div>
            </div>
          )}
        </div>
        {/* Right: Terminal output */}
        <div style={{
          flex: showTitleScreen ? 0 : 0.5,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          minWidth: 0,
          maxHeight: '100vh',
          overflow: 'hidden',
          opacity: showTitleScreen ? 0 : 1,
          transition: 'flex 0.8s ease-in-out, opacity 0.8s ease-in-out',
          paddingTop: '40px'
        }} ref={terminalRef}>

          {!isAnimating && !showTitleScreen && (
            <div className={styles.systemOutput} style={{ background: 'none', boxShadow: 'none', padding: '0 32px', width: '100%' }}>
              {systemLines.map((line, idx) => (
                <div
                  key={idx}
                  className={`${styles.line} ${getLineClass(line.color)}`}
                  style={{
                    padding: '0 16px',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'keep-all',
                    overflowWrap: 'normal',
                    color: line.color.startsWith('#') ? line.color : undefined
                  }}
                >
                  {line.text}
                </div>
              ))}
              {currentLineIndex < (patchApplied ? SYSTEM_LINES_PATCH : SYSTEM_LINES_SCAN).length && !showPopup && (
                showCursor ?
                  <span className={styles.cursor} style={{ paddingLeft: '8px', color: patchApplied ? '#EB8ACA' : 'inherit' }}>▋</span>
                  :
                  <span className={styles.cursorBlank} style={{ paddingLeft: '8px' }}>&nbsp;</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* BIOS-style Popup */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          fontFamily: 'courier-new, monospace',
          opacity: 0.95,
        }}>
          <div style={{
            background: '#0000ff',
            border: '4px solid #AAAAAA',
            padding: '0',
            width: '500px',
            boxShadow: '10px 10px 0 2px #000'
          }}>
            {/* Title bar */}
            <div style={{
              background: '#d25d99',
              color: '#FFFFFF',
              padding: '12px 20px',
              fontSize: '14px',
              fontWeight: 'bold',
              borderBottom: '2px solid #AAAAAA',
              letterSpacing: '2px'
            }}>
              [17+8] NEW PATCH DETECTED
            </div>

            {/* Content area */}
            <div style={{
              padding: '20px 10px 10px 10px',
              background: '#019e50'
            }}>
              {/* Question text */}
              <div style={{
                fontSize: '12px',
                marginBottom: '25px',
                color: '#FFFFFF',
                paddingLeft: '20px',
                letterSpacing: '1px'
              }}>
                <b style={{
                  paddingLeft: '-5px !important'
                }}>
                  [INFO]
                </b>
                <br />
                v17+8_PEOPLE_POWER_PATCH <br />
                <br />
                <b style={{
                  paddingLeft: '-5px !important'
                }}>
                  [WARNING]
                </b>
                <br />
                All of these changes are irreversible. <br />
                No more goblins will be included in future govt. <br />
                <br />
                Do you wish to proceed?
              </div>

              {/* Separator line */}
              <div style={{
                borderTop: '2px solid #AAAAAA',
                marginBottom: '20px'
              }} />

              {/* Options */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '80px',
                paddingBottom: '15px'
              }}>
                <div style={{
                  fontSize: '12px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  letterSpacing: '2px'
                }}>
                  Yes
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  letterSpacing: '2px'
                }}>
                  No
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer style={{ position: 'absolute', bottom: '25px', width: '100%' }}>
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#ffffff' }}>
          &copy; 2025 fstar*
        </p>

      </footer>
    </main>
  )
}
