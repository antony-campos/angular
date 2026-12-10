import { Component, signal } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list';
import { DragonballCharacterAdd } from '../../components/dragonball/character-add/dragonball-character-add';
interface Character {
    id: number;
    name: string;
    power: number;
}

@Component({
  selector: 'dragonball-super',
  templateUrl: './dragonball-super.html',
  imports: [CharacterListComponent, DragonballCharacterAdd]

})
export class DragonballSuper {
    name = signal('');
    power = signal(0);

    characters = signal<Character[]>([
        {id: 1, name: 'Goku', power: 9001},
        {id: 2, name: 'Vegeta', power: 8000},
    ]);

    // ahora el metodo addCharacter recibe un objeto de tipo Character que es emitido desde el componente hijo DragonballCharacterAdd
    addCharacter(newCharacter: Character){
        this.characters.update(list => [...list, newCharacter]);
    }

    resetFields(){
        this.name.set('');
        this.power.set(0);
    }

}
    