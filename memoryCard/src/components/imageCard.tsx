import type { CharacterType } from '@/types/characters';

interface ImageCardPros {
  character: CharacterType;
  clickHandler: (character: CharacterType) => void;
}

export const ImageCard: React.FC<ImageCardPros> = ({
  character,
  clickHandler,
}) => {
  return (
    <li className="my-8 break-inside-avoid-column">
      <h4> {character.name}</h4>
      <img
        className="aspect-square h-full max-h-50 object-cover"
        src={character.image}
        alt={character.name}
        onClick={() => clickHandler(character)}
      />
    </li>
  );
};
