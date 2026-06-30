// =========================================================================
// MAIN 
// =========================================================================
import { MatchRoom } from "./singleton.ts";
import { TankSelector, AssassinSelector, SupportSelector, ControlSelector } from "./factory.ts";
import { AggressiveTeamBuilder, DefensiveTeamBuilder, TeamManager } from "./builder.ts";
import { BrawlAdapter } from "./adapter.ts";

function main() {
    console.log("=== INICIANDO SIMULADOR BRAWL STARS ===");

    // Singleton
    const room = MatchRoom.getInstance();
    room.configureMatch("Atrapagemas", "Mina Rocosa");

    // Factory Method
    let selector;
    const choice = prompt("Selecciona tu estilo de Brawler (1 - Tanque / 2 - Asesino / 3 - Apoyo / 4 - Control):");

    if (choice === "1") {
        selector = new TankSelector();
    } else if (choice === "2") {
        selector = new AssassinSelector();
    } else if (choice === "3") {
        selector = new SupportSelector();
    } else if (choice === "4") {
        selector = new ControlSelector();
    } else {
        console.log("Opcion no valida, se asigna Tanque por defecto.");
        selector = new TankSelector();
    }
    
    console.log("[Sistema] Spawneando brawler seleccionado...");
    selector.selectBrawler();

    //  Builder
    const aggBuilder = new AggressiveTeamBuilder();
    const defBuilder = new DefensiveTeamBuilder();
    const manager = new TeamManager(aggBuilder);

    console.log("=== Creando Composicion Ofensiva ===");
    const team1 = manager.buildMetaComposition("Atraco");
    team1.displayTeamInfo();

    manager.changeBuilder(defBuilder);
    console.log("=== Creando Composicion Defensiva ===");
    const team2 = manager.buildBasicComposition("Balon Brawl");
    team2.displayTeamInfo();

    //  Adapter
    const statsAdapter = new BrawlAdapter();
    statsAdapter.getPlayerStats("#ANGEL123");
    statsAdapter.checkConnection();

    room.startMatch();
    room.finishMatch();
}

main();