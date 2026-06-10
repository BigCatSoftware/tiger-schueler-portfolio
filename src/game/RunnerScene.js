import Phaser from 'phaser'

// Daybreak tokens as Phaser color ints
const COLORS = {
  bg:        0xf8faf6,
  surface:   0xffffff,
  border:    0xd8e1d3,
  accent:    0x0f8a66,
  accentStr: 0x0c6e52,
  text:      0x46554a,
  textHead:  0x1f2d22,
  textMuted: 0x8a988c,
  dotRed:    0xdd6f63,
}

const CANVAS_W   = 800
const CANVAS_H   = 280
const GROUND_Y   = 220
const CHAR_X     = 78
const CHAR_W     = 24
const CHAR_H     = 32
const CHAR_REST  = GROUND_Y - CHAR_H   // 188
const JUMP_V     = -560
const GRAVITY    = 1450
const INIT_SPEED = 280
const SPEED_INC  = 22  // px/s per second of play
const MARGIN     = 3   // collision hitbox shrink (per side)

// Cactus pixel bitmaps (1 = accentStr fill, 0 = transparent), P=4px per block
const P = 4

// Small: single right arm — 5 cols × 11 rows → 20×44
const CACTUS_S = [
  [1,1,0,0,0],
  [1,1,0,0,0],
  [1,1,0,0,0],
  [1,1,0,1,1],
  [1,1,0,1,1],
  [1,1,1,1,1],
  [1,1,1,1,1],
  [1,1,0,0,0],
  [1,1,0,0,0],
  [1,1,0,0,0],
  [1,1,0,0,0],
]

// Medium: left arm high, right arm mid — 7 cols × 15 rows → 28×60
const CACTUS_M = [
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,1,1,1,0,0,0],
  [0,1,1,1,0,0,0],
  [1,1,1,1,0,0,0],
  [1,1,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,1,1],
  [0,0,1,1,0,1,1],
  [0,0,1,1,1,1,1],
  [0,0,1,1,1,1,1],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
]

// Tall: right arm high, left arm low — 7 cols × 19 rows → 28×76
const CACTUS_T = [
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,1,1],
  [0,0,1,1,0,1,1],
  [0,0,1,1,1,1,1],
  [0,0,1,1,1,1,1],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,1,1,1,0,0,0],
  [0,1,1,1,0,0,0],
  [1,1,1,1,0,0,0],
  [1,1,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
  [0,0,1,1,0,0,0],
]

const OBS_TYPES = [
  { key: 'obs-s', bitmap: CACTUS_S, w: CACTUS_S[0].length * P, h: CACTUS_S.length * P },
  { key: 'obs-m', bitmap: CACTUS_M, w: CACTUS_M[0].length * P, h: CACTUS_M.length * P },
  { key: 'obs-t', bitmap: CACTUS_T, w: CACTUS_T[0].length * P, h: CACTUS_T.length * P },
]

const FIRST_SPAWN   = 2.0
const SPAWN_MIN     = 1.1
const SPAWN_MAX     = 2.5
const SCORE_TICK_AT = 100  // display-score interval to play tick sound

export class RunnerScene extends Phaser.Scene {
  constructor(config = {}) {
    super({ key: 'RunnerScene' })
    this.reducedMotion = config.reducedMotion ?? false
  }

  create() {
    this._initState()
    this._genTextures()
    this._buildScene()
    this._setupInput()
  }

  _initState() {
    this._charY     = CHAR_REST
    this._charVY    = 0
    this._onGround  = true
    this._elapsed   = 0
    this._score     = 0
    this._speed     = INIT_SPEED
    this._dead      = false
    this._obstacles = []
    this._nextSpawn = FIRST_SPAWN
    this._lastTick  = 0
  }

  // --- Texture generation ---

