import { Driver, Team } from "../types/index.js";

export class DataRepository {
  private teams: Team[] = [
    { id: 1, name: "Aston Martin Aramco F1 Team" },
    { id: 2, name: "Audi F1 Team" },
    { id: 3, name: "BWT Alpine F1 Team" },
    { id: 4, name: "Cadillac Formula 1 Team" },
    { id: 5, name: "McLaren F1 Team" },
    { id: 6, name: "Mercedes-AMG Petronas F1 Team" },
    { id: 7, name: "Oracle Red Bull Racing" },
    { id: 8, name: "Scuderia Ferrari HP" },
    { id: 9, name: "Visa Cash App RB F1 Team" },
    { id: 10, name: "Williams Racing" },
    { id: 11, name: "Haas F1 Team" },
  ];

  private drivers: Driver[] = [
    { id: 1, name: "Gabriel Bortoleto", teamId: 2 },
    { id: 2, name: "Nico Hulkenberg", teamId: 2 },
    { id: 3, name: "Sergio Pérez", teamId: 4 },
    { id: 4, name: "Valtteri Bottas", teamId: 4 },
    { id: 5, name: "Charles Leclerc", teamId: 8 },
    { id: 6, name: "Lewis Hamilton", teamId: 8 },
    { id: 7, name: "Esteban Ocon", teamId: 11 },
    { id: 8, name: "Oliver Bearman", teamId: 11 },
    { id: 9, name: "Lando Norris", teamId: 5 },
    { id: 10, name: "Oscar Piastri", teamId: 5 },
    { id: 11, name: "George Russell", teamId: 6 },
    { id: 12, name: "Kimi Antonelli", teamId: 6 },
    { id: 13, name: "Max Verstappen", teamId: 7 },
    { id: 14, name: "Isack Hadjar", teamId: 7 },
    { id: 15, name: "Fernando Alonso", teamId: 1 },
    { id: 16, name: "Lance Stroll", teamId: 1 },
    { id: 17, name: "Pierre Gasly", teamId: 3 },
    { id: 18, name: "Franco Colapinto", teamId: 3 },
    { id: 19, name: "Carlos Sainz Jr.", teamId: 10 },
    { id: 20, name: "Alexander Albon", teamId: 10 },
  ];

  getAllTeams(): Team[] {
    return this.teams;
  }

  getAllDrivers(): Driver[] {
    return this.drivers;
  }

  getTeamById(id: number): Team | undefined {
    return this.teams.find((t) => t.id === id);
  }

  getDriversByTeamId(teamId: number): Driver[] {
    return this.drivers.filter((d) => d.teamId === teamId);
  }

  searchDriverByName(name: string): Driver | undefined {
    const searchTerm = name.toLowerCase();
    return this.drivers.find((d) =>
      d.name.toLowerCase().includes(searchTerm),
    );
  }
}
