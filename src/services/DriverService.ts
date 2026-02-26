import { DataRepository } from "../repositories/DataRepository.js";
import { DriverDto } from "../dtos/index.js";

export class DriverService {
  constructor(private repository: DataRepository) {}

  getAllDrivers(): DriverDto[] {
    const drivers = this.repository.getAllDrivers();
    const teams = this.repository.getAllTeams();

    return drivers.map((d) => {
      const team = teams.find((t) => t.id === d.teamId);
      return new DriverDto(d.id, d.name, d.teamId, team?.name);
    });
  }

  searchDriverByName(name: string): DriverDto {
    const driver = this.repository.searchDriverByName(name);
    if (!driver) {
      throw new Error(`Driver "${name}" not found`);
    }

    const team = this.repository.getTeamById(driver.teamId);
    return new DriverDto(driver.id, driver.name, driver.teamId, team?.name);
  }
}
