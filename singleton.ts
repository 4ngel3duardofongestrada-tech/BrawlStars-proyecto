// =========================================================================
// SINGLETON
// =========================================================================
export class MatchRoom {
    private static instance: MatchRoom;
    
    private gameMode: string;
    private mapName: string;
    private isMatchStarted: boolean;

    private constructor() {
        this.gameMode = "No definido";
        this.mapName = "No definido";
        this.isMatchStarted = false;
    }

    public static getInstance(): MatchRoom {
        if (!MatchRoom.instance) {
            MatchRoom.instance = new MatchRoom();
            console.log("[Sistema] Sala de partida unica creada.");
        }
        return MatchRoom.instance;
    }

    public configureMatch(mode: string, map: string): void {
        if (this.isMatchStarted) {
            console.log("[Sala] No se puede cambiar la configuracion en partida.");
            return;
        }
        this.gameMode = mode;
        this.mapName = map;
        console.log(`[Sala] Modo: ${this.gameMode}, Mapa: ${this.mapName}`);
    }

    public startMatch(): void {
        if (this.isMatchStarted) {
            console.log("[Sala] La partida ya inicio.");
            return;
        }
        this.isMatchStarted = true;
        console.log(`[Partida] Batalla iniciada en ${this.mapName}.`);
    }

    public finishMatch(): void {
        if (!this.isMatchStarted) {
            console.log("[Sala] No hay partida en curso.");
            return;
        }
        this.isMatchStarted = false;
        console.log("[Partida] Fin de la batalla.");
    }
}