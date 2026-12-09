const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/taches'

async function requete(url, options) {
  const reponse = await fetch(url, options)
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status}`)
  }
  return reponse.status === 204 ? null : reponse.json()
}

export const lister = () => requete(BASE)

export const creer = (titre) =>
  requete(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titre }),
  })

export const modifier = (tache) =>
  requete(`${BASE}/${tache.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tache),
  })

export const supprimer = (id) => requete(`${BASE}/${id}`, { method: 'DELETE' })
