import { makeAutoObservable } from "mobx";
import Container, { Inject, Service } from "typedi";
import { Product } from "./Product";
import { backendApi } from "../Axios/AxiosService";
import AuthService from "../Auth/AuthServices";

export interface CartItem {
  id?: string; // Optional for new items
  product: Product;
  quantity: number;
}

@Service()
export class CartStore {
  auth=Container.get(AuthService);
  cart: CartItem[] = [];
  total:number=0;

  constructor() {
    makeAutoObservable(this);
  }

  load(){
    backendApi.get('/cart?includes=product&search='+this.auth.data?.user.id).then(response=>{
      this.cart=response.data.data.map((item:any)=>({
        product:item.product,
        quantity:item.quantity,
        id:item.id
      }))
      this.total=response.data.metadata.total
    })
  }

  add(product: Product, quantity: number = 1) {
    const item = this.cart.find(i => i.product.id === product.id);
    if (item) {
      item.quantity += quantity;
      backendApi.put('/cart/'+item.id, { quantity: item.quantity });
    }
    else {
      const item = {
        userId: this.auth.data?.user.id, // to be set in backend
        productId: product.id,
        quantity: quantity
      };
      backendApi.post('/cart', item).then(response=>{
        console.log("Cart item added:", response.data);
        this.cart.push({ product, quantity, id: response.data.data.id });
        this.total++;
      });
    };
  }

  increase(productId: string) {
    const item = this.cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity++
      backendApi.put('/cart/'+item.id, { quantity: item.quantity });
    };
  }

  decrease(productId: string) {
    const item = this.cart.find(i => i.product.id === productId);
    if (item && item.quantity > 1) {
      item.quantity--
      backendApi.put('/cart/'+item.id, { quantity: item.quantity });
    };
  }

  remove(productId: string) {
    const item = this.cart.find(i => i.product.id === productId)!;
    backendApi.delete('/cart/'+item.id).then(response => {
      this.cart = this.cart.filter(i => i.product.id !== productId);
    })
  }

  clear() {
    this.cart = [];
  }

  get totalPrice() {
    return this.cart.reduce(
      (sum, item) => sum + (item.product.price-(item.product.price*(item.product.discount/100))) * item.quantity,
      0
    );
  }
}