  _genTextures() {
    // Pixel-art cat character (24×32, 4px per "pixel")
    const PIXEL = 4
    // 0 = transparent, 1 = accent, 2 = white (eye)
    const BITMAP = [
      [0, 1, 0, 0, 1, 0],  // ears
      [1, 1, 1, 1, 1, 1],  // head
      [1, 2, 1, 1, 2, 1],  // eyes
      [1, 1, 1, 1, 1, 1],  // head
      [1, 1, 1, 1, 1, 1],  // body
      [1, 1, 1, 1, 1, 1],  // body
      [0, 1, 0, 0, 1, 0],  // legs
      [0, 1, 0, 0, 1, 0],  // feet
    ]
    const cg = this.add.graphics()
    for (let r = 0; r < BITMAP.length; r++) {
      for (let c = 0; c < BITMAP[r].length; c++) {
        const v = BITMAP[r][c]
        if (v === 0) continue
        cg.fillStyle(v === 2 ? COLORS.surface : COLORS.accent, 1)
        cg.fillRect(c * PIXEL, r * PIXEL, PIXEL, PIXEL)
      }
    }
    cg.generateTexture('runner', CHAR_W, CHAR_H)
    cg.destroy()

    // Cactus obstacles — pixel bitmaps
    for (const { key, bitmap, w, h } of OBS_TYPES) {
      const og = this.add.graphics()
      og.fillStyle(COLORS.accentStr, 1)
      for (let r = 0; r < bitmap.length; r++) {
        for (let c = 0; c < bitmap[r].length; c++) {
          if (bitmap[r][c]) og.fillRect(c * P, r * P, P, P)
        }
      }
      og.generateTexture(key, w, h)
      og.destroy()
    }

    // Ground dot (scrolling track texture)
    const dg = this.add.graphics()
    dg.fillStyle(COLORS.border, 1)
    dg.fillRect(0, 0, 3, 3)
    dg.generateTexture('ground-dot', 3, 3)
    dg.destroy()
  }

  // --- Scene construction ---

  _buildScene() {
    const { width, height } = this.scale.gameSize

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, COLORS.bg)

    // Ground line
    const gl = this.add.graphics()
    gl.lineStyle(1.5, COLORS.border, 1)
    gl.lineBetween(0, GROUND_Y, width, GROUND_Y)

    // Scrolling ground dots (spaced 40px apart, 22 dots → cover 880px)
    this._groundDots = []
    for (let i = 0; i < 22; i++) {
      const x = i * 40 + 10
      const dot = this.add.image(x, GROUND_Y + 7, 'ground-dot').setAlpha(0.45)
      this._groundDots.push(dot)
    }

    // Character
    this._char = this.add.image(CHAR_X, this._charY + CHAR_H / 2, 'runner')

