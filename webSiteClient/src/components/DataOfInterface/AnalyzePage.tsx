export interface CamFileData {
  camId: string;
  userId: string;
  fileName: string;
  fileType: string;
  videoName: string;
  pathF: string;
  base: string;
  documentation: string;
  fileSize: number;
  date: string;
  ready: string;
  DtectionsHistory: number;
}
export interface UserData {
  [x: string]: string;
  userId: string;
  userName: string;
  userpassword: string;
}

export interface DroneDetectionData {
  droneDataId: string;
  videoId: string;
  originalname: string;
  base: string;
  droneId: number;
  buffer: Buffer;
  confLevel: number;
  x: number;
  y: number;
  w: number;
  h: number;
}
