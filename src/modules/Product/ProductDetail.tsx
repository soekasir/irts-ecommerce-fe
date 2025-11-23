// pages/ProductDetailPage.tsx
import React, { Component } from "react";
import { Container as Container2 } from "typedi";
import { observer } from "mobx-react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Tabs,
  Tab,
  Button,
  IconButton,
  Container
} from "@mui/material";
import { FaMinus, FaPlus, FaShoppingCart, FaBolt, FaStar } from "react-icons/fa";
import { ProductStore } from "./Product";
import { getParameterByName } from "../../utils/hooks";
import { CartStore } from "./Cart";

interface State {
  tabIndex: number;
  qty: number;
}

@observer
export class ProductDetailPage extends Component<{}, State> {
  private store = Container2.get(ProductStore);
  private cart = Container2.get(CartStore);
  // private product = this.store.products[0]; // contoh ambil produk pertama

  state: State = {
    tabIndex: 0,
    qty: 1
  };

  handleTab = (_: any, newValue: number) => {
    this.setState({ tabIndex: newValue });
  };

  increaseQty = () => {
    this.setState({ qty: this.state.qty + 1 });
  };

  decreaseQty = () => {
    if (this.state.qty > 1)
      this.setState({ qty: this.state.qty - 1 });
  };

  formatPrice(price: number) {
    return "Rp " + price.toLocaleString();
  }

  // Tab - Detail Produk
  renderDetailTab() {
    return (
      <Typography variant="body2" sx={{ mt: 1 }}>
        ● Deskripsi produk yang lengkap
        ● Bisa diganti dari API
        ● Teks panjang bisa masuk sini
      </Typography>
    );
  }

  // Tab - Spesifikasi
  renderSpecsTab() {
    return (
      <Typography variant="body2" sx={{ mt: 1 }}>
        ● Bahan: Premium
        ● Ukuran: Standard
        ● Garansi: 1 Tahun
      </Typography>
    );
  }

  getProduct(){
    const productId=getParameterByName("id") || "";
    const product = this.store.getById(productId)!;
    return product;
  }

  addToCart=()=>{
    this.cart.add(this.getProduct(),this.state.qty)
  }

  // Panel Pembelian di kanan
  renderBuyPanel() {
    const { qty } = this.state;
    const product = this.getProduct();
    const finalPrice = (product.price-(product.price*(product.discount/100))) * qty;

    return (
      <Card sx={{ p: 2 }}>
        <Typography fontWeight="bold" mb={1}>
          Beli Produk
        </Typography>

        {/* Quantity Counter */}
        <Box display="flex" alignItems="center" gap={2}>
          <IconButton onClick={this.decreaseQty}>
            <FaMinus />
          </IconButton>

          <Typography fontWeight="bold">{qty}</Typography>

          <IconButton onClick={this.increaseQty}>
            <FaPlus />
          </IconButton>
        </Box>

        {/* Total Price */}
        <Typography fontSize={14} sx={{ mt: 2 }}>
          Total Harga:
        </Typography>
        <Typography fontWeight="bold" color="error">
          {this.formatPrice(finalPrice)}
        </Typography>

        {/* Buttons */}
        <Box mt={2} display="flex" flexDirection="column" gap={1}>
          <Button
            variant="outlined"
            startIcon={<FaShoppingCart />}
            fullWidth
            onClick={this.addToCart}
          >
            Tambah ke Cart
          </Button>
        </Box>
      </Card>
    );
  }

  render() {
    const { tabIndex } = this.state;
    const product = this.getProduct();
    if (!product) return null;
    const { name, photos, price } = product;

    return (
      <Container sx={{ mt: 4 }}>
        <Box display="flex" gap={3} alignItems="flex-start">
          {/* Image */}
          <Card sx={{ width: 300, height: 350, borderRadius: 3 }}>
            <CardMedia
              component="img"
              height="350"
              image={photos}
              alt={name}
              sx={{ objectFit: "cover" }}
            />
          </Card>

          {/* Product Info */}
          <Box flex={1} flexBasis={1}>
            <Typography variant="h5" fontWeight="bold" mt={0.5}>
              {name}
            </Typography>

            {/* Rating + Terjual */}
            <Box display="flex" alignItems="center" mt={1} gap={1}>
              <FaStar size={14} style={{ color: "#ffb300" }} />
              <Typography fontWeight="bold">{product.rating}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                | Terjual {product.sold}
              </Typography>
            </Box>

            {/* Price & Discount */}
            <Box display="flex" alignItems="center" gap={1} mt={1}>
              <Typography variant="h6" color="error" fontWeight="bold">
                {this.formatPrice(price - (price * product.discount) / 100)}
              </Typography>

              {product.discount > 0 && (
                <Typography
                  variant="body2"
                  color="error"
                  fontWeight="bold"
                >
                  -{product.discount}%
                </Typography>
              )}
            </Box>

            {/* Original Price if discount exists */}
            {product.discount > 0 && (
              <Typography
                variant="body2"
                sx={{ textDecoration: "line-through", opacity: 0.6 }}
              >
                {this.formatPrice(price)}
              </Typography>
            )}
          </Box>
          {this.renderBuyPanel()}
          {/* Tabs Detail & Spec */}
        </Box>
            {/* RIGHT BUY PANEL */}
            <Box mt={3}>
              <Tabs
                value={tabIndex}
                onChange={this.handleTab}
                textColor="primary"
                indicatorColor="primary"
              >
                <Tab label="Detail Produk" />
                <Tab label="Spesifikasi" />
              </Tabs>

              <Card sx={{ mt: 2, p: 2 }}>
                <CardContent>
                  {tabIndex === 0 && this.renderDetailTab()}
                  {tabIndex === 1 && this.renderSpecsTab()}
                </CardContent>
              </Card>
            </Box>
      </Container>
    );
  }
}

export default ProductDetailPage;
