import React, { useReducer, useState, useEffect, useRef } from "react";
import {
  Leaf, Beef, Fish, Sparkles, ChevronRight, ChevronLeft, Plus, Minus,
  Trash2, UtensilsCrossed, ShoppingBag, Flame, AlertCircle, RotateCcw,
  Search, X, Check, BellRing, Salad, Wheat
} from "lucide-react";

/* ───────────────────────── Datos del restaurante ───────────────────────── */

const RESTAURANTE = { nombre: "Lenga", bajada: "Cocina de fin del mundo · Ushuaia" };

const ALERGENOS = {
  gluten: "Gluten", lacteos: "Lácteos", huevo: "Huevo", pescado: "Pescado",
  mariscos: "Mariscos", soja: "Soja", frutos_secos: "Frutos secos", sulfitos: "Sulfitos",
};

const PLATOS = [
  // Entradas
  { id: "centolla", nombre: "Centolla fueguina gratinada", cat: "Entradas", tipo: "pescado", peso: "ligero", precio: 28000, kcal: 320,
    desc: "Centolla del canal Beagle gratinada con un toque de crema y queso de la zona.",
    ingredientes: ["centolla", "crema", "queso", "manteca", "perejil"], alergenos: ["mariscos", "lacteos"] },
  { id: "quinoa", nombre: "Ensalada de quinoa y vegetales asados", cat: "Entradas", tipo: "veg", peso: "ligero", precio: 14000, kcal: 280,
    desc: "Quinoa, zucchini, morrón y zanahoria asados con aderezo de oliva y limón.",
    ingredientes: ["quinoa", "zucchini", "morrón", "zanahoria", "aceite de oliva", "limón"], alergenos: [] },
  { id: "croquetas", nombre: "Croquetas de cordero", cat: "Entradas", tipo: "carne", peso: "contundente", precio: 16000, kcal: 420,
    desc: "Croquetas cremosas de cordero braseado, rebozadas y fritas.",
    ingredientes: ["cordero", "bechamel", "pan rallado", "huevo"], alergenos: ["gluten", "lacteos", "huevo"] },
  { id: "carpaccio", nombre: "Carpaccio de trucha ahumada", cat: "Entradas", tipo: "pescado", peso: "ligero", precio: 18000, kcal: 240,
    desc: "Finas láminas de trucha ahumada, alcaparras y aceite de oliva.",
    ingredientes: ["trucha", "alcaparras", "aceite de oliva", "limón"], alergenos: ["pescado", "sulfitos"] },
  // Principales
  { id: "cordero", nombre: "Cordero fueguino al asador", cat: "Principales", tipo: "carne", peso: "contundente", precio: 42000, kcal: 680,
    desc: "Cordero asado lento a la cruz, con su jugo y papas rústicas.",
    ingredientes: ["cordero", "papa", "romero", "ajo"], alergenos: [] },
  { id: "trucha", nombre: "Trucha patagónica a la plancha", cat: "Principales", tipo: "pescado", peso: "ligero", precio: 31000, kcal: 380,
    desc: "Trucha fresca a la plancha con vegetales salteados de estación.",
    ingredientes: ["trucha", "zucchini", "zanahoria", "aceite de oliva"], alergenos: ["pescado"] },
  { id: "risotto", nombre: "Risotto de hongos de lenga", cat: "Principales", tipo: "veg", peso: "contundente", precio: 26000, kcal: 560,
    desc: "Arroz carnaroli, hongos de lenga y queso parmesano.",
    ingredientes: ["arroz", "hongos", "manteca", "parmesano", "vino blanco"], alergenos: ["lacteos", "sulfitos"] },
  { id: "bife", nombre: "Bife de chorizo con papas", cat: "Principales", tipo: "carne", peso: "contundente", precio: 38000, kcal: 720,
    desc: "Bife de chorizo a la parrilla con papas fritas a bastón.",
    ingredientes: ["bife de chorizo", "papa", "sal"], alergenos: [] },
  { id: "merluza", nombre: "Merluza negra con puré", cat: "Principales", tipo: "pescado", peso: "ligero", precio: 36000, kcal: 460,
    desc: "Lomo de merluza negra con puré de papa cremoso.",
    ingredientes: ["merluza negra", "papa", "manteca", "leche"], alergenos: ["pescado", "lacteos"] },
  { id: "milanesa-soja", nombre: "Milanesa de soja con ensalada", cat: "Principales", tipo: "veg", peso: "contundente", precio: 22000, kcal: 540,
    desc: "Milanesa de soja crocante con ensalada fresca.",
    ingredientes: ["soja", "pan rallado", "huevo", "hojas verdes", "tomate"], alergenos: ["gluten", "soja", "huevo"] },
  // Acompañamientos
  { id: "papas-bravas", nombre: "Papas bravas", cat: "Acompañamientos", tipo: "veg", peso: "contundente", precio: 9000, kcal: 320,
    desc: "Papas crocantes con salsa picante de la casa.",
    ingredientes: ["papa", "salsa brava", "pimentón"], alergenos: [] },
  { id: "provoleta", nombre: "Provoleta a la parrilla", cat: "Acompañamientos", tipo: "veg", peso: "contundente", precio: 11000, kcal: 380,
    desc: "Provolone fundido a la parrilla con orégano.",
    ingredientes: ["provolone", "orégano", "aceite de oliva"], alergenos: ["lacteos"] },
  { id: "pimientos", nombre: "Pimientos asados", cat: "Acompañamientos", tipo: "veg", peso: "ligero", precio: 8000, kcal: 90,
    desc: "Pimientos asados con sal marina y oliva.",
    ingredientes: ["morrón", "aceite de oliva", "sal"], alergenos: [] },
  { id: "ensalada-mixta", nombre: "Ensalada mixta", cat: "Acompañamientos", tipo: "veg", peso: "ligero", precio: 8000, kcal: 110,
    desc: "Hojas verdes, tomate y cebolla con aderezo suave.",
    ingredientes: ["lechuga", "tomate", "cebolla", "aceite de oliva"], alergenos: [] },
  // Postres
  { id: "tarta-calafate", nombre: "Tarta de calafate", cat: "Postres", tipo: "veg", peso: "ligero", precio: 11000, kcal: 380,
    desc: "Tarta artesanal con frutos del calafate patagónico.",
    ingredientes: ["harina", "manteca", "huevo", "calafate"], alergenos: ["gluten", "lacteos", "huevo"] },
  { id: "mousse", nombre: "Mousse de chocolate amargo", cat: "Postres", tipo: "veg", peso: "ligero", precio: 10000, kcal: 340,
    desc: "Mousse aireada de chocolate amargo 70%.",
    ingredientes: ["chocolate", "crema", "huevo"], alergenos: ["lacteos", "huevo", "soja"] },
];

