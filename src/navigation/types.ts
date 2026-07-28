export type AuthStackParamList = {
  ChoosePlan: undefined;
  Login: undefined;
  Register: { role: string };
};

export type PlayerTabParamList = {
  Home: undefined;
  Profile: undefined;
  Search: undefined;
};

export type CoachTabParamList = {
  CoachHome: undefined;
};

export type VenueTabParamList = {
  VenueHome: undefined;
};

export type OrgTabParamList = {
  OrgHome: undefined;
};

export type GuestTabParamList = {
  GuestHome: undefined;
};

export type RootStackParamList = {
  Showcase: undefined;
  Splash: undefined;
  Auth: undefined;
  PlayerMain: undefined;
  CoachMain: undefined;
  VenueMain: undefined;
  OrgMain: undefined;
  GuestMain: undefined;
};
