export type UserMode = 'guest' | 'player' | 'coach' | 'venue' | 'organization';

export interface Capability {
  viewHome: boolean;
  joinMatch: boolean;
  createMatch: boolean;
  viewStats: boolean;
  editProfile: boolean;
  createTeam: boolean;
}

export const GUEST_CAPABILITIES: Capability = {
  viewHome: true,
  joinMatch: false,
  createMatch: false,
  viewStats: false,
  editProfile: false,
  createTeam: false,
};

export const PLAYER_CAPABILITIES: Capability = {
  viewHome: true,
  joinMatch: true,
  createMatch: true,
  viewStats: true,
  editProfile: true,
  createTeam: true,
};

export const COACH_CAPABILITIES: Capability = {
  viewHome: true,
  joinMatch: true,
  createMatch: true,
  viewStats: true,
  editProfile: true,
  createTeam: true,
};

export const VENUE_CAPABILITIES: Capability = {
  viewHome: true,
  joinMatch: false,
  createMatch: true,
  viewStats: true,
  editProfile: true,
  createTeam: false,
};

export const ORGANIZATION_CAPABILITIES: Capability = {
  viewHome: true,
  joinMatch: false,
  createMatch: true,
  viewStats: true,
  editProfile: true,
  createTeam: true,
};

export function getCapabilities(mode?: UserMode): Capability {
  switch (mode) {
    case 'guest':
      return GUEST_CAPABILITIES;
    case 'coach':
      return COACH_CAPABILITIES;
    case 'venue':
      return VENUE_CAPABILITIES;
    case 'organization':
      return ORGANIZATION_CAPABILITIES;
    case 'player':
    default:
      return PLAYER_CAPABILITIES;
  }
}