const MARIDAJES = {
  cordero: ["provoleta", "papas-bravas"],
  bife: ["papas-bravas", "provoleta"],
  trucha: ["ensalada-mixta", "pimientos"],
  merluza: ["pimientos", "ensalada-mixta"],
  risotto: ["ensalada-mixta"],
  "milanesa-soja": ["ensalada-mixta"],
};

const ORDEN_CAT = ["Entradas", "Principales", "Acompañamientos", "Postres"];
const platoPorId = (id) => PLATOS.find((p) => p.id === id);
const fmt = (n) => "$" + n.toLocaleString("es-AR");

/* ───────────────────────── Lógica (determinista) ───────────────────────── */

// Filtro de la carta. Las alergias se aplican SIEMPRE; tipo/peso solo a comidas saladas.
function filtrarCarta(prefs) {
  return PLATOS.filter((p) => {
    if (p.alergenos.some((a) => prefs.alergias.includes(a))) return false;
    const aplicaTipoPeso = p.cat === "Entradas" || p.cat === "Principales";
    if (aplicaTipoPeso) {
      if (prefs.tipo !== "todo" && p.tipo !== prefs.tipo) return false;
      if (prefs.peso !== "cualquiera" && p.peso !== prefs.peso) return false;
    }
    return true;
  });
}

const esSeguro = (p, alergias) => !p.alergenos.some((a) => alergias.includes(a));

/* ───────────────────────── IA (un solo punto) ───────────────────────── */

async function callClaude(messages) {
  const res = await fetch("/.netlify/functions/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) throw new Error("network");
  const data = await res.json();
  return data.text || "";
}

function parseClaudeJson(text) {
  let t = (text || "").trim().replace(/```json/gi, "").replace(/```/g, "").trim();
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a !== -1 && b !== -1) t = t.slice(a, b + 1);
  return JSON.parse(t);
}

async function recomendarIA(texto, candidatos) {
  const carta = candidatos.map((p) => ({ id: p.id, nombre: p.nombre, tipo: p.tipo, peso: p.peso, kcal: p.kcal, desc: p.desc }));
  const prompt =
`Sos el asistente de la carta del restaurante ${RESTAURANTE.nombre}. El comensal escribió: "${texto}".
Estos son los únicos platos disponibles (ya filtrados por sus alergias y preferencias):
${JSON.stringify(carta)}
Elegí los que mejor encajan con lo que pidió. Devolvé SOLO JSON válido, sin markdown ni texto extra, con esta forma exacta:
{"recomendados":[{"id":"id-del-plato","motivo":"frase corta y cálida de por qué encaja"}]}
Máximo 4. Usá únicamente ids de la lista. Si nada encaja, devolvé {"recomendados":[]}.`;
  const txt = await callClaude([{ role: "user", content: prompt }]);
  const json = parseClaudeJson(txt);
  return Array.isArray(json.recomendados) ? json.recomendados : [];
}

/* ───────────────────────── Persistencia (window.storage) ───────────────── */

