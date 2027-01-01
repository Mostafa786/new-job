import { Application } from "./application";
import { Job } from "./Jobs";

export type ApplicationWithJob = Application & Partial<Job>