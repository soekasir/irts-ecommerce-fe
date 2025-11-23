import React from "react";
import { observer } from "mobx-react";
import {Container as Container2} from "typedi";
import {
  Box, Container, Button, IconButton, Typography,
  Card, CardContent, Divider
} from "@mui/material";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartStore } from "./Cart";

@observer
export default class CartPage extends React.Component {
  cartStore=Container2.get(CartStore)

  render() {
    const { cart, totalPrice } = this.cartStore;

    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5" fontWeight="bold">
          Keranjang Belanja
        </Typography>

        <Divider sx={{ my: 2 }} />

        {cart.length === 0 && (
          <Typography>Keranjang masih kosong</Typography>
        )}

        {cart.map((item) => (
          <Card key={item.product.id} sx={{ mb: 2 }}>
            <CardContent sx={{ display: "flex", gap: 2 }}>
              <img
                src={item.product.photos}
                alt={item.product.name}
                width={80}
                height={80}
                style={{ borderRadius: 8, objectFit: "cover" }}
              />

              <Box flex={1}>
                <Typography fontWeight="bold">
                  {item.product.name}
                </Typography>
                <Typography color="primary">
                  Rp {item.product.price.toLocaleString()}
                </Typography>

                <Box display="flex" alignItems="center" gap={1} mt={1}>
                  <IconButton
                    size="small"
                    onClick={() => this.cartStore.decrease(item.product.id)}
                  >
                    <FaMinus size={12} />
                  </IconButton>
                  <Typography>{item.quantity}</Typography>
                  <IconButton
                    size="small"
                    onClick={() => this.cartStore.increase(item.product.id)}
                  >
                    <FaPlus size={12} />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => this.cartStore.remove(item.product.id)}
                  >
                    <FaTrash size={14} />
                  </IconButton>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}

        {cart.length > 0 && (
          <Box mt={3}>
            <Typography variant="h6" fontWeight="bold">
              Total: Rp {totalPrice.toLocaleString()}
            </Typography>

            <Button
              variant="contained"
              color="success"
              fullWidth
              sx={{ mt: 2 }}
              component={Link}
              to="/checkout"
            >
              Lanjut ke Checkout
            </Button>
          </Box>
        )}
      </Container>
    );
  }
}
