import { DataRepository } from "../repositories/DataRepository.js";
import { DriverDto, TeamDto } from "../dtos/index.js";

export class TeamService {
  constructor(private repository: DataRepository) {}

  getAllTeams(): TeamDto[] {
    const teams = this.repository.getAllTeams();
    return teams.map((t) => new TeamDto(t.id, t.name));
  }

  getTeamDrivers(teamId: number): DriverDto[] {
    const team = this.repository.getTeamById(teamId);
    if (!team) {
      throw new Error(`Team with id ${teamId} not found`);
    }

    const drivers = this.repository.getDriversByTeamId(teamId);
    return drivers.map((d) => new DriverDto(d.id, d.name, d.teamId, team.name));
  }
}
