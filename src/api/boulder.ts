import type {Grade} from "./grade";
import type {Location} from "./location";

export interface Boulder {
    id: number;
    color: string;
    setDate: Date;
    removalDate?: Date;
    location: Location;
    grade: Grade
}