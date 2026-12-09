import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('affiche les tâches renvoyées par l\'API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => [{ id: 1, titre: 'Écrire le README', terminee: false }],
      }),
    )
    render(<App />)
    expect(await screen.findByText('Écrire le README')).toBeInTheDocument()
  })

  it('affiche une erreur si l\'API est injoignable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('réseau')))
    render(<App />)
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent("Impossible de joindre l'API."),
    )
  })
})
