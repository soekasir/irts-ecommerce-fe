// pages/HomePage.tsx
import React, { Component } from "react";
import { Container as ContainerTypeDi } from "typedi";
import { observer } from "mobx-react";
import { Box, Typography, Grid, Container, Grid2 } from "@mui/material";
import { ProductStore } from "../modules/Product/Product";
import { ProductCard } from "../modules/Product/ProductCard";
import HighlightProduct from "../modules/Product/HighlightProduct";
import HighlightProductCarousel from "../modules/Product/HighlightProductCarousel";

@observer
export class HomePage extends Component {
  private productStore = ContainerTypeDi.get(ProductStore);
  bestProduct = this.productStore.products[0];


  componentDidMount(): void {
    this.productStore.loadProducts();
  }

  render() {
    return (
      <Container sx={{ mt: 4 }}>
        <HighlightProductCarousel/>
        <Typography variant="h5" fontWeight="bold" mb={3} mt={6}>
          Produk Terlaris
        </Typography>

        <Grid2 container spacing={1}>
          {this.productStore.products.map((product) => (
            <Grid item xs={6} sm={4} md={3} lg={2} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid2>
      </Container>
    );
  }
}

export default HomePage;
