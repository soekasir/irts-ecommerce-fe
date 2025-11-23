import React, { Component } from "react";
import { Card, CardMedia, Box, Typography, Button, Grid } from "@mui/material";
import { FaStar } from "react-icons/fa";
import { Product } from "./Product";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

export class HighlightProduct extends Component<Props> {
  formatPrice(price: number) {
    return "Rp " + price.toLocaleString();
  }

  render() {
    const { product } = this.props;
    const finalPrice = product.price - (product.price * product.discount) / 100;

    return (
      <Card
        sx={{
          width: "100%",
          display: "flex",
          p: 2,
          gap: 2,
          borderRadius: 3,
          position: "relative"
        }}
      >
        {/* Discount Badge */}
        {product.discount > 0 && (
          <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              backgroundColor: "error.main",
              color: "white",
              px: 1,
              py: "2px",
              borderRadius: 1,
              fontSize: 12,
              fontWeight: "bold"
            }}
          >
            -{product.discount}%
          </Box>
        )}

        {/* Product Image */}
        <CardMedia
          component="img"
          image={product.photos}
          alt={product.name}
          sx={{
            width: 180,
            height: 180,
            borderRadius: 2,
            objectFit: "cover"
          }}
        />

        {/* Product Info */}
        <Box flex={1} display="flex" flexDirection="column" justifyContent="center">
          <Typography fontSize={18} fontWeight="bold">
            {product.name}
          </Typography>

          <Box display="flex" gap={1} mt={1} alignItems="center">
            <FaStar size={16} style={{ color: "#ffb300" }} />
            <Typography fontWeight="bold">{product.rating}</Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              | Terjual {product.sold}
            </Typography>
          </Box>

          <Typography variant="h6" color="error" fontWeight="bold" mt={1}>
            {this.formatPrice(finalPrice)}
          </Typography>

          {product.discount > 0 && (
            <Typography
              variant="body2"
              sx={{ textDecoration: "line-through", opacity: 0.6 }}
            >
              {this.formatPrice(product.price)}
            </Typography>
          )}

          <Link
            to={`/product-detail?id=${this.props.product.id}`}
            style={{ textDecoration: "none" }}
          >
            <Box
              // className="btn"
              sx={{
                mt: 2, width: 150,
                backgroundColor: "primary.main", color: "white", textAlign: "center",
                py: 1, borderRadius: 2, cursor: "pointer",
                textDecoration: "none",
              }}
            >
              Lihat Produk
            </Box>
          </Link>
        </Box>
      </Card>
    );
  }
}

export default HighlightProduct;
