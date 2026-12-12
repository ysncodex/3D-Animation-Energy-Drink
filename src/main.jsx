import { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const A = '/assets/'
// Boxes are [left, top, width, height] in design px. Cans are [centerX, centerY, width, rotation].
const desktop = {
  size: [1920, 1098],
  title: [[109,298],[109,-772],[109,-772]], titleSize: 1758,
  photo: [[64,1301,884,920],[64,122,884,920],[64,-1181,884,920]],
  tagline: [[1268,1454],[1268,232],[1268,-1028]], taglineSize: 570,
  main: [[960,488,340,90],[960,571,564,90],[960,541,257,0]],
  text: [88,892,464], cta: [787,898], social: [1569,894], lift: 1071,
  sides: [[204,613,168],[566,573,198],[1387,573,198],[1718,613,168]],
  info: [[207,880],[580,880],[964,915],[1387,880],[1718,880]], infoW: 168,
}
const mobile = {
  size: [750, 1500],
  title: [[39,370],[39,-600],[39,-600]], titleSize: 672,
  photo: [[40,1600,670,700],[40,150,670,700],[40,-900,670,700]],
  tagline: [[60,1900],[60,900],[60,-900]], taglineSize: 493,
  main: [[375,610,270,90],[375,740,250,90],[375,360,160,0]],
  text: [40,1020,670], cta: [202,1170], social: [243,1300], lift: 1500,
  sides: [[190,835,85],[560,835,85],[190,1230,85],[560,1230,85]],
  info: [[190,970],[560,970],[375,582],[190,1362],[560,1362]], infoW: 230,
}
const labelX = [-27.6, -295.3, -163.55] // sliding the label is what "spins" the can
const flavours = [
  ['ENG','10.58'], ['Red','11.00'], ['Green','12.00'], ['Sky','11.00'], ['Blue','10.58'],
]

function Can({ pos: [x, y, w, r], tint, x: labelLeft = -165, className = '' }) {
  const h = w * 2.636
  return (
    <div className={`abs move can ${className}`}
      style={{ left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${r}deg)` }}>
      <img src={A + 'can.png'} alt="" />
      <div className="wrap">
        <div className="label move" style={{ left: `${labelLeft}%` }}>
          <img src={A + 'label.png'} alt="" />
          {tint && <i style={{ background: tint }} />}
        </div>
      </div>
    </div>
  )
}

const useViewport = () => {
  const read = () => [window.innerWidth, window.innerHeight]
  const [v, set] = useState(read)
  useEffect(() => {
    const on = () => set(read())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

function App() {
  const [scene, setScene] = useState(0)
  const [menu, setMenu] = useState(false)
  const busy = useRef(false)
  const touch = useRef(0)
  const [vw, vh] = useViewport()
  const L = vw / vh < 0.9 ? mobile : desktop
  const [W, H] = L.size
  const scale = Math.min(vw / W, vh / H)
  const ex = L === desktop ? (vw / scale - W) / 2 : 0

  const go = useCallback((dir) => {
    if (busy.current) return
    busy.current = true
    setScene((s) => (s + dir + 3) % 3)
    setTimeout(() => (busy.current = false), 1200)
  }, [])

  useEffect(() => {
    const wheel = (e) => Math.abs(e.deltaY) > 20 && go(Math.sign(e.deltaY))
    const key = (e) => {
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) go(1)
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) go(-1)
    }
    window.addEventListener('wheel', wheel)
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key) }
  }, [go])

  const at = ([left, top, width, height]) => ({ left, top, width, height })
  const lift = scene ? -L.lift : 0
  const down = scene === 2 ? 0 : L.lift
  const jump = (i) => (e) => { e.stopPropagation(); setScene(i); setMenu(false) }

  return (
    <main onClick={(e) => !e.target.closest('a,button,nav') && go(1)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        const d = touch.current - e.changedTouches[0].clientY
        if (Math.abs(d) > 50) go(Math.sign(d))
      }}>
      <nav>
        <button className="logo" onClick={jump(0)}><img src={A + 'logo.png'} alt="Nitro" width="72" height="17" /></button>
        <button className="burger" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <div className={menu ? 'links open' : 'links'}>
          {[['Home',0],['Shop',2],['About',1],['Gallery',2],['Contact',0]].map(([n, i]) =>
            <button key={n} onClick={jump(i)}>{n}</button>)}
        </div>
        <button className="buy" onClick={jump(2)}>Buy Now</button>
      </nav>

      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%,-50%) scale(${scale})` }}>
        <img className="abs move title" src={A + 'title.png'} alt="Nitro"
          style={{ left: L.title[scene][0], top: L.title[scene][1], width: L.titleSize }} />
        <img className="abs move photo" src={A + 'hero.png'} alt="Footballer controlling a ball" style={{ ...at(L.photo[scene]), left: L.photo[scene][0] - ex, top: 0, transform: `translate3d(0, ${L.photo[scene][1]}px, 0)` }} />

        {/* drawn before the can so the can stands on top of it */}
        <img className="abs move" alt="" src={A + 'pod-main.png'}
          style={{ left: L.main[2][0] - L.main[2][2] * 0.632, top: L.main[2][1] + L.main[2][2] * 1.094,
            width: L.main[2][2] * 1.265, transform: `translateY(${down}px)`, opacity: scene === 2 ? 1 : 0 }} />
        <Can pos={L.main[scene]} x={labelX[scene]} />

        <img className="abs move" src={A + 'tagline.png'} alt="Since 2002 producing"
          style={{ left: L.tagline[scene][0], top: L.tagline[scene][1], width: L.taglineSize }} />

        <div className="move fade" style={{ transform: `translateY(${lift}px)`, opacity: scene ? 0 : 1 }} inert={scene ? '' : undefined}>
          <p className="abs intro" style={{ left: L.text[0] - ex, top: L.text[1], width: L.text[2] }}>
            Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac.
          </p>
          <div className="abs cta" style={{ left: L.cta[0], top: L.cta[1] }}>
            <button onClick={jump(2)}>Buy Now</button>
            <button className="ghost" onClick={jump(1)}>More info</button>
          </div>
          <div className="abs social" style={{ left: L.social[0] + ex, top: L.social[1] }}>
            {['facebook','instagram','x','linkedin'].map((n) =>
              <a key={n} href={`https://${n}.com`} target="_blank" rel="noreferrer" aria-label={n}><img src={`${A}${n}.svg`} alt="" /></a>)}
          </div>
        </div>

        <section className="move fade" style={{ transform: `translateY(${down}px)`, opacity: scene === 2 ? 1 : 0 }}>
          {flavours.map(([name, price], i) => {
            const green = i === 2
            const side = !green && L.sides[i > 2 ? i - 1 : i]
            const [cx, cy, w] = green ? L.main[2] : side
            const [ix, iy] = L.info[i]
            const id = name.toLowerCase()
            const big = w > 180 || id === 'red' || id === 'sky'
            const k = w / ((id === 'red' || id === 'sky') ? 198 : 167.65)
            const pod = { left: cx - w * 0.52, top: cy + w * 1.25, width: w * 1.04 }
            return (
              <div key={name}>
                {!green && <img className="abs" alt="" src={`${A}pod-${big ? 'mid' : 'small'}.png`} style={pod} />}
                {side && <img className="abs" alt={`Nitro ${name} can`} src={`${A}can-${id}.png`}
                  style={{ left: cx - w / 2 - k, top: cy - w * 1.318 - (big ? 83 : 71) * k, width: (big ? 278 : 235) * k }} />}
                <img className="abs" src={`${A}info-${id}.png`} alt={`Nitro ${name}, high intensity, ${price} $`}
                  style={{ left: ix - L.infoW / 2, top: iy, width: L.infoW }} />
              </div>
            )
          })}
        </section>
      </div>
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