    // Score text (top-right)
    this._scoreText = this.add.text(width - 18, 14, '0', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '16px',
      color: '#8a988c',
      align: 'right',
    }).setOrigin(1, 0)

    // Game-over overlay (hidden until death)
    this._gameOverText = this.add.text(width / 2, height / 2, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: '#1f2d22',
      align: 'center',
      lineSpacing: 8,
    }).setOrigin(0.5, 0.5).setVisible(false)
  }

  _setupInput() {
    this._spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)

    this.input.on('pointerdown', () => {
      if (this._dead) this._restart()
      else this._jump()
    })
  }

  // --- Game actions ---

  _jump() {
    if (this._onGround && !this._dead) {
      this._charVY = JUMP_V
      this._onGround = false
      this._sndJump()
    }
  }

  _die() {
    this._dead = true
    this._char.setTint(COLORS.dotRed)
    const display = Math.floor(this._score / 40)
    this._gameOverText.setText(`score: ${display}\n\nspace  /  tap to restart`)
    this._gameOverText.setVisible(true)
    this._sndGameOver()
  }

  _restart() {
    this._obstacles.forEach(o => o.sprite.destroy())
    this._initState()
    this._char.setY(this._charY + CHAR_H / 2).clearTint()
    this._gameOverText.setVisible(false)
    this._scoreText.setText('0')
  }

  _spawnObstacle() {
    const { width } = this.scale.gameSize
    const type = OBS_TYPES[Phaser.Math.Between(0, OBS_TYPES.length - 1)]
    const left = width + type.w
    const sprite = this.add.image(left + type.w / 2, GROUND_Y - type.h / 2, type.key)
    this._obstacles.push({ sprite, left, w: type.w, h: type.h })
    this._nextSpawn = this._elapsed + Phaser.Math.FloatBetween(SPAWN_MIN, SPAWN_MAX)
  }

  // --- Main loop ---

  update(_time, delta) {
    const dt = Math.min(delta, 50) / 1000

    if (this._dead) {
      if (Phaser.Input.Keyboard.JustDown(this._spaceKey)) this._restart()
      return
    }

    this._elapsed += dt
    this._speed = INIT_SPEED + this._elapsed * SPEED_INC
    this._score += delta

    // Score display + milestone tick
    const displayScore = Math.floor(this._score / 40)
    this._scoreText.setText(displayScore.toString())
    if (Math.floor(displayScore / SCORE_TICK_AT) > Math.floor(this._lastTick / SCORE_TICK_AT)) {
      this._sndTick()
    }
    this._lastTick = displayScore

    // Jump key
    if (Phaser.Input.Keyboard.JustDown(this._spaceKey)) this._jump()

    // Character physics
    this._charVY += GRAVITY * dt
    this._charY += this._charVY * dt
    if (this._charY >= CHAR_REST) {
      this._charY = CHAR_REST
      this._charVY = 0
      this._onGround = true
    }
    this._char.setY(this._charY + CHAR_H / 2)

    // Scroll ground dots
    for (const dot of this._groundDots) {
      dot.x -= this._speed * dt
      if (dot.x < -4) dot.x += 22 * 40
    }

    // Spawn
    if (this._elapsed >= this._nextSpawn) this._spawnObstacle()

    // Obstacles: move + collide + despawn
    const cLeft   = CHAR_X - CHAR_W / 2 + MARGIN
    const cRight  = CHAR_X + CHAR_W / 2 - MARGIN
    const cTop    = this._charY + MARGIN
    const cBottom = this._charY + CHAR_H - MARGIN

    for (let i = this._obstacles.length - 1; i >= 0; i--) {
      const obs = this._obstacles[i]
      obs.left -= this._speed * dt
      obs.sprite.setX(obs.left + obs.w / 2)

      const oLeft = obs.left + MARGIN
      const oRight = obs.left + obs.w - MARGIN
      const oTop  = GROUND_Y - obs.h + MARGIN * 2

      if (cRight > oLeft && cLeft < oRight && cBottom > oTop && cTop < GROUND_Y) {
        this._die()
        return
      }

      if (obs.left + obs.w < 0) {
        obs.sprite.destroy()
        this._obstacles.splice(i, 1)
      }
    }
  }

  // --- Audio (WebAudio, no asset files) ---

  _ctx() {
    if (!this._audioCtx) {
      this._audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    }
    return this._audioCtx
  }

  _sndJump() {
    try {
      const ctx = this._ctx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'square'
      osc.frequency.setValueAtTime(180, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(540, ctx.currentTime + 0.09)
      gain.gain.setValueAtTime(0.14, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.12)
    } catch (_) {}
  }

  _sndTick() {
    try {
      const ctx = this._ctx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(1320, ctx.currentTime)
      gain.gain.setValueAtTime(0.05, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.045)
    } catch (_) {}
  }

  _sndGameOver() {
    try {
      const ctx = this._ctx()
      const freqs = [440, 370, 280, 180]
      freqs.forEach((f, i) => {
        const t = ctx.currentTime + i * 0.11
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(f, t)
        gain.gain.setValueAtTime(0.2, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16)
        osc.start(t)
        osc.stop(t + 0.16)
      })
    } catch (_) {}
  }
}
