import { useEffect, useState } from 'react'
import * as api from './api.js'

export default function App() {
  const [taches, setTaches] = useState([])
  const [titre, setTitre] = useState('')
  const [erreur, setErreur] = useState('')

  async function charger() {
    try {
      setTaches(await api.lister())
      setErreur('')
    } catch {
      setErreur("Impossible de joindre l'API.")
    }
  }

  useEffect(() => {
    charger()
  }, [])

  async function ajouter(e) {
    e.preventDefault()
    if (!titre.trim()) return
    try {
      await api.creer(titre.trim())
      setTitre('')
      await charger()
    } catch {
      setErreur("La tâche n'a pas pu être ajoutée.")
    }
  }

  async function basculer(tache) {
    await api.modifier({ ...tache, terminee: !tache.terminee })
    await charger()
  }

  async function retirer(id) {
    await api.supprimer(id)
    await charger()
  }

  return (
    <main className="app">
      <h1>Mes tâches</h1>
      <form onSubmit={ajouter}>
        <input
          aria-label="Nouvelle tâche"
          placeholder="Nouvelle tâche"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>
      {erreur && <p role="alert">{erreur}</p>}
      <ul>
        {taches.map((t) => (
          <li key={t.id} className={t.terminee ? 'fait' : ''}>
            <label>
              <input type="checkbox" checked={t.terminee} onChange={() => basculer(t)} />
              {t.titre}
            </label>
            <button onClick={() => retirer(t.id)} aria-label={`Supprimer ${t.titre}`}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
