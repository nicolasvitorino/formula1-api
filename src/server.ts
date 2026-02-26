import fastify from "fastify";
import { DataRepository } from "./repositories/DataRepository.js";
import { TeamService } from "./services/TeamService.js";
import { DriverService } from "./services/DriverService.js";
import { TeamController } from "./controllers/TeamController.js";
import { DriverController } from "./controllers/DriverController.js";

const server = fastify({ logger: true });

// Initialize repositories
const dataRepository = new DataRepository();

// Initialize services
const teamService = new TeamService(dataRepository);
const driverService = new DriverService(dataRepository);

// Initialize controllers
const teamController = new TeamController(teamService);
const driverController = new DriverController(driverService);

// Register routes
server.get("/teams", (request, reply) =>
  teamController.getAllTeams(request, reply),
);

server.get("/drivers", (request, reply) =>
  driverController.getAllDrivers(request, reply),
);

server.get<{ Params: { id: string } }>("/teams/:id/drivers", (request, reply) =>
  teamController.getTeamDrivers(request, reply),
);

server.get<{ Params: { name: string } }>(
  "/drivers/search/:name",
  (request, reply) => driverController.searchDriver(request, reply),
);

const start = async () => {
  try {
    await server.listen({ port: 3000 });
    console.log("Server is running on http://localhost:3000");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
