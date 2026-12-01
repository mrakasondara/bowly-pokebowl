declare module "@develoka/angka-rupiah-js" {
  export interface RupiahOptions {
    symbol?: string | null;
    formal?: boolean;
    dot?: string;
    floatingPoint?: number;
    useUnit?: boolean;
    [key: string]: unknown;
  }

  export default function toRupiah(
    value: number,
    options?: RupiahOptions
  ): string;
}
