import { FastifyReply, FastifyRequest } from "fastify";
import { TeamService } from "../services/TeamService.js";
import { TeamParams } from "../types/index.js";

export class TeamController {
  constructor(private teamService: TeamService) {}

  async getAllTeams(request: FastifyRequest, reply: FastifyReply) {
    try {
      const teams = this.teamService.getAllTeams();
      return reply.code(200).send(teams);
    } catch (error) {
      return reply.code(500).send({ error: "Failed to fetch teams" });
    }
  }

  async getTeamDrivers(
    request: FastifyRequest<{ Params: TeamParams }>,
    reply: FastifyReply,
  ) {
    try {
      const teamId = parseInt(request.params.id, 10);
      const drivers = this.teamService.getTeamDrivers(teamId);
      return reply.code(200).send(drivers);
    } catch (error) {
      return reply
        .code(404)
        .send({ error: "Team not found or no drivers for this team" });
    }
  }
}
