import { createContext, useContext, useState } from 'react'
import type { FC, ReactNode } from 'react'
import type { Usuario, Voto, Categoria } from '../types'

interface VotingContextValue {
  usuario?: Usuario
  login: (u: Usuario) => void
  logout: () => void
  selections: Partial<Record<Categoria, string>>
  selectCandidate: (categoria: Categoria, candidatoId: string) => void
  confirmVote: () => Voto
  reset: () => void
}

const VotingContext = createContext<VotingContextValue | undefined>(undefined)

export const VotingProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | undefined>(undefined)
  const [selections, setSelections] = useState<Partial<Record<Categoria, string>>>({})

  const login = (u: Usuario) => setUsuario(u)
  const logout = () => {
    setUsuario(undefined)
    setSelections({})
  }
  const selectCandidate = (categoria: Categoria, candidatoId: string) => {
    setSelections(prev => ({ ...prev, [categoria]: candidatoId }))
  }
  const confirmVote = (): Voto => {
    const voto: Voto = {
      usuarioHash: usuario ? `anon-${btoa(usuario.dni).slice(0,8)}` : undefined,
      elecciones: selections,
      timestamp: new Date().toISOString(),
    }
    // for prototype we just reset after confirming
    setSelections({})
    setUsuario(undefined)
    return voto
  }
  const reset = () => {
    setSelections({})
  }

  return (
    <VotingContext.Provider value={{ usuario, login, logout, selections, selectCandidate, confirmVote, reset }}>
      {children}
    </VotingContext.Provider>
  )
}

export const useVoting = () => {
  const ctx = useContext(VotingContext)
  if (!ctx) throw new Error('useVoting must be used within VotingProvider')
  return ctx
}
