// The player profile for the start page. Saved in the browser only (no accounts: TSA rule).
// Credits (the trophies number) come from practice: each quiz question and each lab pays once, tracked in `awarded`.
import { MODELS, unlockedModels } from './game'
import { createPersisted } from './lib/persisted'

export const AVATARS = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6']
export const NICKNAME_RE = /^[A-Za-z0-9_]{2,16}$/

const DEFAULTS = { nickname: null, avatar: 'a1', favoriteModel: 'scribe', trophies: 0, awarded: [] }

const store = createPersisted('tsa-webmaster:profile', DEFAULTS, (raw) => {
  if (typeof raw !== 'object' || raw === null) return null
  const p = raw
  const trophies = typeof p.trophies === 'number' && p.trophies >= 0 ? Math.floor(p.trophies) : 0
  const favorite = unlockedModels(trophies).some((m) => m.id === p.favoriteModel)
  return {
    nickname: typeof p.nickname === 'string' && NICKNAME_RE.test(p.nickname) ? p.nickname : null,
    avatar: AVATARS.includes(p.avatar) ? p.avatar : DEFAULTS.avatar,
    favoriteModel: favorite ? p.favoriteModel : DEFAULTS.favoriteModel,
    trophies,
    awarded: Array.isArray(p.awarded) ? p.awarded.filter((k) => typeof k === 'string') : [],
  }
})

export const useProfile = store.use

export function saveIdentity(nickname, avatar) {
  if (NICKNAME_RE.test(nickname) && AVATARS.includes(avatar)) store.set({ ...store.get(), nickname, avatar })
}

export function setFavorite(id) {
  const p = store.get()
  if (MODELS.some((m) => m.id === id) && unlockedModels(p.trophies).some((m) => m.id === id)) {
    store.set({ ...p, favoriteModel: id })
  }
}

// Pays `amount` credits the first time `key` is earned. Returns true only when credits were added.
export function awardOnce(key, amount) {
  const p = store.get()
  if (p.awarded.includes(key)) return false
  store.set({ ...p, trophies: p.trophies + amount, awarded: [...p.awarded, key] })
  return true
}

// Used by the privacy page: erases the saved profile (nickname, avatar, credits) from this device.
export function resetProfile() {
  store.set(DEFAULTS)
}
