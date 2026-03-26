import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Student {
    name: string;
    plan: Plan;
    email: string;
    grade: string;
    board: Board;
    phone: string;
}
export enum Board {
    IB = "IB",
    StateBoard = "StateBoard",
    CBSE = "CBSE",
    ICSE = "ICSE"
}
export enum Plan {
    golden = "golden",
    basic = "basic",
    silver = "silver"
}
export interface backendInterface {
    getAllRegistrations(): Promise<Array<Student>>;
    submitRegistration(student: Student): Promise<void>;
}
