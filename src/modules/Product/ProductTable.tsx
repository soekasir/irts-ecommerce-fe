import React from "react";
import { observer } from "mobx-react";
import Container, { Inject } from "typedi";
import {
  Table, TableBody, TableCell, TableHead, TableRow,
  IconButton
} from "@mui/material";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Product, ProductStore } from "./Product";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from "@mui/material";

@observer
export class ProductForm extends React.Component<any> {
  productStore=Container.get(ProductStore);

  state = {
    id: "0", name: "", price: 0, rating: 0,
    sold: 0, discount: 0, photos: "",
    stock: 0, status: "available" as any,
    brand: "", description: "", specification: ""
  };

  componentDidUpdate(prev: any) {
    if (this.props.product !== prev.product && this.props.product) {
      this.setState({ ...this.props.product });
    }
  }

  save = () => {
    const product = { ...this.state } as Product;
    if (this.props.product) this.productStore.update(product);
    else this.productStore.create(product);
    this.props.onClose();
  };

  render() {
    const { open, onClose } = this.props;
    return (
      <Dialog open={open} onClose={onClose} fullWidth>
        <DialogTitle>{this.props.product ? "Edit" : "Add"} Product</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Object.keys(this.state).map(key => (
            <TextField key={key} label={key}
              type={typeof (this.state as any)[key] === "number" ? "number" : "text"}
              value={(this.state as any)[key]}
              onChange={(e) => this.setState({ [key]: e.target.value })}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={this.save} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    );
  }
}


@observer
export default class ProductTable extends React.Component {
  productStore=Container.get(ProductStore);

  state = { open: false, selected: null };

  componentDidMount(): void {
    this.productStore.loadProducts();
  }

  render() {
    const { products } = this.productStore;

    return (
      <>
        <Button variant="contained" sx={{ mb: 2 }}
          onClick={() => this.setState({ open: true, selected: null })}>
          Add Product
        </Button>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Sold</TableCell>
              <TableCell>Discount</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p:Product) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>${p.price}</TableCell>
                <TableCell>{p.rating}</TableCell>
                <TableCell>{p.sold}</TableCell>
                <TableCell>{p.discount}%</TableCell>
                <TableCell>
                  <IconButton onClick={() =>
                      this.setState({ open: true, selected: p })}>
                    <FaEdit />
                  </IconButton>
                  <IconButton onClick={() => this.productStore.delete(p.id)}>
                    <FaTrash />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <ProductForm
          open={this.state.open}
          product={this.state.selected}
          onClose={() => this.setState({ open: false })}
        />
      </>
    );
  }
}
