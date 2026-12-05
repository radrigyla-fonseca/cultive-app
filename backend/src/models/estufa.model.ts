
export interface EstufaOnline {
    id: string;
    lastSeen: string;
    variables: {
        lum: number | null;
        temperatura: number | null;
        um_ar: number | null;
        um_solo: number | null;
    }
}
export interface Variable {
    id: string;
    name: string;
    value: number | null;
    status: string;
}
export interface EstufaData {
    timestamp: {
        time: string;
        hour: number;
        minute: number;
        date: string;
        day: number;
        month: number;
        year: number;
    };
    co2: number | null;
    lum: number | null;
    reservatorio: number | null;
    temperatura: number | null;
    um_ar: number | null;
    um_solo: number | null;
}
export interface Temperatura {
    time: string;
    value: number;
} 
export interface Reservatorio {
    value: number;
}