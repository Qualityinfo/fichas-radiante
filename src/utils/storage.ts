import { Character } from '../types/rpg';
import { PREBUILT_CHARACTERS } from '../data/prebuiltCharacters';

const STORAGE_KEY = 'fichas_hallownest_characters_v1';
const ACTIVE_CHAR_KEY = 'fichas_hallownest_active_id';

const LEGACY_AVATAR_MAP: Record<string, string> = {
  '/src/assets/images/hk_character_knight_portrait_1790186562760.jpg': '/images/kaelen-portrait.jpg',
  '/src/assets/images/hk_character_weaver_portrait_1790186571874.jpg': '/images/vesper-portrait.jpg',
  '/src/assets/images/hk_character_shaman_portrait_1790186581900.jpg': '/images/noxus-portrait.jpg',
};

function migrateAvatarUrls(characters: Character[]): { list: Character[]; changed: boolean } {
  let changed = false;
  const list = characters.map((char) => {
    if (char.avatarUrl && LEGACY_AVATAR_MAP[char.avatarUrl]) {
      changed = true;
      return { ...char, avatarUrl: LEGACY_AVATAR_MAP[char.avatarUrl] };
    }
    return char;
  });
  return { list, changed };
}

export function getStoredCharacters(): Character[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Carregar pré-construídos por padrão
      saveStoredCharacters(PREBUILT_CHARACTERS);
      return PREBUILT_CHARACTERS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      saveStoredCharacters(PREBUILT_CHARACTERS);
      return PREBUILT_CHARACTERS;
    }
    const { list, changed } = migrateAvatarUrls(parsed);
    if (changed) {
      saveStoredCharacters(list);
    }
    return list;
  } catch {
    return PREBUILT_CHARACTERS;
  }
}

export function saveStoredCharacters(characters: Character[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
  } catch (err) {
    console.error('Erro ao salvar fichas no localStorage', err);
  }
}

export function saveCharacter(character: Character): Character[] {
  const characters = getStoredCharacters();
  const index = characters.findIndex((c) => c.id === character.id);
  let updated: Character[];
  const timestamp = Date.now();
  const toSave = { ...character, atualizadoEm: timestamp };

  if (index >= 0) {
    updated = [...characters];
    updated[index] = toSave;
  } else {
    updated = [toSave, ...characters];
  }

  saveStoredCharacters(updated);
  return updated;
}

export function deleteCharacter(id: string): Character[] {
  const characters = getStoredCharacters();
  const filtered = characters.filter((c) => c.id !== id);
  saveStoredCharacters(filtered);
  return filtered;
}

export function duplicateCharacter(id: string): Character | null {
  const characters = getStoredCharacters();
  const target = characters.find((c) => c.id === id);
  if (!target) return null;

  const copy: Character = {
    ...target,
    id: `char-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    nome: `${target.nome} (Cópia)`,
    criadoEm: Date.now(),
    atualizadoEm: Date.now(),
  };

  const updated = [copy, ...characters];
  saveStoredCharacters(updated);
  return copy;
}

export function getActiveCharacterId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_CHAR_KEY);
  } catch {
    return null;
  }
}

export function setActiveCharacterId(id: string) {
  try {
    localStorage.setItem(ACTIVE_CHAR_KEY, id);
  } catch {
    // ignore
  }
}

export function exportCharacterAsJson(character: Character) {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(character, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `${character.nome.toLowerCase().replace(/[^a-z0-9]/g, '_')}_ficha.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
