// components/ProductCard.tsx
import React, { Component } from "react";
import { observer } from "mobx-react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip
} from "@mui/material";
import { FaStar } from "react-icons/fa";
import { Product } from "./Product";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

@observer
export class ProductCard extends Component<Props> {
  renderPrice() {
    const { price, discount } = this.props.product;

    if (!discount)
      return <Typography fontWeight="bold">Rp {price.toLocaleString()}</Typography>;

    const finalPrice = price - (price * discount) / 100;
    return (
      <Box display="flex" gap={1} alignItems="center">
        <Typography fontWeight="bold">
          Rp {finalPrice.toLocaleString()}
        </Typography>
        <Typography
          variant="body2"
          sx={{ textDecoration: "line-through", opacity: 0.6 }}
        >
          Rp {price.toLocaleString()}
        </Typography>
      </Box>
    );
  }

  render() {
    const { name, rating, sold, discount, photos } = this.props.product;

    return (
      <Card sx={{ width: 250, borderRadius: 3, cursor: "pointer" }}>
        <Box position="relative">
          <Link to={`/product-detail?id=${this.props.product.id}`}>
            <CardMedia
              component="img"
              src={photos}
              alt={name}
              sx={{ height: 200, objectFit: "cover" }}
            />
          </Link>

          {discount > 0 && (
            <Chip
              label={`-${discount}%`}
              color="error"
              size="small"
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                fontWeight: "bold"
              }}
            />
          )}
        </Box>

        <CardContent>
          {/* Nama product */}
          <Typography fontSize={14} fontWeight="medium" noWrap>
            {name}
          </Typography>

          {/* Harga */}
          <Box mt={1}>{this.renderPrice()}</Box>

          {/* Rating & Terjual */}
          <Box display="flex" alignItems="center" mt={1}>
            <FaStar size={14} style={{ marginRight: 4, color: "#ffb300" }} />
            <Typography variant="body2" sx={{ fontWeight: "bold", mr: 1 }}>
              {rating}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Terjual {sold}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }
}
