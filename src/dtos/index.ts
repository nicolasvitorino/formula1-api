export class TeamDto {
  constructor(
    public id: number,
    public name: string,
  ) {}
}

export class DriverDto {
  constructor(
    public id: number,
    public name: string,
    public teamId: number,
    public team?: string,
  ) {}
}
