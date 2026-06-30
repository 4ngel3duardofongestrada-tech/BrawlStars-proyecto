// =========================================================================
// ADAPTER
// =========================================================================
class ExternalBrawlStatsAPI {
    public fetchPlayerRank(tag: string): string {
        return `Player [${tag}] - Rank: Masters, WinRate: 68%`;
    }

    public fetchServerPing(): number {
        return 45;
    }
}

interface IBrawlAdapter {
    getPlayerStats(playerTag: string): void;
    checkConnection(): void;
}

export class BrawlAdapter implements IBrawlAdapter {
    private externalAPI = new ExternalBrawlStatsAPI();

    getPlayerStats(playerTag: string): void {
        const data = this.externalAPI.fetchPlayerRank(playerTag);
        console.log(`[Adapter] Datos sincronizados: ${data}`);
    }

    checkConnection(): void {
        const ping = this.externalAPI.fetchServerPing();
        console.log(`[Adapter] Latencia de red adaptada: ${ping}ms`);
    }
}