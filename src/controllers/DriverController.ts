import { FastifyReply, FastifyRequest } from "fastify";
import { DriverService } from "../services/DriverService.js";
import { DriverParams } from "../types/index.js";

export class DriverController {
  constructor(private driverService: DriverService) {}

  async getAllDrivers(request: FastifyRequest, reply: FastifyReply) {
    try {
      const drivers = this.driverService.getAllDrivers();
      return reply.code(200).send(drivers);
    } catch (error) {
      return reply.code(500).send({ error: "Failed to fetch drivers" });
    }
  }

  async searchDriver(
    request: FastifyRequest<{ Params: DriverParams }>,
    reply: FastifyReply,
  ) {
    try {
      const driverName = decodeURIComponent(request.params.name);
      const driver = this.driverService.searchDriverByName(driverName);
      return reply.code(200).send(driver);
    } catch (error) {
      return reply.code(404).send({ error: "Driver not found" });
    }
  }
}
