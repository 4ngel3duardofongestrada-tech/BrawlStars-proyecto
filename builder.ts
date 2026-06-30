// =========================================================================
// BUILDER
// =========================================================================
export class BrawlTeam {
    public mode: string = "not defined";
    public brawler1: string = "not defined";
    public brawler2: string = "not defined";
    public brawler3: string = "not defined";
    public strategy?: string;

    displayTeamInfo(): void {
        console.log(`Configuracion de Equipo:
        Modo: ${this.mode}
        Brawler 1: ${this.brawler1}
        Brawler 2: ${this.brawler2}
        Brawler 3: ${this.brawler3}
        Estrategia: ${this.strategy ?? "Standard"}
        `);
    }
}

export interface TeamBuilder {
    reset(): TeamBuilder;
    setMode(mode: string): TeamBuilder;
    setBrawler1(name: string): TeamBuilder;
    setBrawler2(name: string): TeamBuilder;
    setBrawler3(name: string): TeamBuilder;
    setStrategy(strategy: string): TeamBuilder;
    build(): BrawlTeam;
}

export class AggressiveTeamBuilder implements TeamBuilder {
    private team: BrawlTeam;

    constructor() {
        this.team = new BrawlTeam();
    }

    reset(): AggressiveTeamBuilder {
        this.team = new BrawlTeam();
        return this;
    }

    setMode(mode: string): AggressiveTeamBuilder {
        this.team.mode = mode;
        return this;
    }

    setBrawler1(name: string): AggressiveTeamBuilder {
        this.team.brawler1 = `${name} (Asesino)`;
        return this;
    }

    setBrawler2(name: string): AggressiveTeamBuilder {
        this.team.brawler2 = `${name} (Agresivo)`;
        return this;
    }

    setBrawler3(name: string): AggressiveTeamBuilder {
        this.team.brawler3 = `${name} (Presion)`;
        return this;
    }

    setStrategy(strategy: string): AggressiveTeamBuilder {
        this.team.strategy = `${strategy} - Ataque Total`;
        return this;
    }

    build(): BrawlTeam {
        if (!this.team.strategy) {
            this.team.strategy = "Presion constante en zona enemiga";
        }
        const result = this.team;
        this.reset();
        return result;
    }
}

export class DefensiveTeamBuilder implements TeamBuilder {
    private team: BrawlTeam;

    constructor() {
        this.team = new BrawlTeam();
    }

    reset(): DefensiveTeamBuilder {
        this.team = new BrawlTeam();
        return this;
    }

    setMode(mode: string): DefensiveTeamBuilder {
        this.team.mode = mode;
        return this;
    }

    setBrawler1(name: string): DefensiveTeamBuilder {
        this.team.brawler1 = `${name} (Tanque)`;
        return this;
    }

    setBrawler2(name: string): DefensiveTeamBuilder {
        this.team.brawler2 = `${name} (Soporte)`;
        return this;
    }

    setBrawler3(name: string): DefensiveTeamBuilder {
        this.team.brawler3 = `${name} (Control)`;
        return this;
    }

    setStrategy(strategy: string): DefensiveTeamBuilder {
        this.team.strategy = `${strategy} - Control de Zona`;
        return this;
    }

    build(): BrawlTeam {
        if (!this.team.strategy) {
            this.team.strategy = "Mantener control y asegurar gemas";
        }
        const result = this.team;
        this.reset();
        return result;
    }
}

export class TeamManager {
    private builder: TeamBuilder;

    constructor(builder: TeamBuilder) {
        this.builder = builder;
    }

    changeBuilder(builder: TeamBuilder): void {
        this.builder = builder;
    }

    buildBasicComposition(mode: string): BrawlTeam {
        return this.builder
            .reset()
            .setMode(mode)
            .setBrawler1("Shelly")
            .setBrawler2("Colt")
            .setBrawler3("El Primo")
            .build();
    }

    buildMetaComposition(mode: string): BrawlTeam {
        return this.builder
            .reset()
            .setMode(mode)
            .setBrawler1("Edgar")
            .setBrawler2("Mortis")
            .setBrawler3("Crow")
            .setStrategy("Meta Competitivo")
            .build();
    }
}