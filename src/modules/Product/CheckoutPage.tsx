import React from "react";
import { observer } from "mobx-react";
import { Container as Container2 } from "typedi";
import {
  Box, Button, Container, TextField, Typography, Divider, Card, CardContent
} from "@mui/material";
import { CartStore } from "./Cart";

@observer
export default class CheckoutPage extends React.Component {
  cartStore=Container2.get(CartStore)

  state = {
    name: "",
    phone: "",
    address: "",
  };

  placeOrder = () => {
    alert("Order berhasil dibuat!");
    this.cartStore.clear();
  };

  render() {
    const { cart, totalPrice } = this.cartStore;

    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5" fontWeight="bold">
          Checkout Order
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" sx={{ mb: 1 }}>Alamat Pengiriman</Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Nama Penerima"
            value={this.state.name}
            onChange={(e) => this.setState({ name: e.target.value })}
          />
          <TextField
            label="No. Telepon"
            value={this.state.phone}
            onChange={(e) => this.setState({ phone: e.target.value })}
          />
          <TextField
            label="Alamat Lengkap"
            multiline
            rows={3}
            value={this.state.address}
            onChange={(e) => this.setState({ address: e.target.value })}
          />
        </Box>

        <Typography variant="h6" sx={{ my: 2 }}>Ringkasan Order</Typography>

        {cart.map((item) => (
          <Card key={item.product.id} sx={{ mb: 1 }}>
            <CardContent sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography>{item.product.name} × {item.quantity}</Typography>
              <Typography>
                Rp {(item.product.price * item.quantity).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" fontWeight="bold">
          Total: Rp {totalPrice.toLocaleString()}
        </Typography>

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{ mt: 3 }}
          disabled={!this.state.name || !this.state.address}
          onClick={this.placeOrder}
        >
          Buat Pesanan
        </Button>
      </Container>
    );
  }
}
