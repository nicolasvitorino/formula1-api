export interface Team {
  id: number;
  name: string;
}

export interface Driver {
  id: number;
  name: string;
  teamId: number;
}

export interface TeamParams {
  id: string;
}

export interface DriverParams {
  name: string;
}
