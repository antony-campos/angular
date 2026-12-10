import { Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'app-dragonball-character-add',
  templateUrl: './dragonball-character-add.html',
})
export class DragonballCharacterAdd {
    name = signal('');
    power = signal(0);

    //evento a disparar para enviar un nuevo personaje al componente padre
    newCharacter = output<Character>();

addCharacter(){
        if(!this.name() || !this.power() || this.power() <= 0){
            return;
        }

        const newCharacter: Character = {
            id: Math.floor(Math.random() * 1000), // Generate a random ID for the new character
            name: this.name(),
            power: this.power()
        };

        this.newCharacter.emit(newCharacter);
        this.resetFields();  
    }

    resetFields(){
        this.name.set('');
        this.power.set(0);
    }
}
