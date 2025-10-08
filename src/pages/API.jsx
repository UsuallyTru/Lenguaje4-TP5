import { useEffect, useState } from "react";

const FIELDS = "name,capital,region,flags,population,languages,currencies";

export default function APIPage() {
  const [q, setQ] = useState("arg");        // búsqueda inicial
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => { fetchCountries(q); }, []); // carga inicial

  async function fetchCountries(query) {
    if (!query?.trim()) return;
    try {
      setLoading(true);
      setErr("");
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fields=${FIELDS}`
      );
      if (!res.ok) throw new Error("No se encontraron resultados");
      const json = await res.json();
      setData(json.slice(0, 12)); // limitamos a 12 cards
    } catch (e) {
      setData([]);
      setErr(e.message || "Error cargando datos");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    fetchCountries(q);
  }

  const fmtLangs = (langs) =>
    langs ? Object.values(langs).slice(0, 3).join(", ") : "—";

  const fmtCurr = (curr) =>
    curr ? Object.values(curr).map(c => c.name).slice(0, 2).join(", ") : "—";

  return (
    <section className="card shell">
      <h1>API</h1>
      <p style={{color:"var(--muted)"}}>
        Buscá países y mirá su información usando la API pública de REST Countries.
      </p>

      <form className="search" onSubmit={onSubmit}>
        <input
          value={q}
          onChange={(e)=>setQ(e.target.value)}
          placeholder="Ej: Argentina, Spain, ar, spa…"
          aria-label="Buscar país"
        />
        <button className="btn" type="submit">Buscar</button>
      </form>

      {loading && <p style={{marginTop:8}}>Cargando…</p>}
      {err && <p className="error" role="alert">{err}</p>}

      <div className="result-grid">
        {data.map((c) => (
          <article key={c.name.common} className="country-card">
            <div className="flag">
              <img src={c.flags?.png || c.flags?.svg} alt={`Bandera de ${c.name.common}`} loading="lazy" />
            </div>
            <div className="country-body">
              <h3 className="country-title">{c.name.common}</h3>
              <p className="country-meta">Región: {c.region || "—"}</p>
              <p className="country-meta">Capital: {c.capital?.[0] || "—"}</p>
              <p className="country-meta">Población: {c.population?.toLocaleString("es-AR")}</p>
              <div className="tags">
                <span className="tag">Idiomas: {fmtLangs(c.languages)}</span>
                <span className="tag">Monedas: {fmtCurr(c.currencies)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}