export interface MenuInterface {
  id?: string;
  name?: string;
  category?: string;
  description?: string;
  price?: number;
  protein?: string;
  calories?: number;
  image?: string;
  badge?: string;
  preset?: MenuPreset;
}

export interface MenuPreset {
  base?: string;
  protein?: string;
  toppings?: string[];
  sauces?: string[];
  extras?: string[];
}

export interface baseInterface {
  id?: string;
  name?: string;
  desc?: string;
  price?: number;
  calories?: number;
  color?: string;
  texture?: string;
}

export interface proteinInterface {
  id?: string;
  name?: string;
  desc?: string;
  price?: number;
  calories?: number;
  protein?: number;
  color?: string;
  accent?: string;
}

export interface toppingInterface {
  id?: string;
  name?: string;
  price?: number;
  calories?: number;
  color?: string;
  inner?: string;
}

export interface sauces {
  id?: string;
  name?: string;
  desc?: string;
  price?: number;
  calories?: number;
  color?: string;
}