const store = {
  async get(k) {
    try {
      if (typeof window === "undefined") return null;
      if (window.storage?.get) {
        const r = await window.storage.get(k, false);
        return r ? JSON.parse(r.value) : null;
      }
      const raw = window.localStorage.getItem(k);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  async set(k, v) {
    try {
      if (typeof window === "undefined") return;
      if (window.storage?.set) {
        await window.storage.set(k, JSON.stringify(v), false);
        return;
      }
      window.localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  },
};
const K = { prefs: "lenga:prefs", pedido: "lenga:pedido", onboarded: "lenga:onboarded" };

/* ───────────────────────── Estado ───────────────────────── */

const initial = {
  fase: "bienvenida",                 // bienvenida | prefs | app
  tab: "carta",                       // carta | pedido
  prefs: { alergias: [], tipo: "todo", peso: "cualquiera" },
  pedido: [],                         // [{ id, qty }]
};

function reducer(s, a) {
  switch (a.type) {
    case "HYDRATE": return { ...s, ...a.value };
    case "FASE": return { ...s, fase: a.value };
    case "TAB": return { ...s, tab: a.value };
    case "PREFS": return { ...s, prefs: a.value };
    case "ADD": {
      const ex = s.pedido.find((i) => i.id === a.id);
      const pedido = ex
        ? s.pedido.map((i) => (i.id === a.id ? { ...i, qty: i.qty + 1 } : i))
        : [...s.pedido, { id: a.id, qty: 1 }];
      return { ...s, pedido };
    }
    case "INC": return { ...s, pedido: s.pedido.map((i) => (i.id === a.id ? { ...i, qty: i.qty + 1 } : i)) };
    case "DEC": return { ...s, pedido: s.pedido.flatMap((i) => (i.id === a.id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i])) };
    case "REMOVE": return { ...s, pedido: s.pedido.filter((i) => i.id !== a.id) };
    case "RESET": return { ...initial, fase: "prefs" };
    default: return s;
  }
}

/* ───────────────────────── UI atoms ───────────────────────── */

const Chip = ({ active, onClick, children }) => (
  <button className={"chip" + (active ? " chip-on" : "")} onClick={onClick}>{children}</button>
);

function badgesDe(p) {
  const b = [];
  if (p.tipo === "veg") b.push({ t: "Vegetariano", c: "veg" });
  if (!p.alergenos.includes("gluten")) b.push({ t: "Sin TACC", c: "tacc" });
  return b;
}

function PlatoCard({ plato, onAdd, motivo, delay = 0 }) {
  return (
    <div className="card pop" style={{ animationDelay: delay + "ms" }}>
      {motivo && (
        <div className="motivo"><Sparkles size={13} /> <span>{motivo}</span></div>
      )}
      <div className="card-row">
        <div className="card-main">
          <h3 className="plato-nombre">{plato.nombre}</h3>
          <p className="plato-desc">{plato.desc}</p>
          <div className="badges">
            <span className="kcal"><Flame size={12} /> {plato.kcal} kcal</span>
            {badgesDe(plato).map((b) => <span key={b.t} className={"badge badge-" + b.c}>{b.t}</span>)}
          </div>
          {plato.alergenos.length > 0 && (
            <p className="aler"><AlertCircle size={12} /> Contiene: {plato.alergenos.map((a) => ALERGENOS[a]).join(", ").toLowerCase()}</p>
          )}
        </div>
        <div className="card-side">
          <span className="precio">{fmt(plato.precio)}</span>
          <button className="add" onClick={() => onAdd(plato)} aria-label="Agregar"><Plus size={18} /></button>
        </div>
      </div>
    </div>
  );
}

function UpsellSheet({ plato, sugeridos, onAdd, onClose }) {
  return (
    <div className="sheet-bg" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <p className="sheet-title">Otras mesas lo acompañan con…</p>
        <p className="sheet-sub">para tu <b>{plato.nombre}</b></p>
        <div className="sheet-list">
          {sugeridos.map((p) => (
            <div key={p.id} className="sug">
              <div>
                <p className="sug-nombre">{p.nombre}</p>
                <p className="sug-meta">{fmt(p.precio)} · {p.kcal} kcal</p>
              </div>
              <button className="sug-add" onClick={() => onAdd(p)}><Plus size={15} /> Sumar</button>
            </div>
          ))}
        </div>
        <button className="sheet-skip" onClick={onClose}>No, gracias</button>
      </div>
    </div>
  );
}

const EmptyPlate = () => (
  <svg width="92" height="92" viewBox="0 0 92 92" fill="none">
    <circle cx="46" cy="46" r="34" stroke="#c8bda6" strokeWidth="2.5" />
    <circle cx="46" cy="46" r="22" stroke="#d7cdb8" strokeWidth="2" strokeDasharray="3 5" />
    <path d="M30 38c0-3 9-3 9 0v16M34 38v16M22 36v8a4 4 0 008 0" stroke="#c2592f" strokeWidth="2.5" strokeLinecap="round" transform="translate(-2 4)" />
  </svg>
);

/* ───────────────────────── Pantallas ───────────────────────── */

function Bienvenida({ onStart }) {
  return (
    <div className="bienvenida">
      <div className="qr-dot" />
      <p className="welcome-eyebrow">Escaneaste la carta de</p>
      <h1 className="welcome-name">{RESTAURANTE.nombre}</h1>
      <p className="welcome-baja">{RESTAURANTE.bajada}</p>
      <p className="welcome-txt">
        En vez de un PDF, armamos tu carta en segundos: contanos qué buscás y te mostramos
        solo los platos que encajan con vos.
      </p>
      <button className="cta" onClick={onStart}>Armar mi carta <ChevronRight size={18} /></button>
      <p className="welcome-foot">Tarda menos de 20 segundos</p>
    </div>
  );
}

function Onboarding({ prefs, onDone }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(prefs);
  const total = 3;
  const pct = ((step + 1) / total) * 100;

  const toggleAler = (k) =>
    setDraft((d) => ({ ...d, alergias: d.alergias.includes(k) ? d.alergias.filter((x) => x !== k) : [...d.alergias, k] }));

  const next = () => (step < total - 1 ? setStep(step + 1) : onDone(draft));

  return (
    <div className="ob">
      <div className="ob-top">
        <button className="ob-back" onClick={() => (step > 0 ? setStep(step - 1) : null)} style={{ opacity: step > 0 ? 1 : 0.25 }}>
          <ChevronLeft size={20} />
        </button>
        <div className="bar"><div className="bar-fill" style={{ width: pct + "%" }} /></div>
        <span className="ob-count">{step + 1}/{total}</span>
      </div>

      <div className="ob-body" key={step}>
        {step === 0 && (
          <>
            <h2 className="ob-title">¿Tenés alguna alergia o intolerancia?</h2>
            <p className="ob-sub">Elegí las que correspondan. Vamos a esconder todo lo que contenga eso.</p>
            <div className="grid-chips">
              {Object.entries(ALERGENOS).map(([k, v]) => (
                <Chip key={k} active={draft.alergias.includes(k)} onClick={() => toggleAler(k)}>{v}</Chip>
              ))}
            </div>
            {draft.alergias.length === 0 && <p className="hint">Sin alergias · podés seguir</p>}
          </>
        )}
        {step === 1 && (
          <>
            <h2 className="ob-title">¿Qué se te antoja hoy?</h2>
            <p className="ob-sub">Te mostramos solo lo que va con tu elección.</p>
            <div className="opt-list">
              {[
                { k: "todo", t: "Sorprendeme", i: <Sparkles size={20} /> },
                { k: "carne", t: "Carne", i: <Beef size={20} /> },
                { k: "pescado", t: "Pescado y mar", i: <Fish size={20} /> },
                { k: "veg", t: "Vegetariano", i: <Leaf size={20} /> },
              ].map((o) => (
                <button key={o.k} className={"opt" + (draft.tipo === o.k ? " opt-on" : "")} onClick={() => setDraft({ ...draft, tipo: o.k })}>
                  <span className="opt-ico">{o.i}</span> {o.t}
                  {draft.tipo === o.k && <Check size={18} className="opt-check" />}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <h2 className="ob-title">¿Cómo lo querés?</h2>
            <p className="ob-sub">Para calibrar el peso de los platos.</p>
            <div className="opt-list">
              {[
                { k: "ligero", t: "Algo ligero", i: <Salad size={20} /> },
                { k: "contundente", t: "Algo contundente", i: <UtensilsCrossed size={20} /> },
                { k: "cualquiera", t: "Me da igual", i: <Sparkles size={20} /> },
              ].map((o) => (
                <button key={o.k} className={"opt" + (draft.peso === o.k ? " opt-on" : "")} onClick={() => setDraft({ ...draft, peso: o.k })}>
                  <span className="opt-ico">{o.i}</span> {o.t}
                  {draft.peso === o.k && <Check size={18} className="opt-check" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <button className="cta ob-cta" onClick={next}>
        {step < total - 1 ? "Seguir" : "Ver mi carta"} <ChevronRight size={18} />
      </button>
    </div>
  );
}

function Carta({ prefs, onAdd, onEdit }) {
  const carta = filtrarCarta(prefs);
  const candidatosIA = carta.filter((p) => p.cat === "Entradas" || p.cat === "Principales");

  const [texto, setTexto] = useState("");
  const [iaLoad, setIaLoad] = useState(false);
  const [iaErr, setIaErr] = useState(false);
  const [recos, setRecos] = useState(null); // [{plato, motivo}]

  const buscar = async () => {
    if (!texto.trim()) return;
    setIaLoad(true); setIaErr(false); setRecos(null);
    try {
      const r = await recomendarIA(texto.trim(), candidatosIA);
      const mapped = r
        .map((x) => ({ plato: platoPorId(x.id), motivo: x.motivo }))
        .filter((x) => x.plato && esSeguro(x.plato, prefs.alergias)); // re-chequeo de alergias
      setRecos(mapped);
    } catch { setIaErr(true); }
    finally { setIaLoad(false); }
  };

  const resumen = [
    prefs.tipo !== "todo" && { carne: "Carne", pescado: "Pescado", veg: "Vegetariano" }[prefs.tipo],
    prefs.peso !== "cualquiera" && (prefs.peso === "ligero" ? "Ligero" : "Contundente"),
    ...prefs.alergias.map((a) => "Sin " + ALERGENOS[a].toLowerCase()),
  ].filter(Boolean);

  return (
    <div className="screen">
      <header className="head">
        <div>
          <p className="head-eyebrow">Tu carta en {RESTAURANTE.nombre}</p>
          <h1 className="head-name">Elegida para vos</h1>
        </div>
        <button className="edit" onClick={onEdit}>Editar</button>
      </header>

      {resumen.length > 0 && (
        <div className="resumen">{resumen.map((r) => <span key={r} className="rchip">{r}</span>)}</div>
      )}

      <div className="ia-box">
        <Search size={16} className="ia-ico" />
        <input
          className="ia-input"
          placeholder="¿Algo en mente? Ej: pescado liviano que llene"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscar()}
        />
        <button className="ia-go" onClick={buscar} disabled={iaLoad}><Sparkles size={15} /></button>
      </div>

      {iaLoad && (
        <div className="ia-load">
          <p className="ia-load-txt"><Sparkles size={13} /> Buscando lo que mejor te encaja…</p>
          {[0, 1].map((i) => <div key={i} className="skel" style={{ animationDelay: i * 120 + "ms" }} />)}
        </div>
      )}
      {iaErr && (
        <div className="ia-err">
          <span>No pudimos conectar. La carta de abajo sigue disponible.</span>
          <button onClick={buscar}>Reintentar</button>
        </div>
      )}
      {recos && recos.length > 0 && (
        <section className="bloque">
          <h2 className="bloque-h"><Sparkles size={15} /> Sugerencias para vos</h2>
          {recos.map((r, i) => <PlatoCard key={r.plato.id} plato={r.plato} motivo={r.motivo} onAdd={onAdd} delay={i * 60} />)}
        </section>
      )}
      {recos && recos.length === 0 && (
        <div className="ia-err"><span>No encontramos algo justo para eso. Mirá la carta completa abajo.</span></div>
      )}

      {ORDEN_CAT.map((cat) => {
        const items = carta.filter((p) => p.cat === cat);
        if (!items.length) return null;
        return (
          <section className="bloque" key={cat}>
            <h2 className="bloque-h">{cat}</h2>
            {items.map((p, i) => <PlatoCard key={p.id} plato={p} onAdd={onAdd} delay={i * 50} />)}
          </section>
        );
      })}

      {carta.length === 0 && (
        <div className="empty">
          <EmptyPlate />
          <p>Tus filtros dejaron la carta vacía.</p>
          <button className="edit" onClick={onEdit}>Ajustar preferencias</button>
        </div>
      )}
      <div className="bottom-pad" />
    </div>
  );
}

function Pedido({ pedido, dispatch, onVolver, toast }) {
  const items = pedido.map((i) => ({ ...platoPorId(i.id), qty: i.qty }));
  const totalP = items.reduce((a, i) => a + i.precio * i.qty, 0);
  const totalK = items.reduce((a, i) => a + i.kcal * i.qty, 0);

  if (!items.length) {
    return (
      <div className="screen">
        <header className="head"><h1 className="head-name">Mi pedido</h1></header>
        <div className="empty">
          <EmptyPlate />
          <p>Todavía no agregaste nada.</p>
          <button className="edit" onClick={onVolver}>Ver la carta</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <header className="head"><h1 className="head-name">Mi pedido</h1></header>
      <div className="bloque">
        {items.map((p) => (
          <div className="ped" key={p.id}>
            <div className="ped-main">
              <p className="ped-nombre">{p.nombre}</p>
              <p className="ped-meta">{fmt(p.precio)} · {p.kcal} kcal</p>
            </div>
            <div className="stepper">
              <button onClick={() => dispatch({ type: "DEC", id: p.id })}><Minus size={15} /></button>
              <span>{p.qty}</span>
              <button onClick={() => dispatch({ type: "INC", id: p.id })}><Plus size={15} /></button>
            </div>
            <button className="ped-del" onClick={() => dispatch({ type: "REMOVE", id: p.id })}><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <div className="total">
        <div className="total-row"><span>Calorías estimadas</span><b>{totalK.toLocaleString("es-AR")} kcal</b></div>
        <div className="total-row total-big"><span>Total</span><b>{fmt(totalP)}</b></div>
        <button className="cta" onClick={() => toast("Pedido enviado al mozo (demo)")}><BellRing size={17} /> Confirmar y llamar al mozo</button>
      </div>
      <div className="bottom-pad" />
    </div>
  );
}

/* ───────────────────────── App ───────────────────────── */

export default function App() {
  const [s, dispatch] = useReducer(reducer, initial);
  const [sheet, setSheet] = useState(null);     // { plato, sugeridos }
  const [toast, setToast] = useState("");
  const hydrated = useRef(false);
  const toastTimer = useRef(null);

  // Carga inicial
  useEffect(() => {
    (async () => {
      const [prefs, pedido, onb] = await Promise.all([store.get(K.prefs), store.get(K.pedido), store.get(K.onboarded)]);
      const value = {};
      if (prefs) value.prefs = prefs;
      if (pedido) value.pedido = pedido;
      if (onb && prefs) value.fase = "app";
      dispatch({ type: "HYDRATE", value });
      hydrated.current = true;
    })();
  }, []);

  // Persistencia
  useEffect(() => { if (hydrated.current) store.set(K.prefs, s.prefs); }, [s.prefs]);
  useEffect(() => { if (hydrated.current) store.set(K.pedido, s.pedido); }, [s.pedido]);

  const showToast = (m) => {
    setToast(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const finOnboarding = (prefs) => {
    dispatch({ type: "PREFS", value: prefs });
    store.set(K.onboarded, true);
    dispatch({ type: "FASE", value: "app" });
    dispatch({ type: "TAB", value: "carta" });
  };

  const agregar = (plato) => {
    dispatch({ type: "ADD", id: plato.id });
    showToast(plato.nombre + " agregado");
    if (plato.cat === "Principales" && MARIDAJES[plato.id]) {
      const sugeridos = MARIDAJES[plato.id].map(platoPorId).filter((p) => p && esSeguro(p, s.prefs.alergias));
      if (sugeridos.length) setSheet({ plato, sugeridos });
    }
  };

  const agregarUpsell = (plato) => { dispatch({ type: "ADD", id: plato.id }); showToast(plato.nombre + " agregado"); setSheet(null); };

  const count = s.pedido.reduce((a, i) => a + i.qty, 0);

  return (
    <div className="app">
      <style>{CSS}</style>
      <div className="phone">
        {s.fase === "bienvenida" && <Bienvenida onStart={() => dispatch({ type: "FASE", value: "prefs" })} />}
        {s.fase === "prefs" && <Onboarding prefs={s.prefs} onDone={finOnboarding} />}
        {s.fase === "app" && (
          <>
            <main className="main">
              {s.tab === "carta" ? (
                <Carta prefs={s.prefs} onAdd={agregar} onEdit={() => dispatch({ type: "RESET" })} />
              ) : (
                <Pedido pedido={s.pedido} dispatch={dispatch} onVolver={() => dispatch({ type: "TAB", value: "carta" })} toast={showToast} />
              )}
            </main>

            <nav className="tabbar">
              <button className={"tab" + (s.tab === "carta" ? " tab-on" : "")} onClick={() => dispatch({ type: "TAB", value: "carta" })}>
                <UtensilsCrossed size={20} /><span>Carta</span>
              </button>
              <button className={"tab" + (s.tab === "pedido" ? " tab-on" : "")} onClick={() => dispatch({ type: "TAB", value: "pedido" })}>
                <span className="tab-ico-wrap"><ShoppingBag size={20} />{count > 0 && <span className="tab-badge">{count}</span>}</span>
                <span>Pedido</span>
              </button>
            </nav>
          </>
        )}

        {sheet && <UpsellSheet plato={sheet.plato} sugeridos={sheet.sugeridos} onAdd={agregarUpsell} onClose={() => setSheet(null)} />}
        {toast && <div className="toast"><Check size={15} /> {toast}</div>}
      </div>
    </div>
  );
}

/* ───────────────────────── Estilos ───────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Hanken+Grotesk:wght@400;500;600;700&display=swap');

:root{
  --paper:#f6f1e7; --paper2:#efe7d6; --card:#fffdf8;
  --ink:#2a2521; --soft:#7a6f60; --line:rgba(42,37,33,.10);
  --forest:#2f4a3c; --forest2:#3c5a49; --terra:#c2592f; --amber:#c8902f;
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
.app{min-height:100vh;background:radial-gradient(120% 80% at 50% -10%,#e7ddc9 0%,#d8ccb4 60%,#cdbfa3 100%);
  display:flex;justify-content:center;font-family:'Hanken Grotesk',sans-serif;color:var(--ink);padding:0;}
.phone{position:relative;width:100%;max-width:460px;min-height:100vh;background:var(--paper);
  display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(40,30,20,.25);}
@media(min-width:560px){.app{padding:28px 0;align-items:flex-start;} .phone{min-height:calc(100vh - 56px);border-radius:34px;}}

.main{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;}
.screen{padding:22px 18px 0;}
.bottom-pad{height:96px;}

/* Bienvenida */
.bienvenida{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  padding:48px 30px;background:
   radial-gradient(60% 40% at 50% 12%,rgba(47,74,60,.10),transparent),var(--paper);}
.qr-dot{width:54px;height:54px;border-radius:16px;background:var(--forest);position:relative;margin-bottom:28px;
  box-shadow:0 10px 24px rgba(47,74,60,.3);}
.qr-dot:before,.qr-dot:after{content:"";position:absolute;border:3px solid var(--paper);border-radius:5px;}
.qr-dot:before{width:16px;height:16px;top:9px;left:9px;} .qr-dot:after{width:11px;height:11px;bottom:10px;right:10px;background:var(--amber);border:none;}
.welcome-eyebrow{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--soft);}
.welcome-name{font-family:'Fraunces',serif;font-size:64px;line-height:.95;font-weight:600;color:var(--forest);margin:6px 0 4px;}
.welcome-baja{font-size:13.5px;color:var(--terra);font-weight:600;letter-spacing:.02em;margin-bottom:26px;}
.welcome-txt{font-size:15.5px;line-height:1.55;color:var(--soft);max-width:300px;margin-bottom:32px;}
.welcome-foot{margin-top:16px;font-size:12.5px;color:var(--soft);}

.cta{width:100%;background:var(--forest);color:#f6f1e7;border:none;border-radius:18px;padding:16px;
  font-family:inherit;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;
  cursor:pointer;transition:transform .15s,background .2s;box-shadow:0 8px 20px rgba(47,74,60,.28);}
.cta:active{transform:scale(.975);} .cta:hover{background:var(--forest2);}

/* Onboarding */
.ob{flex:1;display:flex;flex-direction:column;padding:22px 20px 24px;}
.ob-top{display:flex;align-items:center;gap:12px;margin-bottom:30px;}
.ob-back{background:none;border:none;color:var(--ink);cursor:pointer;display:flex;}
.bar{flex:1;height:6px;background:var(--paper2);border-radius:99px;overflow:hidden;}
.bar-fill{height:100%;background:var(--forest);border-radius:99px;transition:width .4s cubic-bezier(.4,0,.2,1);}
.ob-count{font-size:12.5px;color:var(--soft);font-weight:600;}
.ob-body{flex:1;animation:slideIn .35s cubic-bezier(.2,.7,.2,1);}
.ob-title{font-family:'Fraunces',serif;font-size:29px;line-height:1.12;font-weight:600;margin-bottom:8px;}
.ob-sub{font-size:14.5px;color:var(--soft);line-height:1.5;margin-bottom:24px;}
.grid-chips{display:flex;flex-wrap:wrap;gap:10px;}
.chip{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:11px 16px;font-family:inherit;
  font-size:14.5px;font-weight:600;color:var(--ink);cursor:pointer;transition:all .18s;}
.chip:active{transform:scale(.96);}
.chip-on{background:var(--forest);color:#f6f1e7;border-color:var(--forest);box-shadow:0 4px 12px rgba(47,74,60,.25);}
.hint{margin-top:18px;font-size:13px;color:var(--soft);font-style:italic;}
.opt-list{display:flex;flex-direction:column;gap:11px;}
.opt{display:flex;align-items:center;gap:14px;background:var(--card);border:1.5px solid var(--line);border-radius:17px;
  padding:17px 18px;font-family:inherit;font-size:16px;font-weight:600;color:var(--ink);cursor:pointer;transition:all .18s;}
.opt:active{transform:scale(.985);}
.opt-on{border-color:var(--forest);background:#f0f4ee;box-shadow:0 4px 14px rgba(47,74,60,.14);}
.opt-ico{width:42px;height:42px;border-radius:12px;background:var(--paper);display:flex;align-items:center;justify-content:center;color:var(--forest);}
.opt-on .opt-ico{background:var(--forest);color:#f6f1e7;}
.opt-check{margin-left:auto;color:var(--forest);}
.ob-cta{margin-top:18px;}

/* Carta */
.head{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:14px;}
.head-eyebrow{font-size:12px;letter-spacing:.13em;text-transform:uppercase;color:var(--soft);}
.head-name{font-family:'Fraunces',serif;font-size:32px;font-weight:600;line-height:1;color:var(--forest);margin-top:3px;}
.edit{background:none;border:1.5px solid var(--line);border-radius:11px;padding:8px 13px;font-family:inherit;
  font-size:13px;font-weight:600;color:var(--soft);cursor:pointer;transition:all .15s;}
.edit:active{transform:scale(.95);}
.resumen{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:16px;}
.rchip{font-size:12px;font-weight:600;color:var(--forest);background:#eaf0e7;border-radius:9px;padding:5px 10px;}

.ia-box{display:flex;align-items:center;gap:8px;background:var(--card);border:1.5px solid var(--line);border-radius:16px;
  padding:6px 6px 6px 14px;margin-bottom:8px;box-shadow:0 3px 10px rgba(40,30,20,.04);}
.ia-ico{color:var(--soft);flex-shrink:0;}
.ia-input{flex:1;border:none;background:none;font-family:inherit;font-size:14.5px;color:var(--ink);outline:none;padding:9px 0;}
.ia-input::placeholder{color:#aaa094;}
.ia-go{width:40px;height:40px;border-radius:12px;border:none;background:var(--terra);color:#fff;display:flex;align-items:center;
  justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .15s,opacity .2s;}
.ia-go:active{transform:scale(.92);} .ia-go:disabled{opacity:.5;}

.ia-load{margin:8px 0 4px;}
.ia-load-txt{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--terra);font-weight:600;margin-bottom:10px;}
.skel{height:74px;border-radius:18px;margin-bottom:10px;
  background:linear-gradient(100deg,#efe8d8 30%,#f7f1e4 50%,#efe8d8 70%);background-size:200% 100%;animation:shimmer 1.3s infinite;}
.ia-err{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fbeee6;border:1px solid #f0d6c4;
  border-radius:14px;padding:12px 14px;margin:8px 0;font-size:13.5px;color:#8a4a2a;}
.ia-err button{background:var(--terra);color:#fff;border:none;border-radius:9px;padding:7px 12px;font-family:inherit;font-weight:600;font-size:12.5px;cursor:pointer;flex-shrink:0;}

.bloque{margin-top:22px;}
.bloque-h{font-family:'Fraunces',serif;font-size:19px;font-weight:600;color:var(--ink);margin-bottom:13px;display:flex;align-items:center;gap:7px;}
.bloque-h svg{color:var(--terra);}

.card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;margin-bottom:12px;
  box-shadow:0 4px 14px rgba(40,30,20,.05);}
.motivo{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--terra);
  background:#fbf0e7;border-radius:10px;padding:7px 11px;margin-bottom:12px;line-height:1.35;}
.card-row{display:flex;gap:14px;}
.card-main{flex:1;min-width:0;}
.plato-nombre{font-family:'Fraunces',serif;font-size:18px;font-weight:600;line-height:1.2;margin-bottom:5px;}
.plato-desc{font-size:13.5px;color:var(--soft);line-height:1.45;margin-bottom:10px;}
.badges{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}
.kcal{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:var(--amber);background:#f9f0db;border-radius:8px;padding:4px 8px;}
.badge{font-size:11px;font-weight:700;border-radius:8px;padding:4px 8px;}
.badge-veg{color:var(--forest);background:#e7efe4;}
.badge-tacc{color:#7a5a1a;background:#f4ecd6;}
.aler{display:flex;align-items:center;gap:5px;font-size:11.5px;color:#a89a86;margin-top:9px;line-height:1.3;}
.card-side{display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between;}
.precio{font-family:'Fraunces',serif;font-size:16px;font-weight:600;color:var(--ink);white-space:nowrap;}
.add{width:40px;height:40px;border-radius:13px;border:none;background:var(--forest);color:#f6f1e7;display:flex;
  align-items:center;justify-content:center;cursor:pointer;transition:transform .14s,background .2s;box-shadow:0 4px 12px rgba(47,74,60,.25);}
.add:active{transform:scale(.88) rotate(90deg);} .add:hover{background:var(--forest2);}

.empty{display:flex;flex-direction:column;align-items:center;gap:14px;padding:48px 20px;text-align:center;color:var(--soft);}
.empty p{font-size:15px;}

/* Pedido */
.ped{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 14px;margin-bottom:10px;}
.ped-main{flex:1;min-width:0;}
.ped-nombre{font-family:'Fraunces',serif;font-size:15.5px;font-weight:600;line-height:1.2;}
.ped-meta{font-size:12px;color:var(--soft);margin-top:3px;}
.stepper{display:flex;align-items:center;gap:10px;background:var(--paper);border-radius:11px;padding:5px 9px;}
.stepper button{width:25px;height:25px;border-radius:8px;border:none;background:var(--card);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.08);}
.stepper button:active{transform:scale(.9);}
.stepper span{font-size:14px;font-weight:700;min-width:14px;text-align:center;}
.ped-del{background:none;border:none;color:#c0b4a3;cursor:pointer;display:flex;padding:4px;}
.ped-del:active{color:var(--terra);}
.total{margin-top:8px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px;box-shadow:0 4px 14px rgba(40,30,20,.05);}
.total-row{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--soft);margin-bottom:10px;}
.total-row b{color:var(--ink);font-weight:700;}
.total-big{font-size:16px;padding-top:12px;border-top:1px solid var(--line);margin-bottom:16px;}
.total-big b{font-family:'Fraunces',serif;font-size:24px;color:var(--forest);}

/* Tab bar */
.tabbar{position:sticky;bottom:0;display:flex;background:rgba(246,241,231,.92);backdrop-filter:blur(12px);
  border-top:1px solid var(--line);padding:9px 12px calc(9px + env(safe-area-inset-bottom));}
.tab{flex:1;background:none;border:none;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px;
  font-family:inherit;font-size:11px;font-weight:600;color:#a89a86;cursor:pointer;transition:color .2s;}
.tab-on{color:var(--forest);}
.tab-ico-wrap{position:relative;display:flex;}
.tab-badge{position:absolute;top:-6px;right:-9px;background:var(--terra);color:#fff;font-size:10px;font-weight:700;
  min-width:16px;height:16px;border-radius:99px;display:flex;align-items:center;justify-content:center;padding:0 4px;}

/* Upsell sheet */
.sheet-bg{position:absolute;inset:0;background:rgba(30,22,14,.4);display:flex;align-items:flex-end;z-index:20;animation:fade .25s;}
.sheet{width:100%;background:var(--paper);border-radius:26px 26px 0 0;padding:14px 20px calc(22px + env(safe-area-inset-bottom));
  animation:slideUp .32s cubic-bezier(.2,.8,.2,1);box-shadow:0 -10px 40px rgba(0,0,0,.2);}
.sheet-handle{width:38px;height:4px;background:#d6cab4;border-radius:99px;margin:0 auto 16px;}
.sheet-title{font-family:'Fraunces',serif;font-size:21px;font-weight:600;}
.sheet-sub{font-size:13.5px;color:var(--soft);margin:3px 0 16px;}
.sheet-list{display:flex;flex-direction:column;gap:9px;margin-bottom:14px;}
.sug{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:15px;padding:13px 15px;}
.sug-nombre{font-weight:600;font-size:14.5px;}
.sug-meta{font-size:12px;color:var(--soft);margin-top:2px;}
.sug-add{display:flex;align-items:center;gap:5px;background:var(--terra);color:#fff;border:none;border-radius:11px;
  padding:9px 13px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:transform .14s;flex-shrink:0;}
.sug-add:active{transform:scale(.93);}
.sheet-skip{width:100%;background:none;border:none;color:var(--soft);font-family:inherit;font-size:14px;font-weight:600;padding:6px;cursor:pointer;}

/* Toast */
.toast{position:absolute;bottom:86px;left:50%;transform:translateX(-50%);background:var(--ink);color:#f6f1e7;
  display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;padding:11px 18px;border-radius:14px;
  z-index:30;animation:toastIn .3s cubic-bezier(.2,.8,.2,1);box-shadow:0 8px 24px rgba(0,0,0,.25);white-space:nowrap;}
.toast svg{color:#9cc89b;}

.pop{animation:popIn .4s cubic-bezier(.2,.8,.2,1) both;}
@keyframes popIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}
@keyframes slideIn{from{opacity:0;transform:translateX(16px);}to{opacity:1;transform:none;}}
@keyframes slideUp{from{transform:translateY(100%);}to{transform:none;}}
@keyframes fade{from{opacity:0;}to{opacity:1;}}
@keyframes toastIn{from{opacity:0;transform:translate(-50%,12px);}to{opacity:1;transform:translate(-50%,0);}}
@keyframes shimmer{from{background-position:200% 0;}to{background-position:-200% 0;}}
`;
