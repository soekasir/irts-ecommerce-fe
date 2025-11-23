// stores/ProductStore.ts
import { Service } from "typedi";
import { makeAutoObservable } from "mobx";
import { backendApi } from "../Axios/AxiosService";

export interface Product {
 id: string,
 name: string,
 price: number,
 rating: number,
 sold: number,
 discount: number, // value 0-100
 photos: string,
 stock: number,
 status: 'available' | 'out_of_stock' | 'discontinued',
 brand: string,
 description: string,
 specification: string,
}

@Service()
export class ProductStore {
  products: Product[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  async loadProducts() {
    await backendApi.get('/data-product?limit=20').then((response) => {
      this.products = response.data.data;
    }).catch(error => {
      console.error("Failed to load products:", error);
    });
  }

  getAll(): Product[] {
    return this.products;
  }

  getById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  async create(product: Product) {
    let create:any={}
    Object.keys(product).forEach(key=>{
      if(key==='id') return;
      if(['price','rating','sold','discount','stock'].includes(key)){
          create[key]=parseInt((product as any)[key])
      }else{
        create[key]=(product as any)[key]
      }
    })
    await backendApi.post('/data-product', create);
    this.products.push(create);
  }

  async update(product: Product) {
    let update:any={}
    Object.keys(product).forEach(key=>{
      if(['price','rating','sold','discount','stock'].includes(key)){
          update[key]=parseInt((product as any)[key])
      }else{
        update[key]=(product as any)[key]
      }
    })
    await backendApi.put('/data-product/' + product.id, update).then(()=>{
      const idx = this.products.findIndex(p => p.id === product.id);
      if (idx !== -1) this.products[idx] = product;
    });
  }

  async delete(id: string) {
    await backendApi.delete('/data-product/' + id).then(()=>{
      this.products = this.products.filter(p => p.id !== id);
    })
  }
}
