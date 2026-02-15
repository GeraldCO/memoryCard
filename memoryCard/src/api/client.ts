import axios from 'axios';
import type { CharacterType } from '@/types/characters';

export async function charactersList() {
  const characters: CharacterType[] = [];
  for (let index = 0; index < 10; index++) {
    const randomId = Math.floor(Math.random() * 826);
    const character = await fetchCharacter(randomId);
    characters.push(character);
  }
  return characters;
}

async function fetchCharacter(id: number) {
  const response = await axios.get<CharacterType>(
    `https://rickandmortyapi.com/api/character/${id}`,
  );

  const { id: charId, name, image } = response.data;

  return { id: charId, name, image, wasClicked: false };
}
