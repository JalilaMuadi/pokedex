import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cache: Cache) {
    this.cache = cache;
  }
  
  async fetchPokemon(name: string) {
    const url = `${PokeAPI.baseURL}/pokemon/${name}`;
    const cached = this.cache.get<any>(url);
    if (cached) {
      console.log("Using cache:", url);
      return cached;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Pokemon ${name} not found`);
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }
  
  async fetchLocation(locationName: string) {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<any>(url);
    if (cached) {
      console.log("Using cache:", url);
      return cached;
    }

    const res = await fetch(url);
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }


}

