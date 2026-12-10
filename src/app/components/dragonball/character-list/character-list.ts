import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.html'
})
export class CharacterListComponent {
  //la info va a venir del mundo exterior por el input y tiene que ser obligatoria por el required
characters = input.required<Character[]>();
listName = input.required<string>();
}
