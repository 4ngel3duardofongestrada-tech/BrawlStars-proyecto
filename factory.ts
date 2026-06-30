// =========================================================================
// FACTORY METHOD
// =========================================================================
export interface Brawler {
    attack(): void;
    getSuperAbility(): void;
}

export class TankBrawler implements Brawler {
    attack(): void {
        console.log("Ataque cuerpo a cuerpo de corto alcance e impacto fuerte.");
    }

    getSuperAbility(): void {
        console.log("Super: Salto pesado que destruye muros y ralentiza enemigos.");
    }
}

export class AssassinBrawler implements Brawler {
    attack(): void {
        console.log("Ataque de dagas rápidas con recarga acelerada.");
    }

    getSuperAbility(): void {
        console.log("Super: Desplazamiento veloz con camuflaje de invisibilidad.");
    }
}

export class SupportBrawler implements Brawler {
    attack(): void {
        console.log("Ataque de rafaga de mediano alcance que cura a aliados cercanos.");
    }

    getSuperAbility(): void {
        console.log("Super: Desplazamiento de una torreta que aumenta el daño de todo el equipo.");
    }
}

export class ControlBrawler implements Brawler {
    attack(): void {
        console.log("Ataque de area que deja una zona de veneno/fuego en el suelo.");
    }

    getSuperAbility(): void {
        console.log("Super: Tormenta de arena que esconde a los aliados y ralentiza enemigos.");
    }
}

export abstract class BrawlerSelector {
    abstract createBrawler(): Brawler;

    selectBrawler(): Brawler {
        const brawler = this.createBrawler();
        brawler.attack();
        return brawler;
    }
}

export class TankSelector extends BrawlerSelector {
    override createBrawler(): Brawler {
        return new TankBrawler();
    }
}

export class AssassinSelector extends BrawlerSelector {
    override createBrawler(): Brawler {
        return new AssassinBrawler();
    }
}

export class SupportSelector extends BrawlerSelector {
    override createBrawler(): Brawler {
        return new SupportBrawler();
    }
}

export class ControlSelector extends BrawlerSelector {
    override createBrawler(): Brawler {
        return new ControlBrawler();
    }
}