import type { CharacterType } from '@/types/characters';

export default class CharacterModel implements CharacterType {
  id;
  name;
  image;
  wasClicked;

  constructor(id: number, name: string, image: string) {
    this.id = id;
    this.name = name;
    this.image = image;
    this.wasClicked = false;
  }
}
