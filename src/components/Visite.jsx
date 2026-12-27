import { useEffect, useRef, useState } from 'react'

// Visite à 360° : une image panoramique projetée en WebGL, sans bibliothèque externe.
// yaw : angle horizontal en degrés (0 = centre de l'image) ; pitch : angle vertical.
// vue : hauteur du regard quand on choisit le repère, si elle diffère de celle de l’étiquette (pitch).
const CHAMBRES = {
  solo: {
    image: 'visite-chambre',
    apercu: 'visite-chambre-apercu',
    nom: 'une chambre DOMEA',
    alt: 'Chambre en chêne clair et vert sauge : un lit, un fauteuil, une table ronde et une grande baie ouverte sur un jardin',
    depart: -62,
    points: [
      { yaw: -87, pitch: -31, nom: 'Le lit', texte: 'Réglable, sur un socle en chêne qui cache ses roulettes. L’HAD vous y apporte les soins.' },
      { yaw: -106, pitch: -3, vue: 0, nom: 'La tablette', texte: 'Sur son bras articulé, elle vient devant vous. Rideaux, lumière, lit, porte : tout se commande depuis l’oreiller.' },
      { yaw: -51, pitch: -9, vue: -6, nom: 'Le fauteuil', texte: 'Pour se reposer hors du lit, ou pour un proche en visite.' },
      { yaw: -16, pitch: 8, nom: 'La vue', texte: 'Une grande baie et de la verdure, pour suivre le rythme de la journée.' },
      { yaw: 14, pitch: -29, nom: 'La table', texte: 'Pour prendre ses repas en chambre avec un proche, ou sortir un jeu de société.' },
      { yaw: 126, pitch: 35, vue: 14, nom: 'La lumière', texte: 'Une corniche éclaire le plafond en douceur, sans éblouir quand on est allongé.' },
      { yaw: 157, pitch: -1, nom: 'Les rangements', texte: 'Une penderie peu profonde, pour garder le passage libre.' },
      { yaw: 177, pitch: -2, nom: 'L’entrée', texte: 'Une porte extra-large et coulissante, à ouverture électronique, facile à franchir en fauteuil.' },
      { yaw: 177, pitch: -37, vue: -22, nom: 'L’espace pour circuler', texte: 'De quoi faire demi-tour en fauteuil roulant : 27 m², salle d’eau comprise, accessibles aux personnes à mobilité réduite (PMR).' },
      { yaw: -171, pitch: -4, nom: 'La salle d’eau', texte: 'Porte coulissante, douche de plain-pied, siège et barres d’appui.' },
    ],
  },
  duo: {
    image: 'visite-duo',
    apercu: 'visite-duo-apercu',
    nom: 'la Chambre Duo',
    alt: 'Deux chambres en chêne clair reliées par une large porte coulissante ouverte, avec le second lit en face',
    depart: 62,
    points: [
      { yaw: 79, pitch: -1, vue: -4, nom: 'La seconde chambre', texte: 'La personne que vous aidez a son propre lit, son fauteuil et sa fenêtre. Ses intervenants habituels continuent de venir.' },
      { yaw: 100, pitch: 36, vue: 2, nom: 'La porte communicante', texte: 'Ouverte, vous restez ensemble. Fermée, chacun se repose. Sans seuil, elle laisse passer un fauteuil roulant.' },
      { yaw: -3, pitch: -19, nom: 'La table', texte: 'Pour prendre les repas à deux ou recevoir un proche.' },
      { yaw: -24, pitch: 6, nom: 'La vue', texte: 'La même grande baie ouverte sur le jardin.' },
      { yaw: -63, pitch: -22, nom: 'Votre lit', texte: 'Vous récupérez de votre opération ici, tout près de l’autre.' },
      { yaw: -85, pitch: -3, vue: 0, nom: 'La tablette', texte: 'Sur son bras articulé, elle vient devant vous.' },
      { yaw: -176, pitch: -2, nom: 'L’entrée', texte: 'La même porte extra-large et coulissante, à ouverture électronique.' },
      { yaw: -151, pitch: -6, nom: 'La salle d’eau', texte: 'Porte coulissante, douche de plain-pied, siège et barres d’appui.' },
    ],
  },
}
const RAD = Math.PI / 180
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 a;uniform vec2 f;
void main(){vec3 d=normalize(vec3(v*f,1.));float c=cos(a.y),s=sin(a.y);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
c=cos(a.x);s=sin(a.x);d=vec3(d.x*c+d.z*s,d.y,d.z*c-d.x*s);
gl_FragColor=texture2D(t,vec2(atan(d.x,d.z)/6.2831853+.5,.5-asin(clamp(d.y,-1.,1.))/3.1415927));}`

function preparer(canvas, image) {
  const gl = canvas.getContext('webgl', { antialias: false })
  if (!gl) return null
  const prog = gl.createProgram()
  for (const [type, code] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, code)
    gl.compileShader(s)
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  // Réduit l'image si l'appareil n'accepte pas des textures de 4 096 px.
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE)
  let source = image
  if (image.naturalWidth > max) {
    source = document.createElement('canvas')
    source.width = max
    source.height = max / 2
    source.getContext('2d').drawImage(image, 0, 0, max, max / 2)
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return { gl, a: gl.getUniformLocation(prog, 'a'), f: gl.getUniformLocation(prog, 'f') }
}

export default function Visite({ chambre = 'solo' }) {
  const { image: fichier, apercu, nom, alt, depart, points: POINTS } = CHAMBRES[chambre]
  const [etat, setEtat] = useState('repos') // repos, charge, pret, erreur
  const [point, setPoint] = useState(null)
  const cadre = useRef(null)
  const toile = useRef(null)
  const reperes = useRef([])
  const vue = useRef({ yaw: depart, pitch: -5, cible: null, glisse: null, dessiner: () => {} })

  function commencer() {
    setEtat('charge')
    const image = new Image()
    image.onload = () => {
      const r = preparer(toile.current, image)
      if (!r) return setEtat('erreur')
      vue.current.r = r
      setEtat('pret')
    }
    image.onerror = () => setEtat('erreur')
    image.src = `./photos/opt/${fichier}.webp`
  }

  useEffect(() => {
    if (etat !== 'pret') return undefined
    const v = vue.current
    const { gl, a, f } = v.r
    let trame = 0
    const dessiner = () => {
      trame = 0
      const l = cadre.current.clientWidth
      const h = cadre.current.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const c = toile.current
      if (c.width !== Math.round(l * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(l * dpr)
        c.height = Math.round(h * dpr)
      }
      if (v.cible) {
        const dy = ((((v.cible.yaw - v.yaw) % 360) + 540) % 360) - 180
        const dp = v.cible.pitch - v.pitch
        if (Math.abs(dy) + Math.abs(dp) < 0.3 || v.direct) {
          v.yaw += dy
          v.pitch += dp
          v.cible = null
        } else {
          v.yaw += dy * 0.12
          v.pitch += dp * 0.12
          demander()
        }
      }
      // Champ de 92° en largeur sur grand écran, borné en hauteur sur téléphone.
      const fx = Math.min(Math.tan(46 * RAD), (Math.tan(37 * RAD) * l) / h)
      const fy = (fx * h) / l
      v.fx = fx
      gl.viewport(0, 0, c.width, c.height)
      gl.uniform2f(a, v.yaw * RAD, v.pitch * RAD)
      gl.uniform2f(f, fx, fy)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      POINTS.forEach((p, i) => {
        const el = reperes.current[i]
        if (!el) return
        const y = (p.yaw - v.yaw) * RAD
        const X = Math.sin(y) * Math.cos(p.pitch * RAD)
        const Y0 = Math.sin(p.pitch * RAD)
        const Z0 = Math.cos(y) * Math.cos(p.pitch * RAD)
        const b = v.pitch * RAD
        const Y = Y0 * Math.cos(b) - Z0 * Math.sin(b)
        const Z = Y0 * Math.sin(b) + Z0 * Math.cos(b)
        const visible = Z > 0.1 && Math.abs(X / Z / fx) < 0.96 && Math.abs(Y / Z / fy) < 0.92
        el.style.visibility = visible ? 'visible' : 'hidden'
        if (visible) el.style.transform = `translate(-50%, -50%) translate(${((X / Z / fx + 1) / 2) * l}px, ${((1 - Y / Z / fy) / 2) * h}px)`
      })
    }
    const demander = () => { if (!trame) trame = requestAnimationFrame(dessiner) }
    v.dessiner = demander
    v.direct = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const obs = new ResizeObserver(demander)
    obs.observe(cadre.current)
    demander()
    return () => { obs.disconnect(); cancelAnimationFrame(trame) }
  }, [etat, POINTS])

  const borner = (p) => Math.max(-38, Math.min(32, p))
  function tourner(dy, dp = 0) {
    setPoint(null)
    const v = vue.current
    const de = v.cible || v
    v.cible = { yaw: de.yaw + dy, pitch: borner(de.pitch + dp) }
    v.dessiner()
  }
  function voir(p) {
    setPoint(p)
    vue.current.cible = { yaw: p.yaw, pitch: borner(p.vue ?? p.pitch) }
    vue.current.dessiner()
  }
  function appuyer(e) {
    if (etat !== 'pret' || e.target.closest('button')) return
    setPoint(null)
    vue.current.cible = null
    vue.current.glisse = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function glisser(e) {
    const v = vue.current
    if (!v.glisse) return
    const k = (2 * v.fx) / cadre.current.clientWidth / RAD
    v.yaw -= (e.clientX - v.glisse.x) * k
    v.pitch = borner(v.pitch + (e.clientY - v.glisse.y) * k)
    v.glisse = { x: e.clientX, y: e.clientY }
    v.dessiner()
  }
  const lacher = () => { vue.current.glisse = null }
  function clavier(e) {
    const pas = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]
    if (!pas || etat !== 'pret') return
    e.preventDefault()
    tourner(...pas)
  }
  function pleinEcran() {
    if (document.fullscreenElement) document.exitFullscreen()
    else cadre.current.requestFullscreen?.()
  }
  const pret = etat === 'pret'

  return (
    <div className="r-visite-bloc">
      <div ref={cadre} className={`r-visite ${pret ? 'pret' : ''}`} role="group" aria-label={`Visite à 360 degrés : ${nom}`}
        tabIndex={pret ? 0 : -1} onKeyDown={clavier} onPointerDown={appuyer} onPointerMove={glisser} onPointerUp={lacher} onPointerCancel={lacher}>
        <canvas ref={toile} aria-hidden="true" />
        {!pret && <img src={`./photos/opt/${apercu}.webp`} alt={alt} loading="lazy" />}
        {(etat === 'repos' || etat === 'charge') && (
          <button type="button" className="r-bouton r-visite-debut" onClick={commencer} disabled={etat === 'charge'}>{etat === 'charge' ? 'Chargement…' : 'Commencer la visite'}</button>
        )}
        {etat === 'erreur' && <p className="r-visite-texte">La visite n’a pas pu s’afficher sur cet appareil. La description de la chambre est juste en dessous.</p>}
        {pret && POINTS.map((p, i) => (
          <button key={p.nom} type="button" ref={(el) => { reperes.current[i] = el }} className="r-repere" tabIndex={-1} aria-hidden="true" onClick={() => voir(p)}>{p.nom}</button>
        ))}
        {pret && (
          <div className="r-visite-outils">
            <button type="button" onClick={() => tourner(-40)} aria-label="Regarder à gauche">←</button>
            <button type="button" onClick={() => tourner(40)} aria-label="Regarder à droite">→</button>
            {document.fullscreenEnabled && <button type="button" onClick={pleinEcran} aria-label="Plein écran">⛶</button>}
          </div>
        )}
        {pret && <p className="r-visite-texte" aria-live="polite">{point ? <><strong>{point.nom}.</strong> {point.texte}</> : 'Faites glisser l’image, ou touchez un repère.'}</p>}
      </div>
      <p className="r-note">Visuel 3D d’intention, créé avec l’aide de l’IA. Le lieu n’existe pas encore et l’aménagement définitif pourra différer.</p>
      <ul className="r-visite-liste">
        {POINTS.map((p) => <li key={p.nom}>{pret ? <button type="button" onClick={() => { voir(p); cadre.current.scrollIntoView({ block: 'center' }) }}>{p.nom}</button> : <strong>{p.nom}</strong>}<span>{p.texte}</span></li>)}
      </ul>
    </div>
  )
}
